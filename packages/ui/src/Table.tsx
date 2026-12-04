/**
 * Table - a data table with a header, zebra/hairline body rows and row hover.
 *
 * Columns are declared as an array of { key, title, align?, render? }; rows are
 * plain data objects. A column may be `sortable` - clicking its header toggles
 * asc/desc. Sorting can be internal (uncontrolled: the table reorders the rows
 * itself by the raw value at `key`) or driven by the parent (controlled: pass
 * `sort` + `onSortChange` and reorder the data yourself). On a narrow screen the
 * table scrolls horizontally inside its own container (overflow-x: auto), so the
 * page body never scrolls sideways.
 *
 * Accessibility: real <table>/<thead>/<tbody>, <th scope="col">, aria-sort on
 * the active sort column, and sortable headers are keyboard-focusable buttons.
 * Colours from the theme, sizes/radii from tokens; both themes.
 */
import { useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { FS, FW, R, SP } from "@rukin/tokens";
import { useTheme } from "./theme";
import type { Theme } from "./theme";

export type TableAlign = "left" | "center" | "right";

export type TableColumn<T> = {
  /** Field key on the row; also the sort key and the fallback cell value. */
  key: string;
  title: ReactNode;
  align?: TableAlign;
  sortable?: boolean;
  width?: number | string;
  /** Custom cell renderer; defaults to String(row[key]). */
  render?: (row: T, index: number) => ReactNode;
};

export type TableSort = { key: string; dir: "asc" | "desc" };

export type TableProps<T> = {
  columns: TableColumn<T>[];
  rows: T[];
  /** Stable row key; defaults to the row index. */
  rowKey?: (row: T, index: number) => string | number;
  /** Controlled sort state (pair with onSortChange). */
  sort?: TableSort | null;
  onSortChange?: (sort: TableSort) => void;
  /** Uncontrolled initial sort. */
  defaultSort?: TableSort | null;
  /** Zebra striping on body rows (default true). */
  zebra?: boolean;
  style?: CSSProperties;
};

function cmp(a: unknown, b: unknown): number {
  if (a == null && b == null) return 0;
  if (a == null) return -1;
  if (b == null) return 1;
  if (typeof a === "number" && typeof b === "number") return a - b;
  return String(a).localeCompare(String(b), undefined, { numeric: true });
}

export function Table<T extends Record<string, unknown>>({
  columns,
  rows,
  rowKey,
  sort,
  onSortChange,
  defaultSort = null,
  zebra = true,
  style,
}: TableProps<T>) {
  const { C } = useTheme();
  const [internalSort, setInternalSort] = useState<TableSort | null>(defaultSort);
  const [hovered, setHovered] = useState<number | null>(null);
  const [hotCol, setHotCol] = useState<string | null>(null);
  const controlled = sort !== undefined;
  const activeSort = controlled ? sort ?? null : internalSort;

  const toggleSort = (key: string) => {
    const next: TableSort =
      activeSort && activeSort.key === key
        ? { key, dir: activeSort.dir === "asc" ? "desc" : "asc" }
        : { key, dir: "asc" };
    if (controlled) onSortChange?.(next);
    else setInternalSort(next);
  };

  // Uncontrolled tables reorder the rows themselves; controlled ones trust the
  // parent to hand rows in the desired order.
  const view =
    !controlled && internalSort
      ? [...rows].sort((ra, rb) => {
          const d = cmp(ra[internalSort.key], rb[internalSort.key]);
          return internalSort.dir === "asc" ? d : -d;
        })
      : rows;

  return (
    <div
      style={{
        overflowX: "auto",
        WebkitOverflowScrolling: "touch",
        // faintLine for the outline (hairline is left to the row dividers).
        border: `1px solid ${C.faintLine}`,
        borderRadius: R.md,
        background: C.card,
        ...style,
      }}
    >
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: FS.base,
          color: C.ink,
        }}
      >
        <thead>
          <tr>
            {columns.map((col) => {
              const isActive = activeSort?.key === col.key;
              return (
                <th
                  key={col.key}
                  scope="col"
                  aria-sort={
                    col.sortable
                      ? isActive
                        ? activeSort!.dir === "asc"
                          ? "ascending"
                          : "descending"
                        : "none"
                      : undefined
                  }
                  style={headCell(C, col.align, col.width)}
                >
                  {col.sortable ? (
                    <button
                      type="button"
                      onClick={() => toggleSort(col.key)}
                      onPointerEnter={() => setHotCol(col.key)}
                      onPointerLeave={() => setHotCol((k) => (k === col.key ? null : k))}
                      style={sortBtn(C, col.align, isActive, hotCol === col.key)}
                    >
                      {col.title}
                      <SortGlyph active={isActive} dir={activeSort?.dir} c={(isActive ? C.accentOnSoft : C.muted) ?? ""} />
                    </button>
                  ) : (
                    col.title
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {view.map((row, i) => {
            const key = rowKey ? rowKey(row, i) : i;
            const striped = zebra && i % 2 === 1;
            return (
              <tr
                key={key}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered((h) => (h === i ? null : h))}
                style={{
                  background:
                    // hover, not accentSoft: the soft accent means SELECTED.
                    hovered === i ? C.hoverSoft : striped ? `color-mix(in srgb, ${C.canvas} 50%, ${C.card})` : "transparent",
                  transition: "background .12s",
                }}
              >
                {columns.map((col, ci) => (
                  <td key={col.key} style={bodyCell(C, col.align, ci === 0)}>
                    {col.render ? col.render(row, i) : (row[col.key] as ReactNode)}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function SortGlyph({
  active,
  dir,
  c,
}: {
  active: boolean;
  dir?: "asc" | "desc";
  c: string;
}) {
  return (
    <svg width="10" height="12" viewBox="0 0 10 12" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
      <path
        d="M5 1 L8 4.5 L2 4.5 Z"
        fill={active && dir === "asc" ? c : "currentColor"}
        opacity={active && dir !== "asc" ? 0.4 : 1}
      />
      <path
        d="M5 11 L2 7.5 L8 7.5 Z"
        fill={active && dir === "desc" ? c : "currentColor"}
        opacity={active && dir !== "desc" ? 0.4 : 1}
      />
    </svg>
  );
}

const headCell = (
  C: Theme["C"],
  align: TableAlign = "left",
  width?: number | string,
): CSSProperties => ({
  textAlign: align,
  width,
  padding: `${SP[3]}px ${SP[4]}px`,
  fontSize: FS.sm,
  fontWeight: FW.semibold,
  color: C.muted,
  // Twice the zebra tint: on the card colour the header read as one more row.
  background: C.canvas,
  borderBottom: `1px solid ${C.hairline}`,
  whiteSpace: "nowrap",
});

const sortBtn = (
  C: Theme["C"],
  align: TableAlign = "left",
  active: boolean,
  hot: boolean,
): CSSProperties => ({
  display: "inline-flex",
  alignItems: "center",
  gap: SP[1],
  justifyContent:
    align === "right" ? "flex-end" : align === "center" ? "center" : "flex-start",
  border: "none",
  background: "transparent",
  padding: 0,
  margin: 0,
  font: "inherit",
  fontWeight: FW.semibold,
  // Under the pointer a sortable title goes to ink - the active one too: a
  // click on it turns the order round, so it has to answer the pointer. Its
  // arrow keeps the accent.
  color: hot ? C.ink : active ? C.accentOnSoft : C.muted,
  transition: "color .12s",
  cursor: "pointer",
});

// The first column names the row, so it is the one in ink; the rest are body.
// With every cell in body the name read paler than any value a caller set in ink.
const bodyCell = (C: Theme["C"], align: TableAlign = "left", lead = false): CSSProperties => ({
  textAlign: align,
  padding: `${SP[3]}px ${SP[4]}px`,
  borderBottom: `1px solid ${C.hairline}`,
  color: lead ? C.ink : C.body,
});
