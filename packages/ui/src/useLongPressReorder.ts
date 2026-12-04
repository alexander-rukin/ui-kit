/**
 * useLongPressReorder - a long press lifts a list item, the finger drags it to a new
 * place, releasing commits the order. The native mobile way (the owner, 17.08: "why
 * not activate the drag on a long press?"), so the gesture lives in the kit and not
 * in a single app.
 *
 * Three things that make a naive implementation fail inside a sheet:
 *
 * 1. touchmove is listened to NATIVELY and non-passively. A React handler cannot
 *    cancel scrolling (React attaches touchmove as passive), and without the cancel
 *    the finger scrolls the content instead of dragging.
 * 2. stopPropagation on the same listener suppresses the "pull the sheet down"
 *    gesture: otherwise dragging an item would close the card as well.
 * 3. The slots are measured ONCE at the moment of activation. While the finger
 *    moves, the list re-renders in the new order, and a repeated measurement would
 *    drift along with it.
 *
 * The active item settles under the finger by itself (the list is rebuilt on the
 * fly), so there is no follow-the-finger lift with absolute positioning here - less
 * code and no desync with the real layout.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import type { CSSProperties, TouchEvent as ReactTouchEvent } from 'react';

const LONG_PRESS_MS = 350;
const MOVE_TOLERANCE = 8; // px before activation: more than this is a scroll, not a hold
const CLICK_SUPPRESS_MS = 350; // after a drag, a tap on a row is not a tap for this long

export interface LongPressReorderOptions {
  /** The order of ids as currently shown. */
  ids: number[];
  /** Finger released and the order changed: the full new order + what was moved. */
  onReorder: (ids: number[], movedId: number) => void;
  delayMs?: number;
  /** Disable the gesture (for example, in a list of one item). */
  enabled?: boolean;
}

export interface LongPressReorder {
  /**
   * The list container: the slots are measured by its children. It is a CALLBACK ref,
   * not a RefObject - the list appears after the first render (it is absent while the
   * task loads), and an effect with empty dependencies would attach the listener to
   * null exactly once and never again. That is how the gesture silently did not work.
   */
  containerRef: (el: HTMLDivElement | null) => void;
  /** Preview of the order while dragging; null - show the normal order. */
  order: number[] | null;
  activeId: number | null;
  rowHandlers: (id: number) => {
    onTouchStart: (e: ReactTouchEvent<HTMLElement>) => void;
    onTouchEnd: () => void;
    onTouchCancel: () => void;
    onClickCapture: (e: { preventDefault: () => void; stopPropagation: () => void }) => void;
    style: CSSProperties;
  };
}

export function useLongPressReorder({
  ids,
  onReorder,
  delayMs = LONG_PRESS_MS,
  enabled = true,
}: LongPressReorderOptions): LongPressReorder {
  const [container, setContainer] = useState<HTMLDivElement | null>(null);
  const containerRef = useCallback((el: HTMLDivElement | null) => setContainer(el), []);
  const [order, setOrder] = useState<number[] | null>(null);
  const [activeId, setActiveId] = useState<number | null>(null);

  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const startY = useRef(0);
  const active = useRef(false);
  const activeIdRef = useRef<number | null>(null);
  const orderRef = useRef<number[]>(ids);
  const slots = useRef<number[]>([]); // slot midpoints at the moment of activation
  const draggedAt = useRef(0);
  const idsRef = useRef<number[]>(ids);
  idsRef.current = ids;

  const clearTimer = () => {
    if (timer.current) {
      clearTimeout(timer.current);
      timer.current = null;
    }
  };

  const finish = useCallback(() => {
    clearTimer();
    if (active.current) {
      const moved = activeIdRef.current;
      const next = orderRef.current;
      const same =
        next.length === idsRef.current.length && next.every((id, i) => id === idsRef.current[i]);
      draggedAt.current = Date.now();
      if (moved != null && !same) onReorder(next, moved);
    }
    active.current = false;
    activeIdRef.current = null;
    setActiveId(null);
    setOrder(null);
  }, [onReorder]);

  // A native non-passive touchmove: the only way to cancel scrolling, and the sheet's
  // close gesture is suppressed here too (stopPropagation before React's delegate).
  useEffect(() => {
    const el = container;
    if (!el) return;
    const onMove = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      if (!active.current) {
        // before activation: a noticeable move means a scroll, the hold is cancelled
        if (Math.abs(t.clientY - startY.current) > MOVE_TOLERANCE) clearTimer();
        return;
      }
      e.preventDefault();
      e.stopPropagation();
      const y = t.clientY;
      let target = 0;
      while (target < slots.current.length - 1 && y > slots.current[target]!) target += 1;
      const cur = orderRef.current;
      const from = cur.indexOf(activeIdRef.current as number);
      if (from === -1 || from === target) return;
      const next = [...cur];
      const [moved] = next.splice(from, 1);
      next.splice(target, 0, moved as number);
      orderRef.current = next;
      setOrder(next);
    };
    el.addEventListener('touchmove', onMove, { passive: false });
    return () => el.removeEventListener('touchmove', onMove);
  }, [container]);

  useEffect(() => clearTimer, []);

  const rowHandlers = useCallback(
    (id: number) => ({
      onTouchStart: (e: ReactTouchEvent<HTMLElement>) => {
        if (!enabled || e.touches.length !== 1) return;
        startY.current = e.touches[0]!.clientY;
        orderRef.current = idsRef.current;
        clearTimer();
        timer.current = setTimeout(() => {
          const el = container;
          if (!el) return;
          // slots = row midpoints in the current layout, taken once
          // Array.from, not spread: HTMLCollection is iterable only at runtime, and
          // the apps' tsconfig has no DOM.Iterable lib - spread broke tsc for everyone
          // who typechecks the kit together with their own code.
          slots.current = Array.from(el.children).map((c) => {
            const r = (c as HTMLElement).getBoundingClientRect();
            return r.top + r.height / 2;
          });
          active.current = true;
          activeIdRef.current = id;
          setActiveId(id);
          setOrder(idsRef.current);
          const haptic = (
            window as unknown as {
              Telegram?: { WebApp?: { HapticFeedback?: { impactOccurred?: (s: string) => void } } };
            }
          ).Telegram?.WebApp?.HapticFeedback;
          haptic?.impactOccurred?.('medium');
        }, delayMs);
      },
      onTouchEnd: finish,
      onTouchCancel: finish,
      // A release after a drag is not a tap: otherwise the step would also get marked
      // as done.
      onClickCapture: (e: { preventDefault: () => void; stopPropagation: () => void }) => {
        if (Date.now() - draggedAt.current < CLICK_SUPPRESS_MS) {
          e.preventDefault();
          e.stopPropagation();
        }
      },
      style: {
        touchAction: activeId === id ? ('none' as const) : undefined,
        userSelect: 'none' as const,
        WebkitUserSelect: 'none' as const,
      } as CSSProperties,
    }),
    [activeId, container, delayMs, enabled, finish],
  );

  return { containerRef, order, activeId, rowHandlers };
}
