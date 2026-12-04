/**
 * DetailSheet - a bottom-sheet with an internally scrolling body, swipe-down to
 * close, and a sticky footer for actions.
 *
 * The visual shell (card surface, top corners radius lg, backdrop, slide-up
 * timing, grabber) matches the canon Sheet. The interaction mechanics are ported
 * verbatim from a proven gallery page:
 *   - the sheet element itself is the scroll container (overflow-y: auto);
 *   - a drag only pulls the sheet when it is scrolled to the very top (atTop
 *     guard) and the gesture goes down, otherwise it is a normal content scroll;
 *   - during the drag we mutate transform imperatively with transition off (no
 *     re-render per touchmove), release restores the transition;
 *   - past a 90px threshold the release closes the sheet.
 * The footer (actions prop) is sticky at the bottom of that scroll container.
 *
 * Colours from the theme, radius/timings from tokens.
 */
import { useEffect, useId } from "react";
import type { CSSProperties, PointerEvent, ReactNode, TouchEvent } from "react";
import { FS, FW, R, SP } from "@rukin/tokens";
import { useTheme } from "./theme";
import { glassSurface } from "./glass";
import type { Theme } from "./theme";
import { keyframes, ANIM } from "./styles";
import { usePullToClose } from "./usePullToClose";
import { useKitT } from "./strings";

export type DetailSheetProps = {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  /** Sheet heading at the top of the body (FS.xl heavy), the same in every app
   *  instead of a hand-made h2 per sheet. */
  title?: ReactNode;
  /** Sticky footer content (usually Buttons). Omit for a footerless sheet. */
  actions?: ReactNode;
  /** Canon default 88%. */
  maxHeight?: string;
  /**
   * Lay the grabber over the content instead of reserving a strip above it.
   * For sheets that open with a full-bleed hero image: the plain strip reads as a
   * stray band between the sheet edge and the photo. Overlaid, the grabber scrolls
   * away with the hero - which is honest, since pull-to-close only works at the
   * very top anyway.
   */
  grabberOverlay?: boolean;
  /**
   * Swipe from the left screen edge = go back one step, the iOS system gesture.
   * Only wired when a handler is given: a sheet with nothing to go back to must
   * not pretend the gesture exists. Ignored when the swipe starts inside a
   * horizontally scrollable strip (a "similar items" rail would fight it).
   */
  onEdgeBack?: () => void;
};


export function DetailSheet({
  open,
  onClose,
  children,
  title,
  actions,
  maxHeight = "88%",
  grabberOverlay = false,
  onEdgeBack,
}: DetailSheetProps) {
  const t = useKitT();
  const theme = useTheme();
  const { C } = theme;
  const titleId = useId();
  // The gesture has moved into a kit hook (usePullToClose): pull-to-close and the edge
  // "back" are now the same in DetailSheet and in Sheet, not two copies.
  const { ref: sheetRef, handlers } = usePullToClose({ onClose, onEdgeBack });

  // While the sheet is open, freeze document scroll under it (the sheet is position:fixed
  // = tied to the screen, not the page; the background must not follow the finger).
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const body = document.body;
    const prevHtml = html.style.overflow;
    const prevBody = body.style.overflow;
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    return () => {
      html.style.overflow = prevHtml;
      body.style.overflow = prevBody;
    };
  }, [open]);

  if (!open) return null;
  const hasTitle = title != null && title !== false;
  // An empty or blank string still renders the heading (as before) but names
  // nothing.
  const named = hasTitle && (typeof title !== "string" || title.trim() !== "");

  return (
    <>
      <div onClick={onClose} style={overlay} />
      <div
        ref={sheetRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={named ? titleId : undefined}
        aria-label={named ? undefined : t("details")}
        style={sheet(theme, maxHeight)}
        {...handlers}
      >
        <style>{keyframes}</style>
        <div style={grabberOverlay ? grabberWrapOverlay : grabberWrap}>
          <div style={grabberOverlay ? grabberOnMedia : grabber(C)} />
        </div>
        <div style={{ padding: `0 ${SP[5]}px ${SP[5]}px` }}>
          {hasTitle && (
            <h2 id={titleId} style={{ fontSize: FS.xl, fontWeight: FW.heavy, color: C.ink, letterSpacing: "-0.01em", lineHeight: 1.2, margin: `${SP[2]}px 0 ${SP[4]}px` }}>{title}</h2>
          )}
          {children}
        </div>
        {actions && <div style={stickyFooter(theme)}>{actions}</div>}
      </div>
    </>
  );
}

