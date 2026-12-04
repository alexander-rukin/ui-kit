/**
 * Toast (Snackbar) - a transient "action done" message that slides up from the
 * bottom and auto-dismisses, with an optional action button (e.g. Undo).
 *
 * API: wrap the app once in <ToastProvider> and call useToast().show(msg, opts)
 * from anywhere. Only one toast shows at a time (a new show replaces the current
 * one). The auto-dismiss timer is cancelled if the action is tapped.
 *
 *   const { show } = useToast();
 *   show("Task deleted.", { actionLabel: "Undo", onAction: undo });
 *
 * A low-level presentational <Toast> is also exported for controlled use.
 * Tones: default (neutral) / success (green) / error (red) from the theme -
 * success/error are distinguished purely by a matching coloured Icon
 * (check-circle green / x-circle red); no side border. It renders on a surface (card)
 * background - not a dark slab - so it stays in the kit's visual language in
 * both themes. font-family is pinned to the kit sans (FONT.sans) because the
 * Toast mounts at the provider level, outside any element that sets the font,
 * so 'inherit' would fall back to the browser default (serif).
 * role="status" aria-live="polite" so screenreaders announce it. Colours from
 * the theme; radii/spacing from tokens.
 */
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { FS, FW, R, SP, FONT } from "@rukin/tokens";
import { useTheme } from "./theme";
import { glassSurface } from "./glass";
import { toneColors } from "./feedback";
import { firstLineBox } from "./styles";
import { Icon } from "./Icon";
import type { IconName } from "./Icon";

export type ToastTone = "default" | "success" | "error";

export type ToastOptions = {
  tone?: ToastTone;
  /** Label for the trailing action button (e.g. "Undo"). */
  actionLabel?: string;
  /** Called when the action button is tapped (also dismisses the toast). */
  onAction?: () => void;
  /** ms before auto-dismiss; default 5000. */
  duration?: number;
};

/* --------------------------------------------------- presentational Toast */

export type ToastProps = {
  open: boolean;
  message: ReactNode;
  onClose: () => void;
  tone?: ToastTone;
  actionLabel?: string;
  onAction?: () => void;
};

const TOAST_ANIM = "kitToastIn";
/** Line height of the message: the tone icon is centred on its first line. */
const MESSAGE_LINE = 1.4;

export function Toast({ open, message, onClose, tone = "default", actionLabel, onAction }: ToastProps) {
  const theme = useTheme();
  const { C } = theme;
  const [hover, setHover] = useState(false);
  if (!open) return null;

  const accent =
    tone === "success"
      ? toneColors(theme, "success").base
      : tone === "error"
        ? toneColors(theme, "error").base
        : C.accent;
  const iconName: IconName | null =
    tone === "success" ? "check-circle" : tone === "error" ? "x-circle" : null;

  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        position: "fixed",
        left: "50%",
        bottom: SP[6],
        transform: "translateX(-50%)",
        zIndex: 1000,
        // max-content: with `left: 50%` the shrink-to-fit width is capped by
        // the space to the RIGHT of that point, i.e. half the viewport, and a
        // long message wrapped into a column on a phone. Now maxWidth decides.
        width: "max-content",
        maxWidth: "min(92vw, 460px)",
        boxSizing: "border-box", // maxWidth counts padding and border too
        display: "flex",
        alignItems: "center",
        gap: SP[3],
        // One pixel lower than even: capitals sit above the middle of their
        // line. Tighter on the right only beside an action, which has its own padding.
        padding: `${SP[3] + 1}px ${actionLabel ? SP[3] : SP[4]}px ${SP[3] - 1}px ${SP[4]}px`,
        ...glassSurface(theme),
        color: C.ink,
        borderRadius: R.md,
        fontFamily: FONT.sans,
        animation: `${TOAST_ANIM} .28s cubic-bezier(0.3, 0.8, 0.3, 1)`,
      }}
    >
      <style>{`@keyframes ${TOAST_ANIM}{from{opacity:0;transform:translate(-50%,12px)}to{opacity:1;transform:translate(-50%,0)}}`}</style>
      {/* Icon and message are one group, top-aligned: the icon stays on the
          FIRST line of a message that wraps. The group as a whole is still
          centred against the action. */}
      <div style={{ display: "flex", alignItems: "flex-start", gap: SP[2], minWidth: 0 }}>
        {iconName && (
          <span style={{ ...firstLineBox(MESSAGE_LINE, FS.base), position: "relative", top: -1 }}>
            <Icon name={iconName} color={accent} size={20} strokeWidth={2} />
          </span>
        )}
        <span style={{ fontSize: FS.base, fontWeight: FW.medium, lineHeight: MESSAGE_LINE, color: C.ink }}>
          {message}
        </span>
      </div>
      {actionLabel && (
        <button
          type="button"
          onClick={() => {
            onAction?.();
            onClose();
          }}
          onPointerEnter={() => setHover(true)}
          onPointerLeave={() => setHover(false)}
          style={{
            flexShrink: 0,
            marginLeft: SP[1],
            border: "none",
            borderRadius: R.sm,
            padding: "6px 10px",
            // Accent hover is accentSoft; a tone has no soft token, so it
            // takes a tint of its own colour (15%, not the 9% that read as nothing).
            background: hover ? (tone === "default" ? C.accentSoft : `${accent}26`) : "transparent",
            color: accent,
            fontSize: FS.sm,
            fontWeight: FW.bold,
            fontFamily: "inherit",
            cursor: "pointer",
            transition: "background .15s",
          } as CSSProperties}
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

/* ---------------------------------------------------- provider + useToast */

type ToastState = { id: number; message: ReactNode } & ToastOptions;

type ToastContextValue = {
  show: (message: ReactNode, opts?: ToastOptions) => void;
  dismiss: () => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<ToastState | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = () => {
    if (timer.current) {
      clearTimeout(timer.current);
      timer.current = null;
    }
  };

  const dismiss = useCallback(() => {
    clearTimer();
    setToast(null);
  }, []);

  const show = useCallback((message: ReactNode, opts: ToastOptions = {}) => {
    clearTimer();
    const id = Date.now();
    setToast({ id, message, ...opts });
    const duration = opts.duration ?? 5000;
    timer.current = setTimeout(() => setToast((t) => (t && t.id === id ? null : t)), duration);
  }, []);

  useEffect(() => () => clearTimer(), []);

  return (
    <ToastContext.Provider value={{ show, dismiss }}>
      {children}
      <Toast
        open={toast !== null}
        message={toast?.message}
        tone={toast?.tone}
        actionLabel={toast?.actionLabel}
        onAction={toast?.onAction}
        onClose={dismiss}
      />
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within a <ToastProvider>");
  return ctx;
}
