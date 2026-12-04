/**
 * Drawer (side sheet) - a panel that slides in from an edge over a backdrop.
 *
 * Same overlay mechanics as Modal / DetailSheet - fixed position, dimmed
 * backdrop, closes on Esc (closeOnEsc), backdrop click (closeOnOverlay) and the
 * × ; while open it locks body scroll, traps Tab focus inside and restores focus
 * to the trigger on close - but the card is pinned to a `side` (left / right /
 * top / bottom) and slides in from there. Header (title + ×) + scrolling content
 * + optional sticky footer.
 *
 * role="dialog" aria-modal, aria-labelledby wired to the title. Colours from the
 * theme; radii/timings from tokens; both themes.
 */
import { useEffect, useId, useRef } from "react";
import type { CSSProperties, KeyboardEvent, ReactNode } from "react";
import { FS, FW, SP } from "@rukin/tokens";
import { useTheme } from "./theme";
import { GlassLayer } from "./glass";
import type { Theme } from "./theme";
import { keyframes, ANIM } from "./styles";
import { Icon } from "./Icon";
import { useKitT } from "./strings";

export type DrawerSide = "left" | "right" | "top" | "bottom";

export type DrawerProps = {
  open: boolean;
  onClose: () => void;
  side?: DrawerSide;
  title?: string;
  children?: ReactNode;
  /** Sticky footer content, usually Buttons. */
  footer?: ReactNode;
  closeOnOverlay?: boolean;
  closeOnEsc?: boolean;
  /** Panel size along its axis in px (width for left/right, height for top/bottom). Default 360. */
  size?: number;
  style?: CSSProperties;
};

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

export function Drawer({
  open,
  onClose,
  side = "right",
  title,
  children,
  footer,
  closeOnOverlay = true,
  closeOnEsc = true,
  size = 360,
  style,
}: DrawerProps) {
  const t = useKitT();
  const { C } = useTheme();
  const cardRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const restoreFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    restoreFocus.current = document.activeElement as HTMLElement | null;
    const card = cardRef.current;
    if (card) {
      const first = card.querySelector<HTMLElement>(FOCUSABLE);
      (first ?? card).focus();
    }
    return () => {
      restoreFocus.current?.focus?.();
    };
  }, [open]);

  if (!open) return null;

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape" && closeOnEsc) {
      e.stopPropagation();
      onClose();
      return;
    }
    if (e.key !== "Tab") return;
    const card = cardRef.current;
    if (!card) return;
    const nodes = Array.from(card.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
      (el) => el.offsetParent !== null || el === document.activeElement,
    );
    if (nodes.length === 0) {
      e.preventDefault();
      card.focus();
      return;
    }
    const first = nodes[0]!;
    const last = nodes[nodes.length - 1]!;
    const activeEl = document.activeElement;
    if (e.shiftKey && activeEl === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && activeEl === last) {
      e.preventDefault();
      first.focus();
    }
  };

  return (
    <div style={overlay(side)} onClick={closeOnOverlay ? onClose : undefined} onKeyDown={onKeyDown}>
      <style>{keyframes}</style>
      <div
        ref={cardRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        style={{ ...card(side, size), ...style }}
      >
        <GlassLayer kind="sheet" />
        <div style={header(C)}>
          {title ? (
            // An even line (24) beside the 30px close button: an odd one put the
            // title half a pixel off the button's centre.
            <h2 id={titleId} style={{ fontSize: FS.lg, lineHeight: "24px", fontWeight: FW.bold, color: C.ink, margin: 0 }}>
              {title}
            </h2>
          ) : (
            <span />
          )}
          <button type="button" aria-label={t("close")} onClick={onClose} style={closeBtn(C)}>
            <Icon name="x" size={16} />
          </button>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: `${SP[4]}px ${SP[5]}px`, fontSize: FS.base, color: C.body, lineHeight: 1.55 }}>
          {children}
        </div>
        {footer && <div style={footerRow(C)}>{footer}</div>}
      </div>
    </div>
  );
}

const overlay = (side: DrawerSide): CSSProperties => ({
  position: "fixed",
  inset: 0,
  zIndex: 1100,
  background: "rgba(0,0,0,.45)",
  display: "flex",
  // For top / bottom the overlay is a column, so the side is its MAIN axis.
  // `flex-end` used to stand in alignItems (the cross axis) and a bottom
  // drawer opened at the top.
  justifyContent: side === "right" || side === "bottom" ? "flex-end" : "flex-start",
  alignItems: "stretch",
  flexDirection: side === "top" || side === "bottom" ? "column" : "row",
  animation: ANIM.fadeIn,
});

const anim: Record<DrawerSide, string> = {
  left: ANIM.drawerLeft,
  right: ANIM.drawerRight,
  top: ANIM.drawerTop,
  bottom: ANIM.drawerBottom,
};

const card = (side: DrawerSide, size: number): CSSProperties => {
  const vertical = side === "top" || side === "bottom";
  return {
    display: "flex",
    flexDirection: "column",
    // the glass layer sits at -1 inside this stacking context
    position: "relative",
    zIndex: 0,
    boxShadow: "0 0 48px rgba(0,0,0,.32)",
    animation: anim[side],
    outline: "none",
    boxSizing: "border-box",
    width: vertical ? "100%" : Math.min(size, typeof window !== "undefined" ? window.innerWidth : size),
    maxWidth: "100%",
    height: vertical ? Math.min(size, typeof window !== "undefined" ? window.innerHeight : size) : "100%",
    maxHeight: "100%",
  };
};

const header = (C: Theme["C"]): CSSProperties => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: SP[3],
  flexShrink: 0,
  padding: `${SP[4]}px ${SP[5]}px ${SP[3]}px`,
  borderBottom: `1px solid ${C.hairline}`,
});

const closeBtn = (C: Theme["C"]): CSSProperties => ({
  flexShrink: 0,
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  width: 30,
  height: 30,
  border: "none",
  borderRadius: 999,
  cursor: "pointer",
  color: C.muted,
  // hover, not canvas: 1.08:1 on the panel, and darker than it in the dark theme.
  background: C.hover,
});

const footerRow = (C: Theme["C"]): CSSProperties => ({
  display: "flex",
  gap: SP[2],
  flexShrink: 0,
  padding: `${SP[3]}px ${SP[5]}px`,
  borderTop: `1px solid ${C.hairline}`,
});
