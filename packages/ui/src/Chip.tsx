/**
 * Chip - a selectable filter chip.
 *
 *   filter (default) - rectangular, accent border + accentSoft fill when active.
 *                      Verbatim from the FilterSheet Chip in the canon.
 *   tab              - pill that reads as a tab row: the active one is filled
 *                      solid with the accent, idle ones sit on the card colour.
 *                      This is the shape the gallery app uses for its category
 *                      row, and it is what a swipeable tab strip should look
 *                      like across the apps. `count` appends a dimmed number.
 *
 * Takes a ref so a scrolling chip row can pull the active chip into view
 * (scrollIntoView) after the tab is switched by a swipe, not by a tap.
 * flexShrink/nowrap keep chips at their own width inside such a row.
 */
import { forwardRef } from "react";
import type { ReactNode } from "react";
import { FS, FW, R } from "@rukin/tokens";
import { useTheme } from "./theme";
import { useHover } from "./useHover";
import { wash, washText } from "./styles";

export type ChipVariant = "filter" | "tab";

const BORDER = 1.5;

export type ChipProps = {
  label: string;
  active?: boolean;
  onClick?: () => void;
  variant?: ChipVariant;
  /** Dimmed counter after the label (tab variant reads best with it). */
  count?: number;
  /** A small picture before the label (an item icon on a material filter). */
  icon?: ReactNode;
};

export const Chip = forwardRef<HTMLButtonElement, ChipProps>(function Chip(
  { label, active = false, onClick, variant = "filter", count, icon },
  ref,
) {
  const { C, RAISED, dark } = useTheme();
  const { hover, pressed, hoverProps } = useHover();
  const tab = variant === "tab";
  // The selected tab is a raised accent face: gradient plus the highlight
  // lines. No shadow under it - chips live in horizontal scrollers, and a
  // scroller clips whatever hangs below its row. A gradient cannot sit under a
  // border, so the selected tab drops it and takes its width as padding.
  const lit = tab && active;
  const shade = !hover && !pressed ? 0 : dark && !lit ? -0.06 : pressed ? 0.1 : 0.05;
  return (
    <button
      ref={ref}
      onClick={onClick}
      // A chip's selected state is visible to the eye by colour, but not to a machine:
      // a gesture test has to read the active tab, not compare border shades.
      aria-pressed={active}
      {...hoverProps}
      style={{
        flex: "0 0 auto",
        whiteSpace: "nowrap",
        // Idle: the control border. A hairline one (1.15:1) left the chip as bare
        // text on a card. An active tab is a solid fill with text on it, so it
        // takes accentFill, the accent that carries white text in both themes.
        border: lit ? "none" : `${BORDER}px solid ${active ? C.accent : C.controlBorder}`,
        // Idle: the theme's hover fill under the pointer. A selected chip
        // keeps its own colour and answers with a wash.
        background: lit ? RAISED.accentFill : active ? C.accentSoft : hover || pressed ? C.hover : C.card,
        // A selected filter chip is a tint: the top line only.
        boxShadow: active ? `${wash(shade)}, ${lit ? RAISED.accentInset : RAISED.edge}` : undefined,
        color: active ? (tab ? C.onAccent : washText(C.accentOnSoft, shade)) : tab ? C.body : C.ink,
        fontSize: FS.sm,
        fontWeight: FW.semibold,
        // A full pill's rounded end eats about r(1 - π/4) of the side padding
        // (r ≈ 17 here, so ~3.6px): 18 reads as the 14 a square edge would give.
        padding: lit ? `${7 + BORDER}px ${18 + BORDER}px` : tab ? "7px 18px" : "9px 16px",
        borderRadius: tab ? R.pill : R.sm,
        cursor: "pointer",
        // Colours only. With "all" the border a tab drops when selected animated
        // its width back from 3px, and the whole row jumped by 6px.
        transition: "background-color .2s, border-color .2s, color .2s, box-shadow .2s",
        WebkitTapHighlightColor: "transparent",
        ...(icon ? { display: "inline-flex", alignItems: "center", gap: 6 } : null),
      }}
    >
      {icon}
      {label}
      {count !== undefined && (
        <span style={{ opacity: 0.6, fontWeight: FW.medium, marginLeft: 4 }}>{count}</span>
      )}
    </button>
  );
});
