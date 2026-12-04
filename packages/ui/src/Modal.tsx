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
import { GlassLayer } from "./glass";
import { keyframes, ANIM } from "./styles";
import { Button } from "./Button";
import { Icon } from "./Icon";
import { useKitT } from "./strings";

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
  const t = useKitT();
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
      <div style={frame(width)}>
        <GlassLayer kind="sheet" />
        <div
          ref={cardRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={title ? titleId : undefined}
          tabIndex={-1}
          onClick={(e) => e.stopPropagation()}
          style={card}
        >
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
          <div style={{ padding: `${SP[4]}px ${SP[5]}px`, fontSize: FS.base, color: C.body, lineHeight: 1.55 }}>
            {children}
          </div>
          {footer && <div style={footerRow(C)}>{footer}</div>}
        </div>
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
  confirmLabel: confirmLabelProp,
  cancelLabel: cancelLabelProp,
  danger = false,
}: ConfirmDialogProps) {
  const t = useKitT();
  const confirmLabel = confirmLabelProp ?? t("confirm");
  const cancelLabel = cancelLabelProp ?? t("cancel");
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

// The frame carries the glass, the card inside it scrolls: an absolute layer in
// the scrolling box would leave with the content.
const frame = (width: number): CSSProperties => ({
  position: "relative",
  zIndex: 0,
  width: "100%",
  maxWidth: width,
  borderRadius: R.lg,
  boxShadow: "0 24px 64px rgba(0,0,0,.32)",
  animation: ANIM.popIn,
});

const card: CSSProperties = {
  maxHeight: "calc(100vh - 40px)",
  overflowY: "auto",
  borderRadius: R.lg,
  outline: "none",
};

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
  // hover, not canvas: 1.08:1 on the dialog, and darker than it in the dark theme.
  background: C.hover,
});

const footerRow = (C: Record<string, string>): CSSProperties => ({
  display: "flex",
  gap: SP[2],
  padding: `${SP[3]}px ${SP[5]}px ${SP[5]}px`,
});
