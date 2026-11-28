"use client";

import { useEffect, useState } from "react";

// How many threads one page of an inbox holds. The server allows up to 200; 20
// keeps a page quick to load and short enough to scan.
export const CONVERSATION_PAGE_SIZE = 10;

// Every dashboard list shows this many rows a page (agents, knowledge bases,
// tools, orders, numbers, groups, conversations).
export const LIST_PAGE_SIZE = 10;

// Slices one page out of a list that is already all in memory.
export function pageOf<T>(items: T[], page: number, pageSize = LIST_PAGE_SIZE) {
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const current = Math.min(Math.max(page, 1), totalPages);
  return { items: items.slice((current - 1) * pageSize, current * pageSize), page: current, totalPages };
}

// The search box filters on the server now, so a keystroke must not cost a
// request: the query follows the box only once typing pauses.
export function useDebouncedValue<T>(value: T, delayMs = 300): T {
  const [settled, setSettled] = useState(value);
  useEffect(() => {
    const timer = window.setTimeout(() => setSettled(value), delayMs);
    return () => window.clearTimeout(timer);
  }, [value, delayMs]);
  return settled;
}

// Page buttons to show: every page when there are few, otherwise the first, the
// last and the neighbours of the current one, with gaps marked "gap".
export function pageSlots(page: number, totalPages: number): Array<number | "gap"> {
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, index) => index + 1);
  if (page <= 4) return [1, 2, 3, 4, 5, "gap", totalPages];
  if (page >= totalPages - 3)
    return [1, "gap", totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
  return [1, "gap", page - 1, page, page + 1, "gap", totalPages];
}

// The footer under a conversation list: which threads are showing, and buttons
// to move between server pages.
export default function ConversationPager({
  page,
  totalPages,
  total,
  pageSize = CONVERSATION_PAGE_SIZE,
  busy = false,
  label = "Pages",
  noun,
  onPage,
}: {
  page: number;
  totalPages: number;
  total: number;
  pageSize?: number;
  busy?: boolean;
  label?: string;
  // What the rows are, e.g. ["agent", "agents"], shown after the count.
  noun?: [string, string];
  onPage: (page: number) => void;
}) {
  if (total <= 0) return null;
  const current = Math.min(Math.max(page, 1), Math.max(totalPages, 1));
  const from = (current - 1) * pageSize + 1;
  const to = Math.min(current * pageSize, total);
  const go = (next: number) => {
    if (next < 1 || next > totalPages || next === current) return;
    onPage(next);
  };

  return (
    <nav aria-label={label} className={`cpg${busy ? " is-busy" : ""}`}>
      <style dangerouslySetInnerHTML={{ __html: pagerCSS }} />
      <span className="cpg-range">
        {from}–{to} of {total}
        {noun ? ` ${total === 1 ? noun[0] : noun[1]}` : ""}
      </span>
      <span className="cpg-buttons">
        <button
          aria-label="Previous page"
          className="cpg-button cpg-arrow"
          disabled={current <= 1}
          onClick={() => go(current - 1)}
          type="button"
        >
          <ArrowIcon flip />
        </button>
        {pageSlots(current, totalPages).map((slot, index) =>
          slot === "gap" ? (
            <span aria-hidden="true" className="cpg-gap" key={`gap-${index}`}>
              …
            </span>
          ) : (
            <button
              aria-current={slot === current ? "page" : undefined}
              aria-label={`Page ${slot}`}
              className={`cpg-button${slot === current ? " is-current" : ""}`}
              key={slot}
              onClick={() => go(slot)}
              type="button"
            >
              {slot}
            </button>
          )
        )}
        <button
          aria-label="Next page"
          className="cpg-button cpg-arrow"
          disabled={current >= totalPages}
          onClick={() => go(current + 1)}
          type="button"
        >
          <ArrowIcon />
        </button>
      </span>
    </nav>
  );
}

function ArrowIcon({ flip = false }: { flip?: boolean }) {
  return (
    <svg aria-hidden="true" fill="none" height="14" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="14">
      <path d={flip ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6"} />
    </svg>
  );
}

const pagerCSS = `
/* Same on every list page: the count on the left, the page buttons centred. */
.cpg{align-items:center;display:grid;flex:0 0 auto;gap:8px 10px;grid-template-columns:1fr auto 1fr;padding:14px 0 4px;transition:opacity .16s ease}
.cpg.is-busy{opacity:.6}
.cpg-range{color:var(--app-subtle);font-size:12.5px;font-variant-numeric:tabular-nums;white-space:nowrap}
.cpg-buttons{align-items:center;display:flex;gap:4px;grid-column:2}
.cpg-button{align-items:center;background:transparent;border:0;border-radius:6px;color:var(--app-muted);cursor:pointer;display:inline-flex;font:inherit;font-size:13px;font-variant-numeric:tabular-nums;font-weight:600;height:28px;justify-content:center;min-width:28px;padding:0 6px;transition:background .16s ease,color .16s ease}
.cpg-button:hover:not(:disabled):not(.is-current){background:var(--app-hover);color:var(--app-text)}
.cpg-button:focus-visible{outline:2px solid var(--app-primary);outline-offset:1px}
.cpg-button.is-current{background:var(--app-hover-3,var(--app-hover-2));color:var(--app-text);cursor:default}
.cpg-button:disabled{cursor:default;opacity:.35}
.cpg-gap{color:var(--app-faint);font-size:12px;min-width:16px;text-align:center}
/* Phones: still one line, the count on the left and the buttons on the right. */
@media(max-width:640px){
  .cpg{display:flex;gap:8px;justify-content:space-between;padding:6px 0 0!important}
  .cpg-range{flex:0 1 auto;font-size:11.5px;min-width:0;overflow:hidden;text-overflow:ellipsis}
  .cpg-buttons{flex:0 0 auto;gap:1px}
  .cpg-button{border-radius:5px;font-size:12px;height:26px;min-width:24px;padding:0 3px}
}
`;
