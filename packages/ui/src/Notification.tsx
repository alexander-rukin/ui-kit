/**
 * Notification - a card-sized notice for a notifications list/stack (bigger than
 * a Toast, persistent rather than transient).
 *
 * Slots: an optional leading icon/avatar (`icon`), a title, body text
 * (children), an optional `time`, optional `actions` (usually Buttons), and an
 * optional dismiss ×. `read=false` (default: unread) shows an accent dot and a
 * faint accent tint; a read notification is a plain surface. Stack several in a
 * column with a gap.
 *
 * Colours from the theme; radii/spacing from tokens; both themes.
 */
import { useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { FS, FW, R, SP } from "@rukin/tokens";
import { useTheme } from "./theme";

export type NotificationProps = {
  title: string;
  children?: ReactNode;
  /** Relative time label, e.g. "5 min ago". */
  time?: string;
  /** Leading icon or avatar node. */
  icon?: ReactNode;
  /** false (default) = unread (accent dot + tint); true = read (plain). */
  read?: boolean;
  /** Footer actions, usually Buttons. */
  actions?: ReactNode;
  onClose?: () => void;
  style?: CSSProperties;
};

export function Notification({
  title,
  children,
  time,
  icon,
  read = false,
  actions,
  onClose,
  style,
}: NotificationProps) {
  const { C } = useTheme();
  const [xHover, setXHover] = useState(false);

  return (
    <div
      style={{
        display: "flex",
        gap: SP[3],
        alignItems: "flex-start",
        background: read ? C.card : C.accentSoft,
        border: `1px solid ${read ? C.hairline : `${C.accent}33`}`,
        borderRadius: R.md,
        padding: SP[4],
        boxShadow: C.shadow,
        ...style,
      }}
    >
      {/* unread marker */}
      {!read && (
        <span
          aria-label="Unread"
          style={{ width: 8, height: 8, borderRadius: 999, background: C.accent, flexShrink: 0, marginTop: 6 }}
        />
      )}
      {icon && (
        <span
          style={{
            flexShrink: 0,
            width: 34,
            height: 34,
            borderRadius: R.pill,
            background: C.canvas,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            color: C.accent,
          }}
        >
          {icon}
        </span>
      )}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: SP[2] }}>
          <span style={{ flex: 1, fontSize: FS.base, fontWeight: FW.bold, color: C.ink }}>{title}</span>
          {time && <span style={{ fontSize: FS.xs, color: C.muted, flexShrink: 0 }}>{time}</span>}
        </div>
        {children && (
          <div style={{ fontSize: FS.sm, color: C.body, lineHeight: 1.5, marginTop: 2 }}>{children}</div>
        )}
        {actions && (
          <div style={{ display: "flex", gap: SP[2], marginTop: SP[3], flexWrap: "wrap" }}>{actions}</div>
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
            marginTop: -2,
            marginRight: -4,
            padding: 0,
            border: "none",
            borderRadius: 999,
            cursor: "pointer",
            color: C.muted,
            background: xHover ? `${C.muted}22` : "transparent",
            transition: "background .15s",
          } as CSSProperties}
        >
          <svg width="11" height="11" viewBox="0 0 10 10" fill="none" aria-hidden="true">
            <path d="M1.5 1.5 L8.5 8.5 M8.5 1.5 L1.5 8.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      )}
    </div>
  );
}
