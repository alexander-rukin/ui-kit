/**
 * useSwipeTabs - a horizontal swipe switches filter chips, like native tabs.
 *
 * The gesture had already been written twice in a row (a gallery app, then a recipes
 * app) with the very same thresholds, and a third app would have become the third
 * copy. So it is here, in the kit: the app hands over the list of tabs and the
 * current one, while the thresholds, the haptics and scrolling the chip into view
 * are kept by one piece of code.
 *
 * What matters and is easy to lose in a naive rewrite:
 *
 * 1. The handlers sit on the ROOT container of the screen, not on the card list:
 *    the list is exactly as tall as its content, and below the last card (and on
 *    an empty selection - anywhere at all) the gesture would have nowhere to land.
 * 2. The chip row is excluded from the gesture zone - it scrolls sideways itself.
 * 3. A slow drag (>700 ms) is a scroll, not a swipe.
 * 4. At the ends of the tab list we simply stay: there is no wrap-around, otherwise
 *    a swipe right from the first tab throws you into the archive.
 */
import { useRef } from 'react';
import type { TouchEvent as ReactTouchEvent } from 'react';

const MAX_MS = 700; // longer than this is a scroll, not a swipe
const MIN_DX = 60; // px: a short move is a tap or a finger tremor
const DX_OVER_DY = 1.5; // the horizontal must clearly outweigh the vertical

export interface SwipeTabsOptions<T> {
  /** Tabs in the same order as the chips are drawn. */
  tabs: T[];
  /** The current tab. */
  active: T;
  /** A swipe picked the neighbouring tab. */
  onChange: (next: T) => void;
  /**
   * Disable the gesture: an open sheet, search, any mode that takes the
   * horizontal movement for itself.
   */
  enabled?: boolean;
  /** Tab key for the chip registry when a tab is not a string (String by default). */
  keyOf?: (tab: T) => string;
}

export interface SwipeTabs<T> {
  /** Ref to the chip row: the gesture does not start from inside it. */
  rowRef: (el: HTMLElement | null) => void;
  /** Ref for a tab's chip: through it the chip is scrolled into view after a swipe. */
  chipRef: (tab: T) => (el: HTMLElement | null) => void;
  /** Spread onto the root container of the screen. */
  viewProps: {
    onTouchStart: (e: ReactTouchEvent<HTMLElement>) => void;
    onTouchEnd: (e: ReactTouchEvent<HTMLElement>) => void;
  };
}

export function useSwipeTabs<T>({ tabs, active, onChange, enabled = true, keyOf }: SwipeTabsOptions<T>): SwipeTabs<T> {
  const row = useRef<HTMLElement | null>(null);
  const chips = useRef<Record<string, HTMLElement | null>>({});
  const from = useRef<{ x: number; y: number; t: number } | null>(null);

  const key = (tab: T) => (keyOf ? keyOf(tab) : String(tab));

  const go = (dir: 1 | -1) => {
    const next = tabs[tabs.indexOf(active) + dir];
    if (next === undefined) return;
    onChange(next);
    try {
      (
        window as unknown as {
          Telegram?: { WebApp?: { HapticFeedback?: { selectionChanged?: () => void } } };
        }
      ).Telegram?.WebApp?.HapticFeedback?.selectionChanged?.();
    } catch {
      /* haptics are not available everywhere - the gesture does not depend on them */
    }
    chips.current[key(next)]?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
  };

  return {
    rowRef: (el) => {
      row.current = el;
    },
    chipRef: (tab) => (el) => {
      chips.current[key(tab)] = el;
    },
    viewProps: {
      onTouchStart: (e) => {
        const t = e.touches[0];
        const insideRow = row.current?.contains(e.target as Node) ?? false;
        from.current = t && !insideRow ? { x: t.clientX, y: t.clientY, t: Date.now() } : null;
      },
      onTouchEnd: (e) => {
        const start = from.current;
        from.current = null;
        const t = e.changedTouches[0];
        if (!start || !t || !enabled) return;
        if (Date.now() - start.t > MAX_MS) return;
        const dx = t.clientX - start.x;
        const dy = t.clientY - start.y;
        if (Math.abs(dx) < MIN_DX || Math.abs(dx) < Math.abs(dy) * DX_OVER_DY) return;
        go(dx < 0 ? 1 : -1);
      },
    },
  };
}
