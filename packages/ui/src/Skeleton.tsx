/**
 * Skeleton - a loading placeholder with a shimmer sweep.
 *
 * Three shapes via `variant`: "text" (a rounded line, multiple with `lines`),
 * "circle" (avatar), "rect" (image/card block). The shimmer is a moving gradient
 * (shimmer keyframes from styles.ts) whose base/highlight colours come from the
 * theme, so it reads in both light and dark. Decorative: aria-hidden, and the
 * whole block should sit inside an element with role="status" while loading.
 *
 * Colours from the theme, radii from tokens; both themes.
 */
import type { CSSProperties } from "react";
import { R, SP } from "@rukin/tokens";
import { useTheme } from "./theme";
import type { Theme } from "./theme";
import { keyframes, ANIM } from "./styles";

export type SkeletonVariant = "text" | "circle" | "rect";

export type SkeletonProps = {
  variant?: SkeletonVariant;
  width?: number | string;
  height?: number | string;
  /** text variant: number of stacked lines (last one shortened). */
  lines?: number;
  /** rect variant border radius (default token md). */
  radius?: number;
  style?: CSSProperties;
};

function shimmerStyle({ C, dark }: Theme, radius: number): CSSProperties {
  // base + a lighter band that sweeps across via background-position animation.
  // The band is one step LIGHTER than the base in both themes. The theme flag
  // is read from the theme, not from C: `C.dark` does not exist, and reading it
  // gave the dark theme the light theme's near-white band.
  const base = C.track;
  // Light theme: the page colour. It used to be `hairline`, which moved a step
  // darker with the page (03.12.2026) and would have flattened the sweep.
  const hi = dark ? C.controlBorder : C.canvas;
  return {
    borderRadius: radius,
    background: `linear-gradient(90deg, ${base} 25%, ${hi} 50%, ${base} 75%)`,
    backgroundSize: "400% 100%",
    animation: ANIM.shimmer,
  };
}

export function Skeleton({
  variant = "text",
  width,
  height,
  lines = 1,
  radius,
  style,
}: SkeletonProps) {
  const theme = useTheme();

  if (variant === "circle") {
    const size = width ?? height ?? 40;
    return (
      <span aria-hidden="true" style={{ display: "inline-block" }}>
        <style>{keyframes}</style>
        <span
          style={{
            display: "block",
            width: size,
            height: height ?? size,
            ...shimmerStyle(theme, R.pill),
            ...style,
          }}
        />
      </span>
    );
  }

  if (variant === "rect") {
    return (
      <span aria-hidden="true" style={{ display: "block" }}>
        <style>{keyframes}</style>
        <span
          style={{
            display: "block",
            width: width ?? "100%",
            height: height ?? 120,
            ...shimmerStyle(theme, radius ?? R.md),
            ...style,
          }}
        />
      </span>
    );
  }

  // text: stack of lines, the last one shorter
  const rows = Math.max(1, lines);
  return (
    <span aria-hidden="true" style={{ display: "block", ...style }}>
      <style>{keyframes}</style>
      {Array.from({ length: rows }).map((_, i) => (
        <span
          key={i}
          style={{
            display: "block",
            width: i === rows - 1 && rows > 1 ? "60%" : width ?? "100%",
            height: height ?? 12,
            marginBottom: i === rows - 1 ? 0 : SP[2],
            ...shimmerStyle(theme, R.sm),
          }}
        />
      ))}
    </span>
  );
}
