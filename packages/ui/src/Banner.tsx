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
import { isValidElement, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { FS, FW, R, SP } from "@rukin/tokens";
import { useTheme } from "./theme";
import { toneColors, ToneIcon } from "./feedback";
import { firstLineIcon } from "./styles";
import type { FeedbackTone } from "./feedback";
import { Button } from "./Button";
import { Icon } from "./Icon";
import { useKitT } from "./strings";

// The banner's message line: the icon, the action and the close cross align to it.
// One object for all of them - "the same line" must be literally the same font size
// and line height, not a match by convention (1lh is computed from the line
// of the element it is set on).
// The line is a whole number of pixels (22): with 1.45 it was 21.75 and every
// box centred on it - the tone icon, the action, the close button - landed on
// a fraction of a pixel, which the browser snaps unevenly.
const TEXT_LINE = { fontSize: FS.base, lineHeight: 22 / FS.base } as const;
/** Vertical padding of the strip; the action box borrows it. */
const PAD_Y = SP[3];
/** Side padding of the strip. */
const PAD_X = SP[5];
/** Side of the close button. */
const CLOSE = 26;
/**
 * Air to the right of the last control, the same as above and below it: with
 * the full side padding a button sat 21px from the right edge and 6 from the
 * top. A text link has no box of its own and keeps the side padding.
 */
const BUTTON_INSET = 6;
const CLOSE_INSET = PAD_Y + (TEXT_LINE.fontSize * TEXT_LINE.lineHeight - CLOSE) / 2;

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
        // The icon and the buttons align to the FIRST line of the message: in a two-line
        // banner, centring on the block pulls them into the middle of the paragraph.
        alignItems: "flex-start",
        gap: SP[3],
        width: "100%",
        boxSizing: "border-box",
        background: tc.soft,
        // A full thin tone-tinted outline - no box-shadow and no one-sided
        // bottom border (which read like a stray drop-shadow).
        border: `1px solid ${tc.base}33`,
        borderRadius: square ? 0 : R.md,
        padding: `${PAD_Y}px ${PAD_X}px`,
        ...style,
      }}
    >
      <ToneIcon tone={tone} color={tc.icon} style={firstLineIcon(20, TEXT_LINE)} />
      <div style={{ flex: 1, minWidth: 0, ...TEXT_LINE, fontWeight: FW.medium, color: C.ink }}>
        {children}
      </div>
      {/* The action is centred on the first line and may use the banner's
          vertical padding: the box is one line plus both paddings tall and a
          negative margin takes the paddings back, so a button up to that
          height does not stretch the strip (it used to: 60px against 46
          without an action). A taller one grows the strip instead of
          sticking out of it. */}
      {action && (
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            flexShrink: 0,
            fontSize: TEXT_LINE.fontSize,
            minHeight: `calc(${TEXT_LINE.lineHeight}em + ${2 * PAD_Y}px)`,
            margin: `${-PAD_Y}px ${!onClose && isValidElement(action) && action.type === Button ? BUTTON_INSET - PAD_X : 0}px ${-PAD_Y}px 0`,
          }}
        >
          {action}
        </div>
      )}
      {onClose && (
        <button
          type="button"
          aria-label={t("close")}
          onClick={onClose}
          onPointerEnter={() => setXHover(true)}
          onPointerLeave={() => setXHover(false)}
          style={{
            ...firstLineIcon(CLOSE, TEXT_LINE),
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: CLOSE,
            height: CLOSE,
            // Taller than the line it is centred on: the excess is taken back,
            // or a closable banner is 4px taller than its neighbours.
            marginBottom: TEXT_LINE.fontSize * TEXT_LINE.lineHeight - CLOSE,
            marginRight: CLOSE_INSET - PAD_X,
            padding: 0,
            border: "none",
            borderRadius: 999,
            cursor: "pointer",
            color: C.muted,
            // The translucent hover: the banner is a tinted surface, and the
            // solid `hover` is tuned for a card.
            background: xHover ? C.hoverOverlay : "transparent",
            transition: "background .15s",
          }}
        >
          {/* 16 in a 26 box: both even. 15 put the glyph on a half pixel and
              the browser snapped it half a pixel off the hover circle. */}
          <Icon name="x" size={16} strokeWidth={2} />
        </button>
      )}
    </div>
  );
}
