/**
 * Pagination - page numbers with prev/next controls.
 *
 * Shows the first and last page always, a window of `siblingCount` pages around
 * the current one, and an ellipsis where the range is clipped. The active page
 * takes the accent fill; prev/next are disabled at the edges. Controlled via
 * `current` (1-based) + `total` (page count) + `onChange`.
 *
 * Accessibility: <nav aria-label>, page buttons carry aria-current="page" for
 * the active one; the ellipsis is inert. Colours from the theme, sizes from
 * tokens; both themes.
 */
import { useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { FS, FW, R } from "@rukin/tokens";
import { useTheme } from "./theme";
import type { Theme } from "./theme";
import { useKitT } from "./strings";

export type PaginationProps = {
  /** 1-based current page. */
  current: number;
  /** Total number of pages. */
  total: number;
  onChange: (page: number) => void;
  /** Pages shown on each side of the current one (default 1). */
  siblingCount?: number;
  /**
   * "‹ 4 / 20 ›" instead of the row of pages. "auto" (default) switches to it
   * when the row does not fit the parent; true / false force it.
   */
  compact?: boolean | "auto";
  style?: CSSProperties;
};

/** Side of a page cell and the gap between cells, px. */
const CELL = 34;
const GAP = 4;

/** Build the [1, "…", 4,5,6, "…", 20] shape. */
function pageRange(current: number, total: number, siblings: number): (number | "…")[] {
  const totalShown = siblings * 2 + 5; // first,last, current, 2 boundaries + siblings
  if (total <= totalShown) return Array.from({ length: total }, (_, i) => i + 1);

  const left = Math.max(current - siblings, 1);
  const right = Math.min(current + siblings, total);
  const showLeftDots = left > 2;
  const showRightDots = right < total - 1;

  const out: (number | "…")[] = [1];
  if (showLeftDots) out.push("…");
  else for (let p = 2; p < left; p++) out.push(p);
  for (let p = left; p <= right; p++) if (p !== 1 && p !== total) out.push(p);
  if (showRightDots) out.push("…");
  else for (let p = right + 1; p < total; p++) out.push(p);
  out.push(total);
  return out;
}

export function Pagination({
  current,
  total,
  onChange,
  siblingCount = 1,
  compact = "auto",
  style,
}: PaginationProps) {
  const t = useKitT();
  const { C } = useTheme();
  const pages = pageRange(current, total, siblingCount);
  // Compact mode. "auto" measures the room the parent gives: when the full
  // row of pages does not fit (a phone: nine 34px cells need 340px), the row
  // becomes "‹ 4 / 20 ›" instead of pushing the page into a horizontal scroll.
  const navRef = useRef<HTMLElement>(null);
  // Room for the widest row this `total` can give, not for the row of the
  // current page: near the ends the row is shorter, and a threshold taken from
  // it switched the mode back and forth while paging (and dropped the focus).
  const slots = Math.min(total, siblingCount * 2 + 5);
  const need = (slots + 2) * CELL + (slots + 1) * GAP;
  const [tight, setTight] = useState(false);
  useLayoutEffect(() => {
    const host = navRef.current?.parentElement;
    if (compact !== "auto" || !host) return;
    const measure = () => {
      const cs = getComputedStyle(host);
      const room = host.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      setTight(room < need);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(host);
    return () => ro.disconnect();
  }, [compact, need]);
  if (total <= 1) return null;
  const isCompact = compact === "auto" ? tight : compact;

  const go = (p: number) => {
    if (p < 1 || p > total || p === current) return;
    onChange(p);
  };

  return (
    <nav
      ref={navRef}
      aria-label={t("pagination")}
      style={{ display: "inline-flex", alignItems: "center", gap: GAP, ...style }}
    >
      <Arrow C={C} dir="prev" disabled={current <= 1} onClick={() => go(current - 1)} />
      {isCompact && (
        <span
          aria-current="page"
          aria-label={t("pageOf", { current, total })}
          style={{
            minWidth: CELL * 2,
            textAlign: "center",
            fontSize: FS.base,
            fontWeight: FW.semibold,
            color: C.ink,
            fontVariantNumeric: "tabular-nums",
            whiteSpace: "nowrap",
          }}
        >
          {current}
          <span style={{ color: C.muted, fontWeight: FW.medium }}> / {total}</span>
        </span>
      )}
      {!isCompact && pages.map((p, i) =>
        p === "…" ? (
          <span
            key={`dots-${i}`}
            aria-hidden="true"
            style={{
              minWidth: CELL,
              textAlign: "center",
              color: C.muted,
              fontSize: FS.base,
              userSelect: "none",
            }}
          >
            …
          </span>
        ) : (
          <PageBtn key={p} C={C} page={p} active={p === current} onClick={() => go(p)} />
        ),
      )}
      <Arrow C={C} dir="next" disabled={current >= total} onClick={() => go(current + 1)} />
    </nav>
  );
}

function PageBtn({
  C,
  page,
  active,
  onClick,
}: {
  C: Theme["C"];
  page: number;
  active: boolean;
  onClick: () => void;
}) {
  const [hover, setHover] = useState(false);
  const { RAISED } = useTheme();
  return (
    <button
      type="button"
      aria-current={active ? "page" : undefined}
      onClick={onClick}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      style={{
        minWidth: 34,
        height: 34,
        padding: "0 8px",
        // The current page is a raised accent face; the other pages stay
        // flat text with a hover fill.
        border: "none",
        borderRadius: R.sm,
        background: active ? RAISED.accentFill : hover ? C.hover : "transparent",
        boxShadow: active ? `${RAISED.accentInset}, ${RAISED.accentDrop}` : undefined,
        color: active ? C.onAccent : C.body,
        fontSize: FS.base,
        fontWeight: active ? FW.semibold : FW.medium,
        fontFamily: "inherit",
        cursor: "pointer",
        transition: "background .12s, color .12s",
      }}
    >
      {page}
    </button>
  );
}

function Arrow({
  C,
  dir,
  disabled,
  onClick,
}: {
  C: Theme["C"];
  dir: "prev" | "next";
  disabled: boolean;
  onClick: () => void;
}) {
  const t = useKitT();
  const [hover, setHover] = useState(false);
  const { RAISED } = useTheme();
  return (
    <button
      type="button"
      aria-label={t(dir === "prev" ? "prevPage" : "nextPage")}
      disabled={disabled}
      onClick={onClick}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      style={{
        width: 34,
        height: 34,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        // A raised neutral face like the secondary button; a disabled arrow
        // is not liftable, so it keeps the highlight ring and loses the shadow.
        border: "none",
        borderRadius: R.sm,
        background: !disabled && hover ? RAISED.fillHover : RAISED.fill,
        boxShadow: disabled ? RAISED.inset : `${RAISED.inset}, ${RAISED.drop}`,
        color: disabled ? C.muted : C.body,
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
        transition: "background .12s",
      }}
    >
      <svg width="8" height="12" viewBox="0 0 8 12" fill="none" aria-hidden="true">
        <path
          d={dir === "prev" ? "M6.5 1.5 L2 6 L6.5 10.5" : "M1.5 1.5 L6 6 L1.5 10.5"}
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
