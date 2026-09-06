/**
 * Modal (Dialog) - a centred overlay dialog, and ConfirmDialog, a thin wrapper
 * for a yes/no confirmation.
 *
 * Modal: a backdrop + a centred card with an optional title, a close ×, body
 * (children) and an optional sticky footer (usually Buttons). It closes on Esc
 * (closeOnEsc), on a backdrop click (closeOnOverlay) and via the ×. While open
 * it locks body scroll and traps Tab focus inside the dialog; on open it moves
 * focus into the dialog and restores it to the previously focused element on
 * close. role="dialog" aria-modal, aria-labelledby wired to the title.
 *
 * ConfirmDialog: title + message + Cancel/Confirm. `danger` turns the
 * confirm button red (from the PRIO.high token). `onConfirm` runs then closes.
 *
 * Colours from the theme; radii/spacing from tokens; both themes.
 */
import { useEffect, useId, useRef } from "react";
import type { CSSProperties, KeyboardEvent, ReactNode } from "react";
import { FS, FW, R, SP } from "@rukin/tokens";
import { useTheme } from "./theme";
import { keyframes, ANIM } from "./styles";
import { Button } from "./Button";
import { Icon } from "./Icon";

export type ModalProps = {
  open: boolean;
  onClose: () => void;
  title?: string;
  children?: ReactNode;
  /** Sticky footer content, usually Buttons. */
  footer?: ReactNode;
  /** Close when the backdrop is clicked. Default true. */
  closeOnOverlay?: boolean;
  /** Close on Escape. Default true. */
  closeOnEsc?: boolean;
  /** Card max width in px. Default 440. */
  width?: number;
};

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

export function Modal({
  open,
  onClose,
  title,
  children,
  footer,
  closeOnOverlay = true,
  closeOnEsc = true,
  width = 440,
}: ModalProps) {
  const { C } = useTheme();
  const cardRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const restoreFocus = useRef<HTMLElement | null>(null);

  // Lock body scroll while open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  // Move focus in on open; restore it on close.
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

  // Trap Tab within the dialog; Esc closes.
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
    <div
      style={overlay}
      onClick={closeOnOverlay ? onClose : undefined}
      onKeyDown={onKeyDown}
    >
      <style>{keyframes}</style>
      <div
        ref={cardRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        style={card(C, width)}
      >
        <div style={header(C)}>
          {title ? (
            <h2 id={titleId} style={{ fontSize: FS.lg, fontWeight: FW.heavy, color: C.ink, margin: 0 }}>
              {title}
            </h2>
          ) : (
            <span />
          )}
          <button type="button" aria-label="Close" onClick={onClose} style={closeBtn(C)}>
            <Icon name="x" size={16} />
          </button>
        </div>
        <div style={{ padding: `${SP[4]}px ${SP[5]}px`, fontSize: FS.base, color: C.body, lineHeight: 1.55 }}>
          {children}
        </div>
        {footer && <div style={footerRow(C)}>{footer}</div>}
      </div>
    </div>
  );
}

export type ConfirmDialogProps = {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message?: ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  /** Red confirm button for destructive actions. */
  danger?: boolean;
};

export function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title,
  message,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  danger = false,
}: ConfirmDialogProps) {
  const { PRIO } = useTheme();
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      width={400}
      footer={
        <>
          <Button variant="secondary" fullWidth onClick={onClose}>
            {cancelLabel}
          </Button>
          <Button
            variant="primary"
            fullWidth
            onClick={() => {
              onConfirm();
              onClose();
            }}
            style={danger ? { background: PRIO.high.dot } : undefined}
          >
            {confirmLabel}
          </Button>
        </>
      }
    >
      {message}
    </Modal>
  );
}

const overlay: CSSProperties = {
  position: "fixed",
  inset: 0,
  zIndex: 1100,
  background: "rgba(0,0,0,.45)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: SP[5],
  animation: ANIM.fadeIn,
};

const card = (C: Record<string, string>, width: number): CSSProperties => ({
  width: "100%",
  maxWidth: width,
  maxHeight: "calc(100vh - 40px)",
  overflowY: "auto",
  background: C.card,
  borderRadius: R.lg,
  boxShadow: "0 24px 64px rgba(0,0,0,.32)",
  animation: ANIM.popIn,
  outline: "none",
});

const header = (C: Record<string, string>): CSSProperties => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: SP[3],
  padding: `${SP[4]}px ${SP[5]}px 0`,
});

const closeBtn = (C: Record<string, string>): CSSProperties => ({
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
  background: C.canvas,
});

const footerRow = (C: Record<string, string>): CSSProperties => ({
  display: "flex",
  gap: SP[2],
  padding: `${SP[3]}px ${SP[5]}px ${SP[5]}px`,
});
