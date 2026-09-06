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
import { useState } from "react";
import type { CSSProperties } from "react";
import { FS, FW, R } from "@rukin/tokens";
import { useTheme } from "./theme";
import type { Theme } from "./theme";

export type PaginationProps = {
  /** 1-based current page. */
  current: number;
  /** Total number of pages. */
  total: number;
  onChange: (page: number) => void;
  /** Pages shown on each side of the current one (default 1). */
  siblingCount?: number;
  style?: CSSProperties;
};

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
  style,
}: PaginationProps) {
  const { C } = useTheme();
  if (total <= 1) return null;
  const pages = pageRange(current, total, siblingCount);

  const go = (p: number) => {
    if (p < 1 || p > total || p === current) return;
    onChange(p);
  };

  return (
    <nav
      aria-label="Pagination"
      style={{ display: "inline-flex", alignItems: "center", gap: 4, ...style }}
    >
      <Arrow C={C} dir="prev" disabled={current <= 1} onClick={() => go(current - 1)} />
      {pages.map((p, i) =>
        p === "…" ? (
          <span
            key={`dots-${i}`}
            aria-hidden="true"
            style={{
              minWidth: 34,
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
        border: `1px solid ${active ? C.accent : "transparent"}`,
        borderRadius: R.sm,
        background: active ? C.accent : hover ? C.canvas : "transparent",
        color: active ? "#fff" : C.body,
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
  const [hover, setHover] = useState(false);
  return (
    <button
      type="button"
      aria-label={dir === "prev" ? "Previous" : "Next"}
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
        border: `1px solid ${C.hairline}`,
        borderRadius: R.sm,
        background: !disabled && hover ? C.canvas : C.card,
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
