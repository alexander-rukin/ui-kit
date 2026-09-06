/**
 * Badge - a small count pill or status dot.
 *
 * Standalone (inline count/dot) or attached to a child element (positioned in a
 * corner via `placement`). Tones resolve from the theme: default (neutral),
 * accent, success (STATUS.done green), warning (PRIO.med amber), error (PRIO.high
 * red). `dot` drops the number for a bare indicator; `count` over `max` shows
 * "max+". Colours from the theme, radii from tokens; both themes.
 */
import type { CSSProperties, ReactNode } from "react";
import { FS, FW, R } from "@rukin/tokens";
import { STATUS } from "@rukin/tokens";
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

function toneColor(theme: Theme, tone: BadgeTone): { bg: string; fg: string } {
  const { C, PRIO } = theme;
  switch (tone) {
    case "accent":
      return { bg: C.accent ?? "", fg: "#fff" };
    case "success":
      return { bg: STATUS.done.dot, fg: "#fff" };
    case "warning":
      return { bg: PRIO.med.dot, fg: "#fff" };
    case "error":
      return { bg: PRIO.high.dot, fg: "#fff" };
    case "default":
    default:
      return { bg: C.muted ?? "", fg: "#fff" };
  }
}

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
  const { bg, fg } = toneColor(theme, tone);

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
              background: bg,
              ...(children ? {} : style),
            }
          : {
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              minWidth: 20,
              height: 20,
              padding: "0 6px",
              boxSizing: "border-box",
              borderRadius: R.pill,
              background: bg,
              color: fg,
              fontSize: FS.xs,
              fontWeight: FW.bold,
              lineHeight: 1,
              fontVariantNumeric: "tabular-nums",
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
            transform: `translate(${vx === "right" ? "35%" : "-35%"}, ${vy === "top" ? "-35%" : "35%"})`,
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
