/**
 * Card - the surface container.
 *
 * Default = the tasks canon card shell (card background, radius md, soft shadow
 * in light theme / hairline border in dark, overflow hidden). Two opt-in layers:
 *   - accentBar: the canon left priority bar (4px) + 6px content inset.
 *   - glass: gym's opt-in glassmorphism tier (backdrop blur) from the optional
 *     token layer. NOT part of the tasks canon default - pass explicitly.
 *
 * The task-specific content (title, steps, progress, PrioTag, Tags, ...) is
 * composed as children; this component owns only the visual surface.
 */
import type { CSSProperties, ReactNode } from "react";
import { R, SP } from "@rukin/tokens";
import { optional } from "@rukin/tokens/build/tokens.optional";
import { useTheme } from "./theme";
import { useHover } from "./useHover";

export type GlassTier = "subtle" | "card" | "raised" | "overlay";

export type CardProps = {
  children: ReactNode;
  onClick?: () => void;
  /** Opt-in glassmorphism tier (gym layer). Omit for the flat tasks canon look. */
  glass?: GlassTier;
  /** Left priority bar colour; adds the canon 6px content inset when set. */
  accentBar?: string;
  /** Escape hatch for per-instance overrides (e.g. drop the default margin). */
  style?: CSSProperties;
};

export function Card({ children, onClick, glass, accentBar, style }: CardProps) {
  const { C, dark } = useTheme();
  // A clickable card lifts under the pointer; a plain one does not react.
  const { hover, pressed, hoverProps } = useHover(!onClick);
  const glassStyle: CSSProperties = glass
    ? {
        backdropFilter: optional.glass[glass],
        WebkitBackdropFilter: optional.glass[glass],
      }
    : {};
  return (
    <div
      onClick={onClick}
      {...(onClick ? hoverProps : null)}
      style={{
        background: pressed ? C.hover : C.card,
        transition: "box-shadow .15s, border-color .15s, background .15s",
        borderRadius: R.md,
        padding: `${SP[4]}px ${SP[4]}px`,
        marginBottom: SP[3],
        cursor: onClick ? "pointer" : "default",
        WebkitTapHighlightColor: "transparent",
        position: "relative",
        boxShadow: hover ? C.shadowOverlay : C.shadow,
        overflow: "hidden",
        // `dark` is the theme's own flag. This line used to read `C.dark`, which
        // does not exist, so the dark theme never got the hairline promised above.
        // Dark: a shadow separates nothing there, so the lift is the border.
        border: `1px solid ${dark ? (hover ? C.controlBorder : C.hairline) : "transparent"}`,
        // The light theme's border is transparent, and the background used to
        // paint under it: content clipped by overflow (finance's ring pager
        // peeks) stopped 1px short of the visible edge, a white strip
        // there. Painting only the padding box puts the clip on the edge.
        backgroundClip: "padding-box",
        ...glassStyle,
        ...style,
      }}
    >
      {accentBar && (
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: 4,
            background: accentBar,
          }}
        />
      )}
      <div style={{ paddingLeft: accentBar ? 6 : 0 }}>{children}</div>
    </div>
  );
}
