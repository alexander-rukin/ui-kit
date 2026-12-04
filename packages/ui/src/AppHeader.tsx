/**
 * AppHeader - one header for all mini apps of the host app: it sticks to the top,
 * the title with a subtitle on the left, actions on the right, an optional second
 * row (chips, search).
 *
 * WHY: before this the header was written by hand in every app - nine nearly
 * identical copies that had already drifted apart: in some the offset was set
 * with a margin (and cards slid through the transparent gap under the stuck
 * header), in some the header did not stick at all, and the theme icons were
 * duplicated seven times. Fixes had to be repeated file by file, and some places
 * always stayed old.
 *
 * The invariant this component exists for: a sticky block has NO outer margins.
 * The margin of a sticky element is not part of its box - the background ends
 * earlier, and the content shows through the gap. All distances are padding
 * inside, nothing else. Do not add a margin through style.
 */
import type { CSSProperties, ReactNode } from "react";
import { FS, FW, SP } from "@rukin/tokens";
import { useTheme } from "./theme";
import { GlassLayer } from "./glass";

export type AppHeaderProps = {
  title: ReactNode;
  /** The line under the title: section description, counter, update time. */
  subtitle?: ReactNode;
  /** A small line ABOVE the title (one app puts the date there). */
  overline?: ReactNode;
  /** To the left of the title: status dot, back button, avatar. */
  leading?: ReactNode;
  /** Buttons on the right. Canonical order: own actions, theme, back to the host app. */
  actions?: ReactNode;
  /** Second row under the title: filter chips, search. Sticks along with the header. */
  below?: ReactNode;
  /**
   * Stretch the background past the parent's side padding (when the header sits
   * inside a container with padding). The value in pixels = the parent's padding.
   */
  bleed?: number;
  style?: CSSProperties;
};

/** Line boxes of the header text, px: the side slots are placed by them. */
const TITLE_LINE = 28;
const OVERLINE_LINE = 16;
const OVERLINE_GAP = 3;

export function AppHeader({
  title,
  subtitle,
  overline,
  leading,
  actions,
  below,
  bleed,
  style,
}: AppHeaderProps) {
  const { C } = useTheme();
  // Inner side padding = the parent's side padding: the negative margin took the box
  // out to the screen edges, the padding brings the CONTENT back to the same vertical
  // as the rest of the page content. Do not add them up (SP[4] + bleed) - that gave
  // a double inset on the left and right (the owner caught it in one of the apps).
  const side = bleed ?? SP[4];

  // Text in more than one line: the side slots line up with the title line.
  const stacked = Boolean(subtitle || overline);
  // A box exactly one title line tall, placed on that line; what is inside is
  // centred and may be taller than the box - it overflows evenly up and down.
  const onTitleLine: CSSProperties = {
    display: "flex",
    alignItems: "center",
    flex: "0 0 auto",
    height: TITLE_LINE,
    marginTop: overline ? OVERLINE_LINE + OVERLINE_GAP : 0,
  };

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        // Below the kit's sheets (Sheet: overlay 9, sheet 10) and an app's own sheets
        // (20/21): a stuck header must not stay light on top of the dimming while
        // a sheet is open. Above regular content - that is enough.
        zIndex: 5,
        borderBottom: `1px solid ${C.hairline}`,
        // the negative margin on the sides is the only margin allowed here:
        // it widens the box instead of leaving a transparent strip under it.
        marginLeft: bleed ? -bleed : undefined,
        marginRight: bleed ? -bleed : undefined,
        padding: `calc(env(safe-area-inset-top) + ${SP[4]}px) ${side}px ${SP[3]}px`,
        ...style,
      }}
    >
      <GlassLayer kind="bar" />
      {/* A lone title sits on the centre line of the round buttons.
          With a subtitle or an overline the buttons stand on the
          TITLE line, the first-line rule of Menu and Checkbox: they used to
          hang from the top of the text block, level with neither the title
          nor the block. `onTitleLine` below does it without knowing the
          button size. */}
      <div
        style={{
          display: "flex",
          alignItems: subtitle || overline ? "flex-start" : "center",
          justifyContent: "space-between",
          gap: SP[3],
        }}
      >
        {/* One wrapper in both layouts: a parent that appears and disappears
            with the subtitle would remount the slot (focus and state lost).
            `contents` leaves the lone-title layout exactly as it was. */}
        {leading && <div style={stacked ? onTitleLine : { display: "contents" }}>{leading}</div>}
        <div style={{ minWidth: 0, flex: 1 }}>
          {overline && (
            <div
              style={{
                fontSize: FS.xs,
                fontWeight: FW.bold,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: C.muted,
                lineHeight: `${OVERLINE_LINE}px`,
                marginBottom: OVERLINE_GAP,
              }}
            >
              {overline}
            </div>
          )}
          {/* colour set here, not inherited: Tasks paints only the body background, and the title went black on black in the dark theme */}
          <div style={{ fontSize: FS.xl, lineHeight: `${TITLE_LINE}px`, fontWeight: FW.bold, letterSpacing: "-0.02em", color: C.ink }}>{title}</div>
          {subtitle && (
            <div
              style={{
                fontSize: FS.sm,
                color: C.muted,
                marginTop: 2,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {subtitle}
            </div>
          )}
        </div>
        {actions && (
          <div style={{ display: "flex", gap: SP[2], flex: "0 0 auto", ...(stacked ? onTitleLine : null) }}>{actions}</div>
        )}
      </div>
      {below && <div style={{ marginTop: SP[3] }}>{below}</div>}
    </header>
  );
}