/** Widest a sheet gets; on a phone it is the full width as before. */
const SHEET_MAX = 640;

const overlay: CSSProperties = {
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,.4)",
  // above any sticky header of the showcase (those hold zIndex ~20)
  zIndex: 1000,
  animation: ANIM.fadeIn,
};

const sheet = (theme: Theme, maxHeight: string): CSSProperties => ({
  position: "fixed",
  left: 0,
  right: 0,
  bottom: 0,
  // On a wide window the sheet is a column in the middle, not a 1280px strip
  // with 180-character lines.
  maxWidth: SHEET_MAX,
  margin: "0 auto",
  zIndex: 1001,
  ...glassSurface(theme, "sheet"),
  borderRadius: `${R.lg}px ${R.lg}px 0 0`,
  maxHeight,
  overflowY: "auto",
  WebkitOverflowScrolling: "touch",
  // do not rubber-band the background when the sheet is scrolled to its edge
  overscrollBehavior: "contain",
  animation: ANIM.sheetUp,
  boxShadow: `${theme.GLASS.rim}, 0 -8px 32px rgba(0,0,0,.24)`,
});

// The grabber moves with the content and does NOT stick to the sheet top. A sticky pill is
// a false hint: the sheet can be pulled down only when it is scrolled to the very
// top (the atTop guard below), so on a scrolled sheet it promises a gesture
// that is not there. The same was concluded earlier for the overlay variant - here it
// is extended to every sheet of the kit (the owner, 29.07).
const grabberWrap: CSSProperties = {
  padding: "10px 0 2px",
  display: "flex",
  justifyContent: "center",
};

const grabber = (C: Theme["C"]): CSSProperties => ({
  width: 36,
  height: 4.5,
  borderRadius: R.pill,
  background: C.faintLine,
});

// Overlay variant: an in-flow wrapper of zero height - the content starts at the very
// edge of the sheet, and the grabber is drawn over it and scrolls away with it.
const grabberWrapOverlay: CSSProperties = {
  height: 0,
  overflow: "visible",
  display: "flex",
  justifyContent: "center",
  position: "relative",
  zIndex: 2,
};

// Reads on any media frame: a light pill with a soft shadow, not the thin theme line.
const grabberOnMedia: CSSProperties = {
  width: 36,
  height: 4.5,
  marginTop: 10,
  borderRadius: R.pill,
  background: "rgba(255,255,255,.9)",
  // the shadow keeps the pill readable on both a light frame and the placeholder slab
  boxShadow: "0 1px 5px rgba(0,0,0,.5)",
};

const stickyFooter = ({ C, GLASS }: Theme): CSSProperties => ({
  display: "flex",
  gap: SP[2],
  position: "sticky",
  bottom: 0,
  zIndex: 2,
  background: GLASS.sheetFill,
  backdropFilter: GLASS.filter,
  WebkitBackdropFilter: GLASS.filter,
  // the bottom padding keeps the buttons clear of the iPhone home indicator (otherwise they
  // "slide" to the very edge of the screen and are partly covered by the indicator)
  padding: `${SP[3]}px ${SP[5]}px calc(env(safe-area-inset-bottom) + ${SP[3]}px)`,
  borderTop: `1px solid ${C.hairline}`,
});
