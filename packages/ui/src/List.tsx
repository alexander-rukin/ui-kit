/**
 * List + ListRow - rows inside a Card: one spacing rule for every list in every app.
 *
 * Why it exists (the owner, 01.12.2026): the kit had no list, so each list was built
 * by hand with its own row padding - 8px in one card, 12px in the next, and the first
 * and last row added their pad on top of the card's own 16px.
 *
 *   divided (default) - hairline between rows, SP[3] above and below each rule.
 *   plain             - no rules; each row carries an SP[2] inset that doubles as the
 *                       highlight of a `selected` row (a tappable list of choices).
 *
 * The rule for both: the outer edges of the list add NOTHING to the card's padding.
 * In `divided` the first row has no top pad and the last no bottom pad; in `plain`
 * the first and last row are pulled back by their inset, so the highlight may use
 * the card's padding but the content still starts and ends 16px from the card edge.
 * A footer under a divided list (a total, a note) follows the same rhythm:
 * marginTop SP[3], paddingTop SP[3], a hairline borderTop.
 *
 * A row with onClick is a button for the keyboard too (Tab, Enter, Space).
 *
 * ListRow lays out leading (icon/tile, centred on the row) | text column: title and
 * trailing (amount) on one baseline, subtitle and `children` under them at the full
 * width of the column (sub-rows may carry their own amounts at the right edge).
 * Title and subtitle are nodes: pass styled spans for emphasis or a tone, the row
 * only sets the defaults (title base/ink, subtitle xs/muted, trailing base/bold).
 */
import { Children, Fragment, createContext, isValidElement, useContext } from "react";
import type { CSSProperties, KeyboardEvent, ReactElement, ReactNode } from "react";
import { FS, FW, R, SP } from "@rukin/tokens";
import { useTheme } from "./theme";

export type ListVariant = "divided" | "plain";

type RowPlace = { variant: ListVariant; first: boolean; last: boolean };
const ListCtx = createContext<RowPlace>({ variant: "divided", first: true, last: true });

/** Rows as rendered: fragments are opened up so each of their rows counts on its own
 *  (a fragment counted as one row lost its inner rules), and empty slots drop out. */
function rowsOf(children: ReactNode): ReactNode[] {
  return Children.toArray(children).flatMap((c) =>
    isValidElement(c) && c.type === Fragment ? rowsOf((c as ReactElement<{ children?: ReactNode }>).props.children) : [c],
  );
}

export type ListProps = {
  children: ReactNode;
  variant?: ListVariant;
  /** Accessible name of the list, when the card has no heading of its own. */
  label?: string;
  style?: CSSProperties;
};

export function List({ children, variant = "divided", label, style }: ListProps) {
  const { C } = useTheme();
  const items = rowsOf(children);
  const n = items.length;
  return (
    <div role="list" aria-label={label} style={{ display: "flex", flexDirection: "column", ...style }}>
      {items.map((child, i) => {
        const first = i === 0;
        const last = i === n - 1;
        // The rule sits on the wrapper; the row's own pad is inside the row, so the
        // whole visible band is the tap area (ListRow reads first/last from context).
        const edge: CSSProperties =
          variant === "divided"
            ? { borderTop: first ? "none" : `1px solid ${C.hairline}` }
            : { margin: `${first ? -SP[2] : 0}px 0 ${last ? -SP[2] : 0}px` };
        return (
          <div key={isValidElement(child) && child.key != null ? child.key : i} role="listitem" style={edge}>
            <ListCtx.Provider value={{ variant, first, last }}>{child}</ListCtx.Provider>
          </div>
        );
      })}
    </div>
  );
}

export type ListRowProps = {
  /** Icon or tile on the left; its width sets the indent of `children`. */
  leading?: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
  /** Right column, usually an amount. */
  trailing?: ReactNode;
  /** Extra lines under the text column (sub-rows, notes). */
  children?: ReactNode;
  onClick?: () => void;
  /** plain lists: highlight the row as the current choice. */
  selected?: boolean;
  style?: CSSProperties;
};

const present = (v: ReactNode) => v !== undefined && v !== null && v !== false;

export function ListRow({ leading, title, subtitle, trailing, children, onClick, selected, style }: ListRowProps) {
  const { C } = useTheme();
  const { variant, first, last } = useContext(ListCtx);
  const plain = variant === "plain";
  const hasLeading = present(leading);
  const hasTrailing = present(trailing);
  const cols = hasLeading ? "auto minmax(0, 1fr)" : "minmax(0, 1fr)";
  const onKey = onClick
    ? (e: KeyboardEvent) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }
    : undefined;
  return (
    <div
      onClick={onClick}
      onKeyDown={onKey}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-pressed={onClick && selected !== undefined ? selected : undefined}
      style={{
        display: "grid",
        gridTemplateColumns: cols,
        columnGap: SP[3],
        alignItems: "center",
        ...(plain
          ? {
              padding: `${SP[2]}px ${SP[3]}px`,
              margin: `0 -${SP[3]}px`,
              borderRadius: R.md,
              background: selected ? C.accentSoft : "transparent",
            }
          : { padding: `${first ? 0 : SP[3]}px 0 ${last ? 0 : SP[3]}px` }),
        cursor: onClick ? "pointer" : undefined,
        WebkitTapHighlightColor: "transparent",
        ...style,
      }}
    >
      {hasLeading && <div style={{ display: "flex" }}>{leading}</div>}
      <div style={{ minWidth: 0 }}>
        {/* The amount sits on the title's line, and the subtitle runs the full
            width under both (the owner, 01.12: not centred on the row). */}
        <div style={{ display: "flex", alignItems: "baseline", gap: SP[2] }}>
          <div style={{ flex: 1, minWidth: 0, fontSize: FS.base, color: C.ink, overflowWrap: "anywhere" }}>{title}</div>
          {hasTrailing && (
            <div style={{ fontSize: FS.base, fontWeight: FW.bold, color: C.ink, whiteSpace: "nowrap", textAlign: "right" }}>
              {trailing}
            </div>
          )}
        </div>
        {present(subtitle) && <div style={{ fontSize: FS.xs, color: C.muted, marginTop: SP[1] }}>{subtitle}</div>}
        {present(children) && <div style={{ minWidth: 0 }}>{children}</div>}
      </div>
    </div>
  );
}
