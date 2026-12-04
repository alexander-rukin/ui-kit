/**
 * Alert / Infobox - a static in-flow notice (not an overlay).
 *
 * Four tones (info / success / warning / error) resolve their colours from the
 * theme via toneColors: a soft tinted surface with a thin tinted border, a
 * tone icon, a readable title and body. No thick left accent bar: on a rounded
 * box it read as a heavy curved stripe. `onClose` adds a dismiss × in the
 * corner. The icon is a placeholder disc until the W4 icon family lands.
 *
 * role="status" (info/success) / role="alert" (warning/error) so assistive tech
 * announces it appropriately. Colours from the theme; radii/spacing from tokens.
 */
import { useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { FS, FW, R, SP } from "@rukin/tokens";
import { useTheme } from "./theme";
import { toneColors, ToneIcon } from "./feedback";
import { firstLineBox } from "./styles";
import type { FeedbackTone } from "./feedback";
import { Icon } from "./Icon";
import { useKitT } from "./strings";

// The alert's title line: the icon aligns to it, so the font size and line height
// are set by one object and applied to both elements. "normal" is exactly what
// the title had before: the look does not change, only the line from which
// the icon offset is computed.
// A number, not "normal": with "normal" the icon's own line came out 18px
// against the title's 19px and the icon sat a pixel above the line's centre.
const TITLE_LINE = { fontSize: FS.base, lineHeight: 1.35 } as const;
/** Close button box; its glyph box has the same parity (see Icon size below). */
const CLOSE = 22;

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
  const t = useKitT();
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
        borderRadius: R.md,
        padding: `${SP[3]}px ${SP[4]}px`,
        ...style,
      }}
    >
      <span style={firstLineBox(TITLE_LINE.lineHeight, TITLE_LINE.fontSize)}>
        <ToneIcon tone={tone} color={tc.icon} />
      </span>
      <div style={{ flex: 1, minWidth: 0 }}>
        {title && (
          <div style={{ ...TITLE_LINE, fontWeight: FW.bold, color: C.ink, marginBottom: children ? 2 : 0 }}>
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
            // Centred on the first text line, on a whole pixel: a fractional
            // offset blurs the glyph and shifts it against its hover circle.
            marginTop: Math.round((TITLE_LINE.fontSize * TITLE_LINE.lineHeight - CLOSE) / 2),
            marginRight: -4,
            padding: 0,
            border: "none",
            borderRadius: 999,
            cursor: "pointer",
            color: C.muted,
            // The translucent hover: the alert is a tinted surface, and the
            // solid `hover` is tuned for a card.
            background: xHover ? C.hoverOverlay : "transparent",
            transition: "background .15s",
          }}
        >
          {/* 16 in a 22 box: both even, so the glyph lands on whole pixels. */}
          <Icon name="x" size={16} strokeWidth={2} />
        </button>
      )}
    </div>
  );
}
