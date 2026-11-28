"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@clerk/nextjs";
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Bot,
  CheckCircle2,
  Circle,
  Clock,
  Globe2,
  Hand,
  MessagesSquare,
  Phone,
  RefreshCw,
  ShoppingBag,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { DashboardSidebar } from "@/components/nav/DashboardSidebar";
import { getOverview, type Overview, type OverviewConversation } from "@/lib/overview";
import { useCachedState } from "@/lib/pageCache";
import { setChatConversationAiReply } from "@/lib/chatConversations";
import { AiReplySwitch, conversationPartsCSS } from "@/components/chat/ConversationParts";
import { ConversationThreadView } from "@/components/conversations/ConversationThreadPage";
import styles from "./OverviewPage.module.css";

const number = new Intl.NumberFormat();

function change(current: number, previous: number): { text: string; down?: boolean } | null {
  if (previous === 0) return current > 0 ? { text: "New" } : null;
  const pct = Math.round(((current - previous) / previous) * 100);
  return { text: `${pct > 0 ? "+" : ""}${pct}%`, down: pct < 0 };
}

function weekday(date: string) {
  return new Date(`${date}T12:00:00`).toLocaleDateString(undefined, { weekday: "short" });
}

function fullDate(date: string) {
  return new Date(`${date}T12:00:00`).toLocaleDateString(undefined, { weekday: "long", month: "short", day: "numeric" });
}

function relativeTime(value: string) {
  const minutes = Math.round((new Date(value).getTime() - Date.now()) / 60_000);
  const format = new Intl.RelativeTimeFormat(undefined, { numeric: "auto", style: "narrow" });
  if (Math.abs(minutes) < 60) return format.format(minutes, "minute");
  const hours = Math.round(minutes / 60);
  if (Math.abs(hours) < 24) return format.format(hours, "hour");
  return format.format(Math.round(hours / 24), "day");
}

function contactName(c: OverviewConversation) {
  return c.peer_name || c.peer_phone || "WhatsApp contact";
}

function initials(name: string) {
  return (
    name.replace(/[^\p{L}\p{N}\s]/gu, "").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase() || "#"
  );
}

function conversationStatus(c: OverviewConversation): { label: string; kind: string } {
  if (!c.ai_reply_enabled) return { label: "AI off", kind: "off" };
  if (c.last_message_role === "assistant") return { label: "AI replied", kind: "replied" };
  return { label: "New message", kind: "new" };
}

export default function OverviewPage() {
  const { getToken, isSignedIn } = useAuth();
  const [data, setData] = useCachedState<Overview | null>("overview:chat", null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  // Recent conversations: the one open in the drawer, and the row whose AI
  // switch is saving.
  const [openId, setOpenId] = useState("");
  const [aiSavingId, setAiSavingId] = useState("");

  const toggleAi = useCallback(
    async (conversation: OverviewConversation) => {
      const next = !conversation.ai_reply_enabled;
      const patch = (enabled: boolean) =>
        setData((current) =>
          current
            ? {
                ...current,
                recent: current.recent.map((row) =>
                  row.id === conversation.id ? { ...row, ai_reply_enabled: enabled } : row
                ),
              }
            : current
        );
      patch(next);
      setAiSavingId(conversation.id);
      try {
        await setChatConversationAiReply(conversation.id, next, getToken);
      } catch (reason) {
        patch(!next);
        setError(reason instanceof Error ? reason.message : "Could not change the AI for this contact.");
      } finally {
        setAiSavingId("");
      }
    },
    [getToken, setData]
  );

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setData(await getOverview(getToken));
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not load the overview.");
    } finally {
      setLoading(false);
    }
  }, [getToken, setData]);

  // First load; the refresh button goes through load() for its spinner.
  useEffect(() => {
    if (!isSignedIn) return;
    let live = true;
    getOverview(getToken).then(
      (next) => {
        if (!live) return;
        setData(next);
        setError(null);
      },
      (reason: unknown) => {
        if (live) setError(reason instanceof Error ? reason.message : "Could not load the overview.");
      }
    );
    return () => {
      live = false;
    };
  }, [isSignedIn, getToken, setData]);

  return (
    <div className={`${styles.shell} app-accent-green`}>
      <DashboardSidebar activeLabel="Overview" stackBelow={900} />
      <main className={styles.main}>
        <div className={styles.content}>
          <header className={styles.pageHeader}>
            <div>
              <h1 className={styles.title}>Overview</h1>
              <p>What your WhatsApp AI agent did in the last 7 days.</p>
            </div>
            <div className={styles.headerActions}>
              <button
                aria-label="Refresh"
                className={styles.iconButton}
                disabled={loading}
                onClick={() => void load()}
                title="Refresh"
                type="button"
              >
                <RefreshCw aria-hidden="true" className={loading ? styles.spin : undefined} size={16} />
              </button>
              <Link className={styles.primaryButton} href="/dashboard/chat">
                <span className={styles.labelFull}>Open Chat Agents</span>
                <span className={styles.labelShort}>Agents</span>
                <ArrowRight aria-hidden="true" size={15} />
              </Link>
            </div>
          </header>

          {error ? (
            <div className={styles.errorBox} role="alert">
              <AlertTriangle aria-hidden="true" size={16} />
              <span>{error}</span>
              <button className={styles.textButton} onClick={() => void load()} type="button">Try again</button>
            </div>
          ) : null}

          {data ? (
            <OverviewBody
              aiSavingId={aiSavingId}
              data={data}
              onReload={() => void load()}
              openId={openId}
              setOpenId={setOpenId}
              toggleAi={toggleAi}
            />
          ) : error ? null : (
            <OverviewSkeleton />
          )}
        </div>
      </main>
    </div>
  );
}

