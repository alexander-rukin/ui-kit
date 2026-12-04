/**
 * usePullToClose - the bottom-sheet "pull it down to close" gesture, in one place.
 *
 * It lived only inside DetailSheet, so the sheets built on the plain Sheet (a tasks
 * app, a workout app) had no gesture at all and the owner caught it (15.08): "cards
 * do not close with a swipe down - is that so everywhere or only in one app?". Two
 * components carrying one interaction is a fork; the gesture belongs to the kit, not
 * to a component.
 *
 * Difference from the old inline version: "am I at the top?" is answered by the
 * element that actually scrolls under the finger, not by the sheet element. In
 * DetailSheet the sheet is the scroller, but in Sheet the consumer scrolls its own
 * inner div - asking the sheet would always answer "at top" and a pull in the
 * middle of a list would close the card instead of scrolling it.
 *
 * Mouse (desktop) goes through pointer events; touch has its own path, so a
 * touch device never runs both.
 */
import { useRef } from 'react';
import type { PointerEvent, RefObject, TouchEvent } from 'react';

const CLOSE_THRESHOLD = 90; // px pulled down past which release closes (gallery canon)
const EDGE_ZONE = 24; // px from the left edge that count as an edge swipe start
const BACK_THRESHOLD = 80; // px dragged right past which release goes back
const H_BIAS = 1.4; // horizontal must beat vertical by this much to be a back swipe

/** Is the touch inside something that scrolls sideways within the sheet? */
function inHorizontalScroller(target: EventTarget | null, stopAt: HTMLElement | null): boolean {
  let el = target instanceof HTMLElement ? target : null;
  while (el && el !== stopAt) {
    if (el.scrollWidth > el.clientWidth + 1) return true;
    el = el.parentElement;
  }
  return false;
}

/**
 * The nearest vertical scroller between the touch point and the sheet (the sheet
 * itself counts, it may be the scroller). "At top" means that scroller is at 0 -
 * only then may a downward drag pull the sheet instead of scrolling content.
 */
function atScrollTop(target: EventTarget | null, sheet: HTMLElement): boolean {
  let el = target instanceof HTMLElement ? target : null;
  while (el && el !== sheet) {
    if (el.scrollHeight > el.clientHeight + 1) {
      const oy = getComputedStyle(el).overflowY;
      if (oy === 'auto' || oy === 'scroll') return el.scrollTop <= 0;
    }
    el = el.parentElement;
  }
  return sheet.scrollTop <= 0;
}

export interface PullToCloseOptions {
  onClose: () => void;
  /** Left-edge swipe = go back. Wired only when given. */
  onEdgeBack?: () => void;
}

export interface PullToClose {
  ref: RefObject<HTMLDivElement>;
  handlers: {
    onTouchStart: (e: TouchEvent<HTMLDivElement>) => void;
    onTouchMove: (e: TouchEvent<HTMLDivElement>) => void;
    onTouchEnd: (e: TouchEvent<HTMLDivElement>) => void;
    onPointerDown: (e: PointerEvent<HTMLDivElement>) => void;
    onPointerMove: (e: PointerEvent<HTMLDivElement>) => void;
    onPointerUp: (e: PointerEvent<HTMLDivElement>) => void;
  };
}

export function usePullToClose({ onClose, onEdgeBack }: PullToCloseOptions): PullToClose {
  const sheetRef = useRef<HTMLDivElement>(null);
  const startY = useRef<number | null>(null);
  const startX = useRef<number | null>(null);
  const dragging = useRef(false);
  const atTop = useRef(false);
  const edgeCandidate = useRef(false);
  const edgeDragging = useRef(false);

  const onTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    const el = sheetRef.current;
    if (!el || e.touches.length !== 1) {
      startY.current = null;
      return;
    }
    startY.current = e.touches[0]!.clientY;
    startX.current = e.touches[0]!.clientX;
    atTop.current = atScrollTop(e.target, el);
    dragging.current = false;
    edgeDragging.current = false;
    edgeCandidate.current =
      Boolean(onEdgeBack) && startX.current <= EDGE_ZONE && !inHorizontalScroller(e.target, el);
    el.style.transition = 'none';
  };

  const onTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    const el = sheetRef.current;
    if (!el || startY.current === null || startX.current === null) return;
    const dy = e.touches[0]!.clientY - startY.current;
    const dx = e.touches[0]!.clientX - startX.current;
    // "back" from the left edge: the gesture must be clearly horizontal and rightward,
    // otherwise it is ordinary scrolling and must be left alone
    if (edgeCandidate.current && !dragging.current && dx > 0 && dx > Math.abs(dy) * H_BIAS) {
      edgeDragging.current = true;
      el.style.transform = `translateX(${dx}px)`;
      e.preventDefault();
      return;
    }
    if (edgeDragging.current) return;
    // pull the sheet ONLY when the content under the finger is at its top
    if (atTop.current && dy > 0) {
      dragging.current = true;
      el.style.transform = `translateY(${dy}px)`;
      e.preventDefault();
    }
  };

  const onTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    const el = sheetRef.current;
    if (!el) return;
    el.style.transition = '';
    if (edgeDragging.current && startX.current !== null) {
      const dx = e.changedTouches[0]!.clientX - startX.current;
      el.style.transform = '';
      if (dx > BACK_THRESHOLD) onEdgeBack?.();
    } else if (dragging.current && startY.current !== null) {
      const dy = e.changedTouches[0]!.clientY - startY.current;
      el.style.transform = ''; // drop inline - CSS takes over again
      if (dy > CLOSE_THRESHOLD) onClose();
    }
    startY.current = null;
    startX.current = null;
    dragging.current = false;
    edgeDragging.current = false;
    edgeCandidate.current = false;
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const el = sheetRef.current;
    if (!el) return;
    startY.current = e.clientY;
    atTop.current = atScrollTop(e.target, el);
    dragging.current = false;
    el.style.transition = 'none';
    // CAPTURE ONLY IN onPointerMove, once the pull has really started. Capture on
    // pointerdown retargeted the compatibility mouse events to the sheet itself too, so
    // click never reached the buttons inside the card: with a mouse (the desktop web app,
    // Telegram Desktop) neither the menu nor the step checkboxes worked. The touch path
    // never saw this, so on the phone everything "worked" and the regression went unnoticed.
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || startY.current === null) return;
    const el = sheetRef.current;
    if (!el) return;
    const dy = e.clientY - startY.current;
    if (atTop.current && dy > 0) {
      if (!dragging.current) {
        try {
          el.setPointerCapture(e.pointerId);
        } catch {
          /* ignore */
        }
      }
      dragging.current = true;
      el.style.transform = `translateY(${dy}px)`;
    }
  };

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const el = sheetRef.current;
    if (!el) return;
    el.style.transition = '';
    if (dragging.current && startY.current !== null) {
      const dy = e.clientY - startY.current;
      el.style.transform = '';
      try {
        el.releasePointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
      if (dy > CLOSE_THRESHOLD) onClose();
    }
    startY.current = null;
    dragging.current = false;
  };

  return {
    ref: sheetRef,
    handlers: { onTouchStart, onTouchMove, onTouchEnd, onPointerDown, onPointerMove, onPointerUp },
  };
}
