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
 * The unread dot is a badge on the icon's top-right corner, ringed in the
 * surface colour (squeezed into the left padding it looked off).
 * Without an icon it sits before the title on its first line, and a read
 * notification keeps the same empty slot, so a stack stays aligned.
 *
 * Colours from the theme; radii/spacing from tokens; both themes.
 */
import { useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { FS, FW, R, SP } from "@rukin/tokens";
import { useTheme } from "./theme";
import { firstLineBox } from "./styles";
import { Icon } from "./Icon";
import { useKitT } from "./strings";

/** Line height of the title: the unread dot is centred on this line. */
const TITLE_LINE = 1.35;
const DOT = 8;
/** Leading icon circle. */
const ICON = SP[7];
/** Close button box. */
const CLOSE = 22;
/** Height of the title's first line, px. */
const LINE_PX = FS.base * TITLE_LINE;
// The circle is taller than a text line. The text starts lower by this much,
// so the FIRST line of the title is centred on the circle however many lines
// follow - the rule Menu, Checkbox and Alert follow. Whole pixels on purpose.
const LEAD = Math.round((ICON - LINE_PX) / 2);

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
  const t = useKitT();
  const { C } = useTheme();
  const [xHover, setXHover] = useState(false);
  const surface = read ? C.card : C.accentSoft;

  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        gap: SP[3],
        alignItems: "flex-start",
        background: surface,
        border: `1px solid ${read ? C.hairline : `${C.accent}33`}`,
        borderRadius: R.md,
        padding: SP[4],
        boxShadow: C.shadow,
        ...style,
      }}
    >
      {icon && (
        <span
          style={{
            position: "relative",
            flexShrink: 0,
            width: ICON,
            height: ICON,
            borderRadius: R.pill,
            // A translucent neutral, not canvas: canvas is darker than the
            // notification in the dark theme (a black disc on the blue tint).
            background: C.hoverOverlay,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            color: C.accent,
          }}
        >
          {icon}
          {!read && (
            <span
              role="img"
              aria-label={t("unread")}
              style={{
                position: "absolute",
                top: -1,
                right: -1,
                width: DOT,
                height: DOT,
                borderRadius: 999,
                background: C.accent,
                boxShadow: `0 0 0 2px ${surface}`,
              }}
            />
          )}
        </span>
      )}
      {!icon && (
        <span style={{ ...firstLineBox(TITLE_LINE, FS.base), visibility: read ? "hidden" : "visible" }}>
          <span
            role="img"
            aria-label={read ? undefined : t("unread")}
            style={{ width: DOT, height: DOT, borderRadius: 999, background: C.accent }}
          />
        </span>
      )}
      <div style={{ flex: 1, minWidth: 0, paddingTop: icon ? LEAD : 0 }}>
        {/* wrap: on a card too narrow for the title's longest word plus the
            time, the time drops under the title instead of sliding under ×. */}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", columnGap: SP[2] }}>
          <span style={{ flex: 1, fontSize: FS.base, lineHeight: TITLE_LINE, fontWeight: FW.bold, color: C.ink }}>
            {title}
          </span>
          {/* On the unread tint muted is 4.4:1 at this size; body clears 4.5. */}
          {time && <span style={{ fontSize: FS.xs, color: read ? C.muted : C.body, flexShrink: 0 }}>{time}</span>}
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
          aria-label={t("close")}
          onClick={onClose}
          onPointerEnter={() => setXHover(true)}
          onPointerLeave={() => setXHover(false)}
          style={{
            flexShrink: 0,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: CLOSE,
            height: CLOSE,
            // Centred on the title's first line, on a whole pixel. The glyph
            // (8px in the 22px box) ends flush with the card's padding edge,
            // the same distance from the right edge as the icon from the left.
            marginTop: (icon ? LEAD : 0) + Math.round((LINE_PX - CLOSE) / 2),
            marginRight: -(CLOSE - 8) / 2,
            padding: 0,
            border: "none",
            borderRadius: 999,
            cursor: "pointer",
            color: C.muted,
            background: xHover ? C.hoverOverlay : "transparent",
            transition: "background .15s",
          } as CSSProperties}
        >
          {/* The kit glyph, 16 in a 22 box (both even: an 11px svg in it sat on
              a half pixel and was snapped half a pixel off the hover circle).
              Stroke 2 at this size is the 1.35px line of an 18px leading icon. */}
          <Icon name="x" size={16} strokeWidth={2} />
        </button>
      )}
    </div>
  );
}