function OverviewBody({
  aiSavingId,
  data,
  onReload,
  openId,
  setOpenId,
  toggleAi,
}: {
  aiSavingId: string;
  data: Overview;
  onReload: () => void;
  openId: string;
  setOpenId: (id: string) => void;
  toggleAi: (conversation: OverviewConversation) => Promise<void>;
}) {
  const load = onReload;
  const { setup } = data;
  const max = Math.max(1, ...data.days.map((d) => d.replies));

  const stats = [
    { label: "AI replies sent", value: data.replies, delta: change(data.replies, data.replies_prev) },
    { label: "Active conversations", value: data.active_conversations, delta: change(data.active_conversations, data.active_conversations_prev) },
    { label: "New contacts", value: data.new_contacts, delta: change(data.new_contacts, data.new_contacts_prev) },
    { label: "Orders taken", value: data.orders, delta: change(data.orders, data.orders_prev) },
  ];

  const steps = [
    { label: "Link a WhatsApp number", href: "/dashboard/phone-numbers", done: setup.phone_numbers_connected > 0 },
    { label: "Turn your chat agent on", href: "/dashboard/chat", done: setup.chat_agents_active > 0 },
    { label: "Add your business info to the Knowledge Base", href: "/dashboard/knowledge-base", done: setup.knowledge_bases > 0 && setup.knowledge_bases_attached },
    { label: "Turn on order taking", href: "/dashboard/chat", done: setup.order_taking },
    { label: "Set up automatic follow-ups", href: "/dashboard/follow-ups", done: setup.follow_ups },
  ];
  const doneCount = steps.filter((s) => s.done).length;

  type Feature = { title: string; text: string; href: string; icon: LucideIcon; status?: string; alert?: boolean };
  const features: Feature[] = [
    {
      title: "Chat Agents",
      text: "Your AI agent that answers WhatsApp customers 24/7.",
      href: "/dashboard/chat",
      icon: Bot,
      status: setup.chat_agents_active > 0 ? "Live" : setup.chat_agents > 0 ? "Off" : "Not created",
      alert: setup.chat_agents_active === 0,
    },
    {
      title: "Phone Numbers",
      text: "The WhatsApp numbers your agent replies from.",
      href: "/dashboard/phone-numbers",
      icon: Phone,
      status: setup.phone_numbers === 0
        ? "None linked"
        : `${setup.phone_numbers_connected} of ${setup.phone_numbers} connected`,
      alert: setup.phone_numbers_connected < setup.phone_numbers || setup.phone_numbers === 0,
    },
    {
      title: "Knowledge Base",
      text: "Your prices, menus and policies, so answers are accurate.",
      href: "/dashboard/knowledge-base",
      icon: BookOpen,
      status: setup.knowledge_bases === 0 ? "Empty" : `${setup.knowledge_bases} saved`,
    },
    {
      title: "Tools",
      text: "Let the agent call your own systems and APIs.",
      href: "/dashboard/tools",
      icon: Wrench,
      status: setup.tools ? `${setup.tools} custom` : undefined,
    },
    {
      title: "Conversations",
      text: "Every chat in one inbox, with an AI switch per contact.",
      href: "/dashboard/conversations",
      icon: MessagesSquare,
      status: data.ai_off_conversations ? `${data.ai_off_conversations} with AI off` : undefined,
    },
    {
      title: "Groups",
      text: "The agent replies in WhatsApp groups when someone tags it.",
      href: "/dashboard/groups",
      icon: Users,
      status: setup.ai_groups ? `AI on in ${setup.ai_groups}` : "Off",
    },
    {
      title: "Orders",
      text: "Orders the agent confirmed with customers.",
      href: "/dashboard/orders",
      icon: ShoppingBag,
      status: data.new_orders ? `${data.new_orders} new` : undefined,
      alert: data.new_orders > 0,
    },
    {
      title: "Follow-ups",
      text: "Check back with quiet chats automatically.",
      href: "/dashboard/follow-ups",
      icon: Clock,
      status: setup.follow_ups ? "On" : "Off",
    },
  ];

  const switches = [
    { icon: ShoppingBag, title: "Order taking", text: "Takes orders and confirms them with the customer.", on: setup.order_taking, href: "/dashboard/chat" },
    { icon: Hand, title: "Human intervention", text: "Calls you in when a chat needs a person.", on: setup.human_intervention, href: "/dashboard/chat" },
    { icon: Globe2, title: "Website reading", text: "Looks up answers on your website.", on: setup.website_reading, href: "/dashboard/chat" },
    { icon: Clock, title: "Follow-ups", text: "Checks back with customers who went quiet.", on: setup.follow_ups, href: "/dashboard/follow-ups" },
    { icon: Users, title: "AI in groups", text: "Answers in groups when tagged.", on: setup.ai_groups > 0, href: "/dashboard/groups" },
  ];

  return (
    <>
      <section aria-label="Last 7 days" className={styles.stats}>
        {stats.map((s) => (
          <div className={styles.statCard} key={s.label}>
            <span className={styles.statLabel}>{s.label}</span>
            <span className={styles.statValue}>{number.format(s.value)}</span>
            <span className={styles.statFoot}>
              {s.delta ? (
                <>
                  <span className={styles.delta} data-down={s.delta.down || undefined}>{s.delta.text}</span> vs previous 7 days
                </>
              ) : (
                "Last 7 days"
              )}
            </span>
          </div>
        ))}
      </section>

      <div className={styles.twoCol}>
        <section className={`${styles.card} ${styles.chartCard}`} aria-labelledby="ov-week">
          <div className={styles.cardHead}>
            <h2 id="ov-week">AI replies per day</h2>
            <span className={styles.muted}>
              {number.format(data.replies)} replies · {number.format(data.incoming)} customer messages
            </span>
          </div>
          <div
            aria-label={data.days.map((d) => `${fullDate(d.date)}: ${d.replies} replies`).join(", ")}
            className={styles.chart}
            role="img"
          >
            {data.days.map((d) => (
              <div className={styles.barCol} key={d.date} title={`${fullDate(d.date)}: ${d.replies} replies, ${d.incoming} customer messages`}>
                <span className={styles.barValue}>{number.format(d.replies)}</span>
                <div className={styles.barTrack}>
                  <div className={styles.bar} style={{ height: `${Math.max(d.replies ? 2 : 0, (d.replies / max) * 100)}%` }} />
                </div>
                <span className={styles.barDay}>{weekday(d.date)}</span>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.card} aria-labelledby="ov-recent">
          <div className={styles.cardHead}>
            <h2 id="ov-recent">Recent conversations</h2>
            <Link className={styles.textLink} href="/dashboard/conversations">View all</Link>
          </div>
          {data.recent.length === 0 ? (
            <p className={styles.empty}>No conversations yet. They appear here once customers message your number.</p>
          ) : (
            // Scrolls inside the card; each row opens its thread in a drawer, and
            // its switch turns the AI on or off for that contact.
            <ul className={styles.recent}>
              <style dangerouslySetInnerHTML={{ __html: conversationPartsCSS }} />
              {data.recent.map((c) => {
                const name = contactName(c);
                const status = conversationStatus(c);
                return (
                  <li key={c.id}>
                    <div
                      className={styles.recentRow}
                      onClick={() => setOpenId(c.id)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          setOpenId(c.id);
                        }
                      }}
                      role="button"
                      tabIndex={0}
                    >
                      <span className={styles.avatar}>{initials(name)}</span>
                      <span className={styles.recentBody}>
                        <span className={`${styles.recentName} notranslate`}>{name}</span>
                        <span className={styles.recentText}>{c.preview || "—"}</span>
                      </span>
                      <span className={styles.recentMeta}>
                        <span className={styles.recentStatus} data-kind={status.kind}>{status.label}</span>
                        <span className={styles.muted}>{relativeTime(c.last_message_at)}</span>
                      </span>
                      <AiReplySwitch
                        busy={aiSavingId === c.id}
                        className={styles.recentAi}
                        on={c.ai_reply_enabled}
                        onToggle={() => void toggleAi(c)}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
        {openId ? (
          <>
            <button
              aria-label="Close conversation"
              className={styles.drawerBackdrop}
              onClick={() => {
                setOpenId("");
                void load();
              }}
              type="button"
            />
            <aside aria-label="Conversation" className={styles.drawer}>
              <ConversationThreadView
                backHref="/dashboard/conversations"
                conversationId={openId}
                fromAgent
                key={openId}
                onClose={() => {
                  setOpenId("");
                  void load();
                }}
              />
            </aside>
          </>
        ) : null}
      </div>

      <section aria-labelledby="ov-features" className={styles.section}>
        <h2 className={styles.sectionTitle} id="ov-features">Your workspace</h2>
        <div className={styles.features}>
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <Link className={styles.feature} href={f.href} key={f.title}>
                <span className={styles.featureTop}>
                  <span className={styles.featureIcon}><Icon aria-hidden="true" size={18} /></span>
                  {f.status ? (
                    <span className={styles.featureStatus} data-alert={f.alert || undefined}>{f.status}</span>
                  ) : null}
                </span>
                <span className={styles.featureTitle}>{f.title}</span>
                <span className={styles.featureText}>{f.text}</span>
                <ArrowUpRight aria-hidden="true" className={styles.featureArrow} size={16} />
              </Link>
            );
          })}
        </div>
      </section>

      <div className={styles.twoCol}>
        <section className={styles.card} aria-labelledby="ov-setup">
          <div className={styles.cardHead}>
            <h2 id="ov-setup">Setup</h2>
            <span className={styles.muted}>{doneCount} of {steps.length} done</span>
          </div>
          <div className={styles.progress}>
            <div style={{ width: `${(doneCount / steps.length) * 100}%` }} />
          </div>
          <ul className={styles.checklist}>
            {steps.map((s) => (
              <li key={s.label}>
                <Link className={styles.checkItem} data-done={s.done || undefined} href={s.href}>
                  {s.done ? <CheckCircle2 aria-hidden="true" size={17} /> : <Circle aria-hidden="true" size={17} />}
                  <span>{s.label}</span>
                  <ArrowRight aria-hidden="true" className={styles.checkArrow} size={14} />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.card} aria-labelledby="ov-switches">
          <div className={styles.cardHead}>
            <h2 id="ov-switches">Agent features</h2>
          </div>
          <ul className={styles.extras}>
            {switches.map((s) => {
              const Icon = s.icon;
              return (
                <li key={s.title}>
                  <Link className={styles.extraRow} href={s.href}>
                    <span className={styles.extraIcon}><Icon aria-hidden="true" size={15} /></span>
                    <span className={styles.extraBody}>
                      <span className={styles.extraTitle}>{s.title}</span>
                      <span className={styles.extraText}>{s.text}</span>
                    </span>
                    <span className={styles.onOff} data-on={s.on || undefined}>{s.on ? "On" : "Off"}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </>
  );
}

function OverviewSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading overview" className={styles.skeletonWrap}>
      <div className={styles.stats}>
        {[0, 1, 2, 3].map((i) => <div className={`${styles.statCard} ${styles.skeleton}`} key={i} style={{ height: 104 }} />)}
      </div>
      <div className={styles.twoCol}>
        <div className={`${styles.card} ${styles.skeleton}`} style={{ height: 280 }} />
        <div className={`${styles.card} ${styles.skeleton}`} style={{ height: 280 }} />
      </div>
    </div>
  );
}
