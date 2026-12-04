/**
 * useSafeArea - hover intent for submenus, navigation bars and hover cards.
 *
 * The problem: a submenu is open, the user moves diagonally toward it, and the
 * pointer brushes a neighbour item on the way. A naive menu switches to that
 * neighbour and the submenu is gone. The two famous fixes both hurt: a close
 * delay makes every menu feel slow, and the classic "safe triangle" (pointer +
 * the two nearest corners) leaves the item under a resting pointer dead and
 * misses paths to the far side of a tall card.
 *
 * What this hook does instead (Ariakit's recipe, 03.12.2026):
 * 1. The safe area is the convex hull of the pointer and ALL FOUR corners of the
 *    target panel - five points, so every straight path into the panel is safe,
 *    wherever the panel opens.
 * 2. The shape is rebuilt on every pointer move from the previous position, so
 *    the moment the pointer turns away from the panel it is out.
 * 3. When the pointer stops inside the area, the deferred action runs after
 *    `dwell` ms (default 50 - below what most people can notice), so the item
 *    under a resting pointer wakes up.
 *
 * Usage: while a panel is open, route hover actions that would replace it
 * through `request(fn, event)`. Outside the safe area `fn` runs at once; inside
 * it waits for the pointer to stop or leave the area. `cancel()` drops it.
 */
import { useCallback, useEffect, useMemo, useRef } from "react";
import type { RefObject } from "react";

export type Pt = { x: number; y: number };

const cross = (o: Pt, a: Pt, b: Pt) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);

/** Convex hull (Andrew's monotone chain), counter-clockwise, no collinear points. */
export function convexHull(points: Pt[]): Pt[] {
  const pts = [...points].sort((a, b) => a.x - b.x || a.y - b.y);
  if (pts.length < 3) return pts;
  const lower: Pt[] = [];
  for (const p of pts) {
    while (lower.length >= 2 && cross(lower[lower.length - 2]!, lower[lower.length - 1]!, p) <= 0) lower.pop();
    lower.push(p);
  }
  const upper: Pt[] = [];
  for (let i = pts.length - 1; i >= 0; i--) {
    const p = pts[i]!;
    while (upper.length >= 2 && cross(upper[upper.length - 2]!, upper[upper.length - 1]!, p) <= 0) upper.pop();
    upper.push(p);
  }
  return lower.slice(0, -1).concat(upper.slice(0, -1));
}

/** Point inside or on the edge of a counter-clockwise convex polygon. */
export function inConvex(poly: Pt[], p: Pt): boolean {
  if (poly.length < 3) return false;
  for (let i = 0; i < poly.length; i++) {
    if (cross(poly[i]!, poly[(i + 1) % poly.length]!, p) < 0) return false;
  }
  return true;
}

/** The five-point safe area: pointer + the four corners of the panel. */
export function safePolygon(from: Pt, r: { left: number; top: number; right: number; bottom: number }): Pt[] {
  return convexHull([
    from,
    { x: r.left, y: r.top },
    { x: r.right, y: r.top },
    { x: r.right, y: r.bottom },
    { x: r.left, y: r.bottom },
  ]);
}

export type SafeArea = {
  /** Run `fn` now, or after the pointer stops / leaves the safe area. */
  request: (fn: () => void, e?: { clientX: number; clientY: number }) => void;
  /** Drop the deferred action (e.g. the pointer reached the panel). */
  cancel: () => void;
  /** Record a pointer position the document listener may not have seen yet
   *  (the entry point when a hover card opens). */
  track: (e: { clientX: number; clientY: number }) => void;
};

export function useSafeArea(
  target: RefObject<HTMLElement | null>,
  enabled: boolean,
  { dwell = 50 }: { dwell?: number } = {},
): SafeArea {
  const last = useRef<Pt | null>(null);
  const inside = useRef(false);
  const pending = useRef<(() => void) | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clear = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };
  const run = useCallback(() => {
    clear();
    const fn = pending.current;
    pending.current = null;
    fn?.();
  }, []);
  const cancel = useCallback(() => {
    clear();
    pending.current = null;
  }, []);

  const update = useCallback(
    (p: Pt) => {
      const prev = last.current;
      // pointerenter and pointermove of one physical move carry the same point:
      // a zero-length step says nothing about direction, keep the last verdict.
      if (prev && prev.x === p.x && prev.y === p.y) return;
      last.current = p;
      const el = enabled ? target.current : null;
      if (!el || !prev) {
        inside.current = false;
        return;
      }
      const poly = safePolygon(prev, el.getBoundingClientRect());
      inside.current = inConvex(poly, p);
    },
    [enabled, target],
  );

  useEffect(() => {
    if (!enabled) {
      cancel();
      inside.current = false;
      return;
    }
    const onMove = (e: PointerEvent) => {
      update({ x: e.clientX, y: e.clientY });
      if (!pending.current) return;
      if (!inside.current) run();
      else {
        // Still heading for the panel: restart the dwell clock.
        clear();
        timer.current = setTimeout(run, dwell);
      }
    };
    document.addEventListener("pointermove", onMove);
    return () => document.removeEventListener("pointermove", onMove);
  }, [enabled, update, run, cancel, dwell]);

  useEffect(() => () => clear(), []);

  const request = useCallback(
    (fn: () => void, e?: { clientX: number; clientY: number }) => {
      if (e) update({ x: e.clientX, y: e.clientY });
      if (!enabled || !target.current || !inside.current) {
        cancel();
        fn();
        return;
      }
      pending.current = fn;
      clear();
      timer.current = setTimeout(run, dwell);
    },
    [enabled, target, update, cancel, run, dwell],
  );

  const track = useCallback((e: { clientX: number; clientY: number }) => update({ x: e.clientX, y: e.clientY }), [update]);

  return useMemo(() => ({ request, cancel, track }), [request, cancel, track]);
}
