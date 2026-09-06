/**
 * Banner - a full-width announcement strip.
 *
 * Where Alert is an inline block sized to its content, Banner spans the whole
 * width of its container - the page-top / section-top system notice. Four tones
 * (info / success / warning / error) resolve their colours from the theme via
 * toneColors: a soft tinted fill, a vivid tone icon, readable text, an optional
 * inline action and an optional dismiss ×.
 *
 * role="status" (info/success) / role="alert" (warning/error). Colours from the
 * theme; radii/spacing from tokens.
 */
import { useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { FS, FW, R, SP } from "@rukin/tokens";
import { useTheme } from "./theme";
import { toneColors, ToneIcon } from "./feedback";
import type { FeedbackTone } from "./feedback";
import { Icon } from "./Icon";

export type BannerProps = {
  tone?: FeedbackTone;
  children?: ReactNode;
  /** Inline action element (usually a Button/Link) shown before the ×. */
  action?: ReactNode;
  /** When set, shows a dismiss × that calls this. */
  onClose?: () => void;
  /** Square off the corners for a flush page-top strip. Default false (radius). */
  square?: boolean;
  style?: CSSProperties;
};

export function Banner({ tone = "info", children, action, onClose, square, style }: BannerProps) {
  const theme = useTheme();
  const { C } = theme;
  const tc = toneColors(theme, tone);
  const [xHover, setXHover] = useState(false);

  return (
    <div
      role={tone === "warning" || tone === "error" ? "alert" : "status"}
      style={{
        display: "flex",
        alignItems: "center",
        gap: SP[3],
        width: "100%",
        boxSizing: "border-box",
        background: tc.soft,
        // A full thin tone-tinted outline - no box-shadow and no one-sided
        // bottom border (which read like a stray drop-shadow).
        border: `1px solid ${tc.base}33`,
        borderRadius: square ? 0 : R.md,
        padding: `${SP[3]}px ${SP[5]}px`,
        ...style,
      }}
    >
      <ToneIcon tone={tone} color={tc.base} />
      <div style={{ flex: 1, minWidth: 0, fontSize: FS.base, fontWeight: FW.medium, color: C.ink, lineHeight: 1.45 }}>
        {children}
      </div>
      {action && <div style={{ flexShrink: 0 }}>{action}</div>}
      {onClose && (
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          onPointerEnter={() => setXHover(true)}
          onPointerLeave={() => setXHover(false)}
          style={{
            flexShrink: 0,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: 26,
            height: 26,
            padding: 0,
            border: "none",
            borderRadius: 999,
            cursor: "pointer",
            color: C.muted,
            background: xHover ? `${C.muted}22` : "transparent",
            transition: "background .15s",
          }}
        >
          <Icon name="x" size={15} />
        </button>
      )}
    </div>
  );
}
