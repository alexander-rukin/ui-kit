/**
 * CardGrid - a responsive grid of face-cards.
 *
 * A thin layout wrapper: it owns spacing (the `gap` from tokens) and the column
 * track, nothing visual. Feed it <Card> children. Because Card carries a default
 * marginBottom for stacked lists, in a grid pass each Card style={{ marginBottom: 0 }}
 * so the grid gap is the single source of rhythm (see the kit demo).
 */
import type { CSSProperties, ReactNode } from "react";
import { SP } from "@rukin/tokens";

export type CardGridProps = {
  children: ReactNode;
  /** Minimum card width before wrapping to a new column. */
  minColWidth?: number;
  style?: CSSProperties;
};

export function CardGrid({ children, minColWidth = 240, style }: CardGridProps) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(auto-fill, minmax(${minColWidth}px, 1fr))`,
        gap: SP[3],
        ...style,
      }}
    >
      {children}
    </div>
  );
}
