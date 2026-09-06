/**
 * Alert / Infobox - a static in-flow notice (not an overlay).
 *
 * Four tones (info / success / warning / error) resolve their colours from the
 * theme via toneColors: a soft tinted surface, a vivid left accent bar + icon,
 * a readable title and body. `onClose` adds a dismiss × in the corner.
 *
 * role="status" (info/success) / role="alert" (warning/error) so assistive tech
 * announces it appropriately. Colours from the theme; radii/spacing from tokens.
 */
import { useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { FS, FW, R, SP } from "@rukin/tokens";
import { useTheme } from "./theme";
import { toneColors, ToneIcon } from "./feedback";
import type { FeedbackTone } from "./feedback";
import { Icon } from "./Icon";

export type AlertProps = {
  tone?: FeedbackTone;
  /** Optional bold heading above the body. */
  title?: string;
  children?: ReactNode;
  /** When set, shows a dismiss × that calls this. */
  onClose?: () => void;
  style?: CSSProperties;
};

export function Alert({ tone = "info", title, children, onClose, style }: AlertProps) {
  const theme = useTheme();
  const { C } = theme;
  const tc = toneColors(theme, tone);
  const [xHover, setXHover] = useState(false);

  return (
    <div
      role={tone === "warning" || tone === "error" ? "alert" : "status"}
      style={{
        display: "flex",
        gap: SP[3],
        alignItems: "flex-start",
        background: tc.soft,
        border: `1px solid ${tc.base}33`,
        borderLeft: `3px solid ${tc.base}`,
        borderRadius: R.md,
        padding: `${SP[3]}px ${SP[4]}px`,
        ...style,
      }}
    >
      <ToneIcon tone={tone} color={tc.base} style={{ marginTop: 1 }} />
      <div style={{ flex: 1, minWidth: 0 }}>
        {title && (
          <div style={{ fontSize: FS.base, fontWeight: FW.bold, color: C.ink, marginBottom: children ? 2 : 0 }}>
            {title}
          </div>
        )}
        {children && (
          <div style={{ fontSize: FS.sm, color: C.body, lineHeight: 1.5 }}>{children}</div>
        )}
      </div>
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
            width: 22,
            height: 22,
            marginTop: -1,
            marginRight: -4,
            padding: 0,
            border: "none",
            borderRadius: 999,
            cursor: "pointer",
            color: C.muted,
            background: xHover ? `${C.muted}22` : "transparent",
            transition: "background .15s",
          }}
        >
          <Icon name="x" size={14} />
        </button>
      )}
    </div>
  );
}
