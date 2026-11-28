"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { useAuth } from "@clerk/nextjs";
import ConversationPager, {
  CONVERSATION_PAGE_SIZE,
  useDebouncedValue,
} from "@/components/conversations/ConversationPager";
import ConversationsShell from "@/components/conversations/ConversationsShell";
import { markConversationDone } from "@/components/conversations/markDone";
import { PaneListSkeleton } from "@/components/ui/Skeleton";
import { avatarColor, formatDate } from "@/components/chat/ConversationParts";
import { useCachedState, writeCachedEntry } from "@/lib/pageCache";
import { startRefreshing } from "@/lib/polling";
import {
  conversationPhone,
  conversationTitle,
  getChatConversationsVersion,
  listChatConversations,
  type ApiChatConversation,
} from "@/lib/chatConversations";

// A thread arrives whenever somebody writes in, so the list re-reads itself on
// a timer. It first asks whether anything changed and only then downloads.
const refreshMs = 15000;
const listAtLeastEvery = 20;

type ListMeta = { key: string; total: number; totalPages: number };
const emptyMeta: ListMeta = { key: "", total: 0, totalPages: 1 };

// The Conversations page in Retell's master-detail layout: the account's
// contacts in a list pane on the left, the open thread on the right. The URL
// says which thread is open; the bare route opens the most recent one, which
// is why `children` may be a function of the first thread's id.
export default function ConversationsSplit({
  activeId,
  children,
}: {
  activeId?: string;
  children: ReactNode | ((firstId: string | null) => ReactNode);
}) {
  const { getToken } = useAuth();
  // The same cache entry the thread page patches, so a delete, a status change
  // or a sent message shows in the list straight away. It holds the page last
  // read, so the rows stay on screen while the next page loads.
  const [conversations, setConversations, hasCachedList] = useCachedState<ApiChatConversation[]>(
    "chat-conversations:split",
    []
  );
  // What the rows above are: which request they answer and how many threads
  // match it in all. Not under the "chat-conversations:" prefix, which the
  // thread page treats as lists of rows.
  const [listMeta, setListMeta] = useCachedState<ListMeta>("conversations-list-meta:split", emptyMeta);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // "Human needed" → done: clear the flag at once, and put it back if the
  // server says no.
  const markDone = async (id: string) => {
    try {
      await markConversationDone(id, getToken);
    } catch (markError) {
      setError(markError instanceof Error ? markError.message : "Could not mark this conversation as done");
    }
  };
  const [reloadKey, setReloadKey] = useState(0);
  const [search, setSearch] = useCachedState("conversations-search:all", "");
  const [statusFilter, setStatusFilter] = useCachedState("conversations-status:all", "");
  const [page, setPage] = useCachedState("conversations-page:split", 1);
  const listRef = useRef<HTMLElement | null>(null);
  // Search and status filter on the server, so they reach every page.
  const query = useDebouncedValue(search.trim());
  const status = statusFilter === "open" || statusFilter === "closed" ? statusFilter : undefined;
  const requestKey = `${page}|${status ?? ""}|${query}`;
  // Rows from another page or filter are still showing while this one loads.
  const isStale = hasCachedList && listMeta.key !== requestKey;

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      try {
        const result = await listChatConversations(getToken, {
          page,
          limit: CONVERSATION_PAGE_SIZE,
          status,
          search: query || undefined,
        });
        if (cancelled) return;
        // A page emptied by deletes, or one past the end after a filter shrank
        // the list: go to the last page that has threads instead.
        if (result.items.length === 0 && page > 1 && result.total > 0) {
          setPage(result.totalPages);
          return;
        }
        if (result.items.length === 0 && page > 1) setPage(1);
        setConversations(result.items);
        setListMeta({ key: requestKey, total: result.total, totalPages: result.totalPages });
        setError("");
      } catch (loadError) {
        if (cancelled) return;
        setError(loadError instanceof Error ? loadError.message : "Failed to load conversations");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [getToken, page, query, reloadKey, requestKey, setConversations, setListMeta, setPage, status]);

  useEffect(() => {
    let cancelled = false;
    let knownVersion: string | null = null;
    let turnsSinceList = 0;
    const stop = startRefreshing(async () => {
      const version = await getChatConversationsVersion(getToken, {}).catch(() => null);
      if (cancelled) return;
      turnsSinceList += 1;
      if (version !== null && version === knownVersion && turnsSinceList < listAtLeastEvery) return;
      knownVersion = version;
      turnsSinceList = 0;
      setReloadKey((key) => key + 1);
    }, refreshMs);
    return () => {
      cancelled = true;
      stop();
    };
  }, [getToken]);

  // The server already filtered; this only hides a row the thread page closed
  // or reopened since, until the next read moves it.
  // "Human needed" threads always come first (the server sorts them first too;
  // this keeps a flag the thread page just changed in place until the next read).
  const visible = useMemo(() => {
    const rows = status ? conversations.filter((conversation) => conversation.status === status) : conversations;
    return [...rows].sort((a, b) => Number(Boolean(b.needs_attention)) - Number(Boolean(a.needs_attention)));
  }, [conversations, status]);

  const goToPage = (next: number) => {
    setPage(next);
    listRef.current?.scrollTo({ top: 0 });
  };

  const firstId = conversations[0]?.id ?? null;
  const shownId = activeId;
  const isLoadingEmpty = loading && !hasCachedList && conversations.length === 0;
  const isFiltered = Boolean(status || query);

  return (
    <ConversationsShell label="Conversations" split>
      <style dangerouslySetInnerHTML={{ __html: splitCSS }} />
      <div className={`conv-split${activeId ? " has-selection" : ""}`}>
        <aside aria-label="Contacts" className="conv-pane-list">
          <div className="conv-pane-head">
            <div className="conv-page-heading">
              <h1 className="conv-pane-title">Conversations</h1>
              <p className="conv-page-sub">
                {listMeta.total > 0
                  ? `${listMeta.total} ${listMeta.total === 1 ? "contact" : "contacts"} your agents have talked to`
                  : "Every WhatsApp chat your agents answer"}
              </p>
            </div>
          <div className="conv-pane-filters">
            {/* Compact in the corner; widens when clicked, and stays wide while
                it holds a search. */}
            <label className={`conv-pane-search${search ? " has-value" : ""}`}>
              <SearchIcon />
              <input
                aria-label="Search contacts"
                onChange={(event) => {
                  setSearch(event.target.value);
                  setPage(1);
                }}
                placeholder="Search contacts..."
                value={search}
              />
            </label>
            <select
              aria-label="Filter by status"
              className="conv-pane-select"
              onChange={(event) => {
                setStatusFilter(event.target.value);
                setPage(1);
              }}
              value={statusFilter}
            >
              <option value="">All</option>
              <option value="open">Open</option>
              <option value="closed">Closed</option>
            </select>
            <button
              aria-label="Refresh conversations"
              className="conv-pane-refresh"
              disabled={loading}
              onClick={() => setReloadKey((key) => key + 1)}
              title="Refresh"
              type="button"
            >
              <RefreshIcon />
            </button>
          </div>
          </div>
          <nav className={`conv-pane-items${isStale ? " is-stale" : ""}`} ref={listRef}>
            {error && conversations.length === 0 ? (
              <p className="conv-pane-note">{error}</p>
            ) : isLoadingEmpty ? (
              <PaneListSkeleton />
            ) : conversations.length === 0 && !isFiltered ? (
              <div className="conv-list-blank">
                <span className="conv-list-blank-icon">
                  <ChatBubbleIcon />
                </span>
                <strong>No conversations yet</strong>
                <span>Every WhatsApp message your chat agents answer is saved here.</span>
              </div>
            ) : visible.length === 0 ? (
              <p className="conv-pane-note">No contact matches that filter.</p>
            ) : (
              visible.map((conversation) => {
                const title = conversationTitle(conversation);
                const isActive = conversation.id === shownId;
                const aiOff = conversation.ai_reply_enabled === false;
                return (
                  <Link
                    aria-current={isActive ? "page" : undefined}
                    className={`conv-pane-item${isActive ? " is-active" : ""}${
                      conversation.needs_attention ? " is-human-needed" : ""
                    }`}
                    href={`/dashboard/conversations/${conversation.id}`}
                    key={conversation.id}
                    // Hands the row to the thread's cache entry, so the header
                    // is right from the first frame.
                    onClick={() =>
                      writeCachedEntry<ApiChatConversation>(`chat-conversation:${conversation.id}`, (current) => ({
                        ...current,
                        ...conversation,
                      }))
                    }
                    prefetch={false}
                  >
                    <span className="conv-cell-icon">
                      <span className="conv-pane-avatar" style={{ background: avatarColor(conversation.id) }}>
                        {title.slice(0, 1).toUpperCase()}
                      </span>
                    </span>
                    <span className="conv-pane-item-body">
                      <span className="conv-pane-item-name notranslate">{title}</span>
                      <span className="conv-pane-item-sub">
                        <span className="notranslate">{conversationPhone(conversation)}</span>
                        <span className="conv-pane-item-time">
                          · {formatDate(conversation.last_message_at ?? conversation.created_at)}
                        </span>
                      </span>
                    </span>
                    <span className="conv-row-actions">
                      {conversation.needs_attention ? (
                        // Clicking the tag marks the thread done: the red flag
                        // clears and the card stays where it is until the next read.
                        <span
                          aria-label="Human needed. Mark as done"
                          className="conv-pane-tag is-rose is-action"
                          onClick={(event) => {
                            event.preventDefault();
                            event.stopPropagation();
                            void markDone(conversation.id);
                          }}
                          onKeyDown={(event) => {
                            if (event.key !== "Enter" && event.key !== " ") return;
                            event.preventDefault();
                            event.stopPropagation();
                            void markDone(conversation.id);
                          }}
                          role="button"
                          tabIndex={0}
                          title="Mark as done"
                        >
                          <span className="conv-tag-idle">Human needed</span>
                          <span className="conv-tag-hover">✓ Mark done</span>
                        </span>
                      ) : aiOff ? (
                        <span className="conv-pane-tag">AI off</span>
                      ) : null}
                      {conversation.status === "closed" ? <span className="conv-pane-tag">Closed</span> : null}
                      <span className="conv-row-manage">
                        Open
                        <ChevronIcon />
                      </span>
                    </span>
                  </Link>
                );
              })
            )}
          </nav>
          <ConversationPager
            busy={isStale}
            label="Conversation pages"
            noun={["contact", "contacts"]}
            onPage={goToPage}
            page={page}
            total={listMeta.total}
            totalPages={listMeta.totalPages}
          />
        </aside>

        {/* Phones and tablets: the open thread slides in as a drawer over the
            list; tapping the dimmed list behind it closes the drawer. */}
        {activeId ? (
          <Link
            aria-label="Close conversation"
            className="conv-drawer-backdrop"
            href="/dashboard/conversations"
            prefetch={false}
          />
        ) : null}
        <section className="conv-pane-detail">
          {typeof children === "function" ? (
            firstId || activeId ? (
              children(firstId)
            ) : (
              <div className="conv-pane-empty">
                {isLoadingEmpty ? "Loading conversations…" : "Pick a contact to read the conversation."}
              </div>
            )
          ) : (
            children
          )}
        </section>
      </div>
    </ConversationsShell>
  );
}

function ChatBubbleIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="17" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24" width="17">
      <path d="M21 15a4 4 0 01-4 4H8l-5 3V7a4 4 0 014-4h10a4 4 0 014 4z" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="14" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="14">
      <path d="M9 6l6 6-6 6" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="14" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" width="14">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </svg>
  );
}

function RefreshIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="15" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" width="15">
      <path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7" />
    </svg>
  );
}

const splitCSS = `
.conv-split{display:flex;flex:1 1 auto;min-height:0;min-width:0}
/* Like Knowledge Base, Tools and Phone Numbers: no frame around the page, a
   big title, and each contact as its own rounded card row. */
@media(min-width:901px){.conv-shell>main.conv-main.is-split{border-color:transparent}}
.conv-pane-list{display:flex;flex-direction:column;gap:16px;min-height:0;min-width:0;padding:28px 32px 16px}
.conv-pane-head{align-items:flex-end;color:var(--app-text);display:flex;gap:16px;justify-content:space-between}
/* The title and its count on one line; the count gives way first. */
.conv-page-heading{align-items:baseline;display:flex;gap:10px;min-width:0}
.conv-pane-title{flex:0 0 auto;font-size:22px;font-weight:650;letter-spacing:-.3px;margin:0;white-space:nowrap}
.conv-page-sub{color:var(--app-subtle);font-size:13px;margin:0;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.conv-pane-refresh{align-items:center;background:transparent;border:1px solid var(--app-border-strong);border-radius:10px;color:var(--app-muted);cursor:pointer;display:inline-flex;flex:0 0 auto;height:38px;justify-content:center;width:38px}
.conv-pane-refresh:hover:not(:disabled){background:var(--app-hover);color:var(--app-text)}
.conv-pane-refresh:disabled{cursor:not-allowed;opacity:.4}
.conv-pane-filters{align-items:center;display:flex;flex:0 1 auto;gap:8px;justify-content:flex-end;min-width:0}
.conv-pane-search{align-items:center;background:var(--app-surface);border:1px solid var(--app-border-strong);border-radius:10px;color:var(--app-subtle);cursor:text;display:flex;flex:0 1 auto;gap:7px;height:38px;min-width:0;padding:0 12px;transition:width .22s ease,border-color .16s ease;width:200px}
.conv-pane-search:focus-within,.conv-pane-search.has-value{width:360px}
.conv-pane-search:focus-within{border-color:var(--app-primary)}
.conv-pane-search input{background:transparent;border:0;color:var(--app-text);font-size:13px;min-width:0;outline:none;width:100%}
.conv-pane-search input::placeholder{color:var(--app-subtle)}
.conv-pane-select{background:var(--app-surface);border:1px solid var(--app-border-strong);border-radius:10px;color:var(--app-text);font-size:13px;height:38px;outline:none;padding:0 10px}
.conv-pane-select option{background:var(--app-surface)}
.conv-pane-items{display:flex;flex:1 1 auto;flex-direction:column;gap:8px;min-height:0;overflow-y:auto;padding:2px 0 8px}
.conv-pane-items.is-stale{opacity:.55;transition:opacity .16s ease}
.conv-pane-item{align-items:center;background:var(--app-surface);border:1px solid var(--app-border-strong);border-radius:14px;color:var(--app-text);display:flex;flex:0 0 auto;gap:14px;min-height:56px;overflow:hidden;padding:7px 12px 7px 0;text-decoration:none;transition:background .14s ease,border-color .14s ease}
.conv-pane-item:hover{background:var(--app-hover)}
.conv-pane-item.is-active{background:var(--app-hover-2);border-color:var(--app-primary-ring,var(--app-border-strong))}
.conv-pane-item.is-human-needed{border-color:var(--app-rose-border,var(--app-rose))}
.conv-pane-item:focus-visible{outline:2px solid var(--app-primary);outline-offset:2px}
.conv-cell-icon{align-items:center;align-self:stretch;background:var(--app-hover-2);border-radius:0 16px 0 0;display:inline-flex;flex:0 0 auto;justify-content:center;margin:2px 0 -7px;width:80px}
.conv-pane-avatar{align-items:center;border-radius:50%;color:#fff;display:flex;flex:0 0 auto;font-size:12px;font-weight:700;height:30px;justify-content:center;width:30px}
.conv-pane-item-body{display:grid;flex:1 1 auto;gap:1px;min-width:0}
.conv-pane-item-name{color:var(--app-text);font-size:14px;font-weight:550;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.conv-pane-item-time{white-space:nowrap}
.conv-pane-item-sub{color:var(--app-subtle);display:flex;font-size:12px;gap:4px;min-width:0;overflow:hidden;white-space:nowrap}
.conv-row-actions{align-items:center;display:flex;flex:0 0 auto;gap:8px}
.conv-pane-tag{align-items:center;background:var(--app-hover-2);border-radius:10px;color:var(--app-text);display:inline-flex;flex:0 0 auto;font-size:12px;font-weight:600;height:28px;padding:0 11px;white-space:nowrap}
.conv-pane-tag.is-rose{background:var(--app-rose);color:#fff}
/* Human needed is a button: hover (or focus) shows what a click does. */
.conv-pane-tag.is-action{cursor:pointer;position:relative;transition:background .14s ease;z-index:1}
.conv-pane-tag.is-action .conv-tag-hover{display:none}
.conv-pane-tag.is-action:hover,.conv-pane-tag.is-action:focus-visible{background:var(--app-green,#16a34a);outline:none}
.conv-pane-tag.is-action:hover .conv-tag-idle,.conv-pane-tag.is-action:focus-visible .conv-tag-idle{display:none}
.conv-pane-tag.is-action:hover .conv-tag-hover,.conv-pane-tag.is-action:focus-visible .conv-tag-hover{display:inline}
@media(hover:none){.conv-pane-tag.is-action:hover{background:var(--app-rose)}.conv-pane-tag.is-action:hover .conv-tag-idle{display:inline}.conv-pane-tag.is-action:hover .conv-tag-hover{display:none}}
.conv-row-manage{align-items:center;border:1px solid var(--app-border-strong);border-radius:9px;color:var(--app-text);display:inline-flex;font-size:12px;font-weight:600;gap:5px;height:30px;padding:0 10px 0 12px;transition:background .14s ease;white-space:nowrap}
.conv-pane-item:hover .conv-row-manage{background:var(--app-hover-2)}
.conv-list-blank{align-items:center;border:1px dashed var(--app-border-strong);border-radius:18px;color:var(--app-subtle);display:flex;flex-direction:column;font-size:13px;gap:6px;justify-content:center;padding:56px 20px;text-align:center}
.conv-list-blank strong{color:var(--app-text);font-size:15px;font-weight:600}
.conv-list-blank-icon{align-items:center;background:var(--app-hover-2);border-radius:14px;color:var(--app-muted);display:inline-flex;height:48px;justify-content:center;margin-bottom:6px;width:48px}
.conv-pane-note{color:var(--app-subtle);font-size:13px;margin:0;padding:6px 4px}
.conv-pane-detail{display:flex;flex:1;flex-direction:column;min-height:0;min-width:0}
.conv-pane-empty{align-items:center;color:var(--app-subtle);display:flex;flex:1;font-size:13px;justify-content:center;padding:24px}
/* The contact list fills the page; a picked thread slides in over it as a
   right-hand drawer, and tapping the dimmed list behind it closes the drawer.
   The thread's back arrow closes it too. */
.conv-pane-list{border-right:0;flex:1 1 auto}
.conv-split:not(.has-selection) .conv-pane-detail{display:none}
.conv-drawer-backdrop{display:none}
.conv-split.has-selection .conv-drawer-backdrop{animation:conv-backdrop-in .2s ease;background:rgba(0,0,0,.55);display:block;inset:0;position:fixed;z-index:70}
.conv-split.has-selection .conv-pane-detail{animation:conv-drawer-in .24s cubic-bezier(.2,.8,.2,1);background:var(--app-bg,#0a0a0b);border-left:1px solid var(--app-border);bottom:0;box-shadow:-12px 0 32px rgba(0,0,0,.45);height:100dvh;max-width:640px;position:fixed;right:0;top:0;width:92vw;z-index:71}
@keyframes conv-drawer-in{from{transform:translateX(100%)}to{transform:none}}
@keyframes conv-backdrop-in{from{opacity:0}to{opacity:1}}
.conv-pane-detail .cv-thread-head{background:transparent;padding:16px 20px}
.conv-pane-detail .cv-thread-head h1{font-size:18px;font-weight:600}
.conv-pane-detail .cv-thread-head p{font-size:12px;margin-top:4px}
.conv-pane-detail .cv-composer{background:transparent}
@media(max-width:900px){
  .conv-split{flex-direction:column}
  .conv-split.has-selection .conv-pane-detail{max-width:none;width:min(calc(100vw - 48px),560px)}
  .conv-pane-detail .cv-thread-head{padding:12px 14px}
  .conv-pane-search input,.conv-pane-select{font-size:16px}
  .conv-pane-list{padding:18px 16px 12px}
  /* Narrow screens: the controls drop under the title at full width. */
  .conv-pane-head{align-items:stretch;flex-direction:column;gap:12px}
  .conv-pane-filters{flex:1 1 auto;width:100%}
  .conv-pane-search,.conv-pane-search:focus-within,.conv-pane-search.has-value{flex:1 1 auto;width:auto}
  .conv-pane-search,.conv-pane-select{height:40px}
  .conv-pane-refresh{height:40px;width:40px}
  .conv-pane-select{flex:0 0 auto}
  .conv-pane-item{gap:12px}
  .conv-cell-icon{width:64px}
}
/* Phones and tablets: the page fits between the top bar (58px) and the tab bar
   (62px); the title, search and page numbers stay put and only the cards scroll. */
@media(max-width:900px){
  .conv-shell>main.conv-main.is-split{display:flex!important;flex:0 0 auto!important;flex-direction:column;height:calc(100dvh - 120px - env(safe-area-inset-bottom))!important;min-height:0!important;overflow:hidden!important}
  .conv-split{flex:1 1 auto;min-height:0!important;overflow:hidden}
  .conv-pane-list{flex:1 1 auto;min-height:0!important;overflow:hidden!important;padding-bottom:8px!important}
  .conv-pane-items{-webkit-overflow-scrolling:touch;flex:1 1 auto!important;min-height:0!important;overflow-y:auto!important;overscroll-behavior:contain}
  .conv-pane-list .cpg{padding:10px 0 2px}
}
@media(max-width:640px){
  .conv-pane-item{gap:10px;min-height:54px;padding-right:10px}
  .conv-cell-icon{border-radius:0 14px 0 0;width:50px}
  .conv-pane-avatar{height:28px;width:28px}
  .conv-row-manage{display:none}
  .conv-pane-tag{height:28px;padding:0 9px;font-size:11.5px}
}
`;
