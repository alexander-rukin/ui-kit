/**
 * DetailSheet - a bottom-sheet with an internally scrolling body, swipe-down to
 * close, and a sticky footer for actions.
 *
 * The visual shell (card surface, top corners radius lg, backdrop, slide-up
 * timing, grabber) matches Sheet. The interaction mechanics are:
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
import { useEffect } from "react";
import type { CSSProperties, PointerEvent, ReactNode, TouchEvent } from "react";
import { R, SP } from "@rukin/tokens";
import { useTheme } from "./theme";
import type { Theme } from "./theme";
import { keyframes, ANIM } from "./styles";
import { usePullToClose } from "./usePullToClose";

export type DetailSheetProps = {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  /** Sticky footer content (usually Buttons). Omit for a footerless sheet. */
  actions?: ReactNode;
  /** Defaults to 88%. */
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
  actions,
  maxHeight = "88%",
  grabberOverlay = false,
  onEdgeBack,
}: DetailSheetProps) {
  const { C } = useTheme();
  // The gesture lives in a kit hook (usePullToClose): pull-to-close and the edge
  // "back" swipe are now the same code in DetailSheet and in Sheet, not two copies.
  const { ref: sheetRef, handlers } = usePullToClose({ onClose, onEdgeBack });

  // While the sheet is open, freeze document scrolling underneath it (the sheet is
  // position:fixed, anchored to the viewport rather than the page; the background
  // must not move with the finger).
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

  return (
    <>
      <div onClick={onClose} style={overlay} />
      <div
        ref={sheetRef}
        style={sheet(C, maxHeight)}
        {...handlers}
      >
        <style>{keyframes}</style>
        <div style={grabberOverlay ? grabberWrapOverlay : grabberWrap}>
          <div style={grabberOverlay ? grabberOnMedia : grabber(C)} />
        </div>
        <div style={{ padding: `0 ${SP[5]}px ${SP[5]}px` }}>{children}</div>
        {actions && <div style={stickyFooter(C)}>{actions}</div>}
      </div>
    </>
  );
}

const overlay: CSSProperties = {
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,.4)",
  // above any sticky header in the showcase (those sit at zIndex ~20)
  zIndex: 1000,
  animation: ANIM.fadeIn,
};

const sheet = (C: Theme["C"], maxHeight: string): CSSProperties => ({
  position: "fixed",
  left: 0,
  right: 0,
  bottom: 0,
  zIndex: 1001,
  background: C.card,
  borderRadius: `${R.lg}px ${R.lg}px 0 0`,
  maxHeight,
  overflowY: "auto",
  WebkitOverflowScrolling: "touch",
  // no rubber-banding of the background once the sheet is scrolled to its end
  overscrollBehavior: "contain",
  animation: ANIM.sheetUp,
  boxShadow: "0 -8px 32px rgba(0,0,0,.24)",
});

// The grabber scrolls with the content instead of sticking to the top of the
// sheet. A sticky pill is a false affordance: the sheet can only be pulled down
// when it is scrolled to the very top (the atTop guard below), so on a scrolled
// sheet the pill promises a gesture that is not there. The same conclusion was
// reached earlier for the overlay variant; here it applies to every sheet.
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

// Overlay variant: a wrapper that stays in flow but has zero height - the content
// starts at the very edge of the sheet, and the grabber is painted over it and
// scrolls away with it.
const grabberWrapOverlay: CSSProperties = {
  height: 0,
  overflow: "visible",
  display: "flex",
  justifyContent: "center",
  position: "relative",
  zIndex: 2,
};

// Readable over any frame: a light pill with a soft shadow, not a thin themed line.
const grabberOnMedia: CSSProperties = {
  width: 36,
  height: 4.5,
  marginTop: 10,
  borderRadius: R.pill,
  background: "rgba(255,255,255,.9)",
  // the shadow keeps the pill readable over a light frame and over a placeholder
  boxShadow: "0 1px 5px rgba(0,0,0,.5)",
};

const stickyFooter = (C: Theme["C"]): CSSProperties => ({
  display: "flex",
  gap: SP[2],
  position: "sticky",
  bottom: 0,
  zIndex: 2,
  background: C.card,
  // bottom padding keeps the buttons clear of the iPhone home indicator (otherwise
  // they sit at the very edge of the screen and are partly covered by it)
  padding: `${SP[3]}px ${SP[5]}px calc(env(safe-area-inset-bottom) + ${SP[3]}px)`,
  borderTop: `1px solid ${C.hairline}`,
});
