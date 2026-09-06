/**
 * AppHeader - one header for every app: sticky at the top, title with an optional
 * subtitle on the left, actions on the right, an optional second row (filter chips,
 * search).
 *
 * WHY: before this, each app hand-rolled its own header - nine nearly identical
 * copies that had drifted apart. In some the spacing was set with a margin (and
 * cards showed through the transparent gap under the sticky header), in others the
 * header did not stick at all, and the theme icon was duplicated seven times. Every
 * fix had to be repeated file by file, and some copies always stayed stale.
 *
 * The invariant this component exists for: a sticky block has NO outer margins. The
 * margin of a sticky element is outside its box - the background ends early and the
 * content shows through the gap. All spacing is padding on the inside. Do not add a
 * margin through `style`.
 */
import type { CSSProperties, ReactNode } from "react";
import { FS, FW, SP } from "@rukin/tokens";
import { useTheme } from "./theme";

export type AppHeaderProps = {
  title: ReactNode;
  /** Line under the title: section description, a counter, last-updated time. */
  subtitle?: ReactNode;
  /** Small line ABOVE the title (a date, for example). */
  overline?: ReactNode;
  /** Left of the title: a status dot, a back button, an avatar. */
  leading?: ReactNode;
  /** Buttons on the right. Canonical order: own actions, theme, back. */
  actions?: ReactNode;
  /** Second row under the title: filter chips, search. Sticks together with the header. */
  below?: ReactNode;
  /**
   * Bleed the background past the parent's side padding (when the header sits
   * inside a padded container). The value in pixels equals the parent's padding.
   */
  bleed?: number;
  style?: CSSProperties;
};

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
  // Inner side padding = the parent's side padding: the negative margin pushed the
  // box out to the screen edges, and the padding brings the CONTENT back onto the
  // same vertical line as the rest of the page. They must not be added together
  // (SP[4] + bleed) - that produced double padding on both sides.
  const side = bleed ?? SP[4];

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        // Below the kit's sheets (Sheet: overlay 9, sheet 10) and app sheets
        // (20/21): a sticky header must not stay lit on top of the dimmed backdrop
        // while a sheet is open. Above ordinary content is enough.
        zIndex: 5,
        background: C.appBg,
        borderBottom: `1px solid ${C.hairline}`,
        // a negative side margin is the only margin allowed here: it widens the
        // box instead of leaving a transparent strip underneath it.
        marginLeft: bleed ? -bleed : undefined,
        marginRight: bleed ? -bleed : undefined,
        padding: `calc(env(safe-area-inset-top) + ${SP[4]}px) ${side}px ${SP[3]}px`,
        ...style,
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: SP[3] }}>
        {leading}
        <div style={{ minWidth: 0, flex: 1 }}>
          {overline && (
            <div
              style={{
                fontSize: FS.xs,
                fontWeight: FW.bold,
                letterSpacing: ".08em",
                textTransform: "uppercase",
                color: C.muted,
                marginBottom: 3,
              }}
            >
              {overline}
            </div>
          )}
          <div style={{ fontSize: FS.xl, fontWeight: FW.heavy, letterSpacing: "-0.02em" }}>{title}</div>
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
        {actions && <div style={{ display: "flex", gap: SP[2], flex: "0 0 auto" }}>{actions}</div>}
      </div>
      {below && <div style={{ marginTop: SP[3] }}>{below}</div>}
    </header>
  );
}
