/**
 * useFloatingClamp - keeps a floating layer inside the window. One helper for
 * every layer anchored to a control: Popover, Tooltip, Menu and its submenus,
 * the option lists of Select and Combobox, the DatePicker calendar.
 *
 * The layer stays where its own CSS puts it (below the trigger, centred on it,
 * to the right of a menu item...). After it opens the hook measures it and:
 *
 *   - flip (opt-in): a layer that opens below its anchor and runs past the
 *     bottom of the window, with room above, reports `flipped`; the component
 *     then renders it on the opposite side. The same for above / left / right.
 *     The decision is taken once per opening and again when the window is
 *     resized, never in between, so it cannot oscillate;
 *   - clamp: whatever still sticks out is pulled back in with the CSS
 *     `translate` property, MARGIN px from the edge. `translate` is separate
 *     from `transform`, so the layer's own centring transform and its opening
 *     animation keep working.
 *
 * The opposite shift is published as `--float-dx` / `--float-dy` on the layer,
 * so an arrow inside it can move back and keep pointing at the anchor. It is
 * limited to the straight part of the edge: an arrow never leaves the layer
 * through a rounded corner, even when the anchor is half outside the window.
 *
 * The anchor is the layer's offsetParent: in all of these components that is
 * the `position: relative` wrapper around the trigger.
 */
import { useLayoutEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import { R } from "@rukin/tokens";

/** Distance kept between a floating layer and the edge of the window, px. */
export const FLOAT_MARGIN = 8;
/** How far from a corner an arrow stays: the corner radius plus half an arrow. */
const ARROW_INSET = R.md + 8;

export function useFloatingClamp(
  ref: RefObject<HTMLElement | null>,
  open: boolean,
  opts: { flip?: boolean; dep?: unknown } = {},
): boolean {
  const { flip = false, dep } = opts;
  const [flipped, setFlipped] = useState(false);
  const decided = useRef(false);
  // Set by a resize while the layer is flipped: decide again once the layer
  // is back on its own side in the DOM, not before.
  const redo = useRef(false);

  useLayoutEffect(() => {
    if (!open) {
      decided.current = false;
      redo.current = false;
      setFlipped(false);
      return;
    }
    const el = ref.current;
    if (!el) return;
    if (redo.current && !flipped) {
      redo.current = false;
      decided.current = false;
    }

    const place = () => {
      el.style.translate = "";
      const r = el.getBoundingClientRect();
      const vw = document.documentElement.clientWidth;
      const vh = window.innerHeight;
      const M = FLOAT_MARGIN;

      if (flip && !decided.current) {
        decided.current = true;
        const a = (el.offsetParent as HTMLElement | null)?.getBoundingClientRect();
        if (a) {
          const cx = (r.left + r.right) / 2;
          const cy = (r.top + r.bottom) / 2;
          const turn =
            cy > a.bottom
              ? r.bottom > vh - M && a.top - (r.top - a.bottom) - r.height >= M
              : cy < a.top
                ? r.top < M && a.bottom + (a.top - r.bottom) + r.height <= vh - M
                : cx > a.right
                  ? r.right > vw - M && a.left - (r.left - a.right) - r.width >= M
                  : cx < a.left
                    ? r.left < M && a.right + (a.left - r.right) + r.width <= vw - M
                    : false;
          if (turn) {
            // Re-render on the other side; the effect runs again and clamps.
            setFlipped(true);
            return;
          }
          // Staying: this also withdraws a flip that an earlier event asked
          // for and React has not rendered yet.
          setFlipped(false);
        }
      }

      let dx = 0;
      let dy = 0;
      if (r.right > vw - M) dx = vw - M - r.right;
      if (r.left + dx < M) dx = M - r.left;
      if (r.bottom > vh - M) dy = vh - M - r.bottom;
      if (r.top + dy < M) dy = M - r.top;
      el.style.translate = dx || dy ? `${dx}px ${dy}px` : "";
      const back = (size: number, d: number) => {
        const lim = Math.max(0, size / 2 - ARROW_INSET);
        return Math.max(-lim, Math.min(lim, -d));
      };
      el.style.setProperty("--float-dx", `${back(r.width, dx)}px`);
      el.style.setProperty("--float-dy", `${back(r.height, dy)}px`);
    };

    // The window changed size: take the side decision again, starting from
    // the layer's own placement (a flipped layer first goes back to it).
    const onResize = () => {
      if (flip && flipped) {
        // `decided` stays set until the effect runs again with the layer on
        // its own side: a scroll or size event in between must not decide
        // from the flipped placement.
        redo.current = true;
        setFlipped(false);
        return;
      }
      if (flip) decided.current = false;
      place();
    };

    place();
    window.addEventListener("resize", onResize);
    // A scroll moves the anchor, a change of content resizes the layer: the
    // shift measured for the old position or size is stale in both cases.
    window.addEventListener("scroll", place, { capture: true, passive: true });
    const ro = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(place);
    ro?.observe(el);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", place, { capture: true });
      ro?.disconnect();
    };
  }, [ref, open, flip, flipped, dep]);

  return flipped;
}
