/**
 * Grid + Stack - lightweight layout primitives.
 *
 * Grid: a CSS grid container. `cols` is either a fixed column count or a
 * responsive object { base, sm, md, lg } resolved with a container-driven
 * `auto-fit` fallback via `minColWidth` when you want it to reflow on its own.
 * The simplest use is `cols={3}`; for a self-reflowing gallery pass `minColWidth`
 * and leave cols off. `gap` indexes the SP scale.
 *
 * Stack: a flex row/column with a token gap - the common "space things evenly"
 * helper so callers stop hand-rolling flex+gap inline.
 *
 * These are thin wrappers: they only own layout, never colour or spacing values
 * beyond the SP gap token.
 */
import type { CSSProperties, ElementType, ReactNode } from "react";
import { SP } from "@rukin/tokens";

type SpKey = keyof typeof SP;

export type GridProps = {
  children: ReactNode;
  /** Fixed column count. Ignored when `minColWidth` is set (auto-fit wins). */
  cols?: number;
  /** Self-reflowing columns: each at least this many px, auto-fit to width. */
  minColWidth?: number;
  /** Gap between cells, SP scale key (default "4"). */
  gap?: SpKey;
  as?: ElementType;
  style?: CSSProperties;
};

export function Grid({ children, cols = 2, minColWidth, gap = "4", as, style }: GridProps) {
  const Tag = (as ?? "div") as ElementType;
  const template = minColWidth
    ? `repeat(auto-fit, minmax(${minColWidth}px, 1fr))`
    : `repeat(${cols}, minmax(0, 1fr))`;
  return (
    <Tag
      style={{
        display: "grid",
        gridTemplateColumns: template,
        gap: SP[gap],
        ...style,
      }}
    >
      {children}
    </Tag>
  );
}

export type StackProps = {
  children: ReactNode;
  /** Main axis: vertical column (default) or horizontal row. */
  direction?: "vertical" | "horizontal";
  /** Gap between children, SP scale key (default "3"). */
  gap?: SpKey;
  align?: CSSProperties["alignItems"];
  justify?: CSSProperties["justifyContent"];
  wrap?: boolean;
  as?: ElementType;
  style?: CSSProperties;
};

export function Stack({
  children,
  direction = "vertical",
  gap = "3",
  align,
  justify,
  wrap,
  as,
  style,
}: StackProps) {
  const Tag = (as ?? "div") as ElementType;
  return (
    <Tag
      style={{
        display: "flex",
        flexDirection: direction === "vertical" ? "column" : "row",
        gap: SP[gap],
        alignItems: align,
        justifyContent: justify,
        flexWrap: wrap ? "wrap" : undefined,
        ...style,
      }}
    >
      {children}
    </Tag>
  );
}
