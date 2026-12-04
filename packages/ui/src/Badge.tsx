/**
 * Badge - a small count pill or status dot.
 *
 * Standalone (inline count/dot) or attached to a child element (positioned in a
 * corner via `placement`). Tones: default (neutral), accent, success, warning,
 * error. `dot` drops the number for a bare indicator; `count` over `max` shows
 * "max+". Colours from the theme, radii from tokens; both themes.
 *
 * Two colour sets, because a count and a dot ask for different things:
 *   - a count is TEXT on a fill, so it takes the theme's SOLID pairs (and
 *     accentFill), each tuned to 4.5:1 with its own text colour. White on the
 *     vivid status colours was 2.1:1 on amber and 3.1:1 on green;
 *   - a dot carries no text, so it keeps the vivid status colour.
 *
 * An attached badge is centred ON the corner of the child and is smaller than
 * a standalone one, with a ring of the surface colour: a 20px badge pushed 35%
 * off the corner covered most of a 24px icon.
 */
import type { CSSProperties, ReactNode } from "react";
import { FS, FW, R, SP, STATUS } from "@rukin/tokens";
import { useTheme } from "./theme";
import type { Theme } from "./theme";

export type BadgeTone = "default" | "accent" | "success" | "warning" | "error";
export type BadgePlacement = "top-right" | "top-left" | "bottom-right" | "bottom-left";

export type BadgeProps = {
  /** Number to show; omit for a dot or a wrapper-only badge. */
  count?: number;
  /** Bare indicator dot with no number. */
  dot?: boolean;
  tone?: BadgeTone;
  /** Cap the number (e.g. max=99 -> "99+"). */
  max?: number;
  /** Render even when count is 0 (default hides at 0). */
  showZero?: boolean;
  /** When set, the badge floats in this corner of the child. */
  children?: ReactNode;
  placement?: BadgePlacement;
  style?: CSSProperties;
};

/** `bg` + `fg` paint a count; `dot` is the colour of the bare indicator. */
function toneColor(theme: Theme, tone: BadgeTone): { bg: string; fg: string; dot: string } {
  const { C, PRIO, SOLID } = theme;
  switch (tone) {
    case "accent":
      return { bg: C.accentFill ?? "", fg: C.onAccent ?? "", dot: C.accent ?? "" };
    case "success":
      return { ...SOLID.success, dot: STATUS.done.dot };
    case "warning":
      return { ...SOLID.warning, dot: PRIO.med.dot };
    case "error":
      return { ...SOLID.error, dot: PRIO.high.dot };
    case "default":
    default:
      return { ...SOLID.neutral, dot: C.muted ?? "" };
  }
}

/** Height of a count badge: on its own, and attached to the corner of a child. */
const SIZE = 20;
const SIZE_ATTACHED = 16;

export function Badge({
  count,
  dot = false,
  tone = "default",
  max = 99,
  showZero = false,
  children,
  placement = "top-right",
  style,
}: BadgeProps) {
  const theme = useTheme();
  const { bg, fg, dot: dotColor } = toneColor(theme, tone);
  const attached = Boolean(children);
  const size = attached ? SIZE_ATTACHED : SIZE;
  // Separates the badge from the glyph it overlaps.
  const ring = attached ? { boxShadow: `0 0 0 2px ${theme.C.card}` } : null;

  const hasNum = typeof count === "number";
  const hidden = hasNum && count === 0 && !showZero && !dot;
  const label = hasNum ? (count! > max ? `${max}+` : String(count)) : "";

  const badge = hidden ? null : (
    <span
      aria-hidden={dot || undefined}
      style={
        dot
          ? {
              display: "inline-block",
              width: 10,
              height: 10,
              borderRadius: R.pill,
              background: dotColor,
              ...ring,
              ...(children ? {} : style),
            }
          : {
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              minWidth: size,
              height: size,
              padding: `0 ${attached ? SP[1] : 6}px`,
              boxSizing: "border-box",
              borderRadius: R.pill,
              background: bg,
              color: fg,
              fontSize: FS.xs,
              fontWeight: FW.bold,
              lineHeight: 1,
              fontVariantNumeric: "tabular-nums",
              ...ring,
              ...(children ? {} : style),
            }
      }
    >
      {dot ? "" : label}
    </span>
  );

  if (!children) return badge;

  const [vy, vx] = placement.split("-") as ["top" | "bottom", "left" | "right"];
  return (
    <span style={{ position: "relative", display: "inline-flex", ...style }}>
      {children}
      {badge && (
        <span
          style={{
            position: "absolute",
            [vy]: 0,
            [vx]: 0,
            // Centre of the badge on the corner of the child.
            transform: `translate(${vx === "right" ? "50%" : "-50%"}, ${vy === "top" ? "-50%" : "50%"})`,
            display: "flex",
            zIndex: 1,
            pointerEvents: "none",
          }}
        >
          {badge}
        </span>
      )}
    </span>
  );
}
