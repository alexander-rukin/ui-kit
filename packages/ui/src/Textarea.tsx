/**
 * Textarea - multi-line text field, the multi-row sibling of Input.
 *
 * Shares Input's visual language exactly: same border/radius/padding, focus
 * takes the accent + soft ring, error uses the theme red (PRIO.high), disabled
 * keeps a fainter border on the canvas fill. Extras over Input:
 *   - `rows` for the resting height;
 *   - `autoResize` grows the box to fit content (no inner scrollbar);
 *   - `maxLength` + `showCount` render a live "n/max" counter under the field.
 *
 * All colours from the theme; sizes/radii from tokens.
 */
import { useEffect, useId, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { FS, FW, R, SP } from "@rukin/tokens";
import { useTheme } from "./theme";
import { useHover } from "./useHover";
import { FIELD_PAD_X, fieldBorder } from "./styles";
import type { FieldAria } from "./FormField";

export type TextareaProps = FieldAria & {
  value?: string;
  onChange?: (value: string) => void;
  label?: string;
  hint?: string;
  placeholder?: string;
  /** true = red border; string = red border + the string shown as hint. */
  error?: boolean | string;
  disabled?: boolean;
  /** Resting height in text rows. Default 3. */
  rows?: number;
  /** Grow the box to fit content instead of scrolling. */
  autoResize?: boolean;
  maxLength?: number;
  /** Show a live character counter (n or n/max). */
  showCount?: boolean;
  id?: string;
  style?: CSSProperties;
};

export function Textarea({
  value,
  onChange,
  label,
  hint,
  placeholder,
  error,
  disabled,
  rows = 3,
  autoResize = false,
  maxLength,
  showCount = false,
  id,
  style,
  "aria-invalid": ariaInvalid,
  "aria-describedby": ariaDescribedBy,
  "aria-required": ariaRequired,
}: TextareaProps) {
  const { C, PRIO } = useTheme();
  const [focused, setFocused] = useState(false);
  const autoId = useId();
  const inputId = id ?? autoId;
  const ref = useRef<HTMLTextAreaElement>(null);

  const danger = PRIO.high.dot;
  // `aria-invalid` comes from a wrapping FormField, which shows the message itself.
  const hasError = Boolean(error) || Boolean(ariaInvalid);
  const hintText = typeof error === "string" ? error : hint;
  const count = value?.length ?? 0;

  // Same order as Input: disabled < default < focus.
  const { hover, hoverProps } = useHover(disabled);
  const borderColor = fieldBorder(C, { invalid: hasError, focused, disabled, hover }, danger);

  // Same as Input: the error state keeps a focus ring, in the error colour.
  const ring = focused ? `0 0 0 3px ${hasError ? `${danger}33` : C.accentSoft}` : "none";

  // Auto-resize: reset height then match scrollHeight whenever the text changes.
  useEffect(() => {
    if (!autoResize) return;
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [value, autoResize]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: SP[2], ...style }}>
      {label && (
        <label htmlFor={inputId} style={{ fontSize: FS.sm, fontWeight: FW.semibold, color: C.body }}>
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        id={inputId}
        value={value}
        placeholder={placeholder}
        disabled={disabled}
        rows={rows}
        maxLength={maxLength}
        aria-invalid={hasError || undefined}
        aria-describedby={ariaDescribedBy}
        aria-required={ariaRequired}
        onChange={(e) => onChange?.(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        {...hoverProps}
        style={{
          width: "100%",
          boxSizing: "border-box",
          border: `1.5px solid ${borderColor}`,
          borderRadius: R.md,
          padding: `12px ${FIELD_PAD_X}px`,
          fontSize: FS.field,
          fontWeight: FW.medium,
          fontFamily: "inherit",
          lineHeight: 1.5,
          background: disabled ? C.canvas : C.card,
          color: disabled ? C.muted : C.ink,
          // explicit caret: left on auto, iOS paints it with the webview tint Telegram sets for
          // its own theme, so a light app in a dark Telegram got a white caret (the owner, 23.09)
          caretColor: C.accent,
          outline: "none",
          boxShadow: ring,
          cursor: disabled ? "not-allowed" : "text",
          // Dragged by the handle it stops at two lines (text, padding, border).
          minHeight: `calc(${Math.min(rows, 2)}lh + 27px)`,
          resize: autoResize ? "none" : "vertical",
          overflow: autoResize ? "hidden" : "auto",
          transition: "border-color .2s, box-shadow .2s",
        }}
      />
      {(hintText || (showCount && !disabled)) && (
        <div style={{ display: "flex", alignItems: "center", gap: SP[3] }}>
          {hintText && (
            <span style={{ flex: 1, fontSize: FS.xs, fontWeight: FW.medium, color: hasError ? PRIO.high.fg : C.muted }}>
              {hintText}
            </span>
          )}
          {showCount && !disabled && (
            <span style={{ marginLeft: "auto", fontSize: FS.xs, fontWeight: FW.medium, color: C.muted }}>
              {maxLength ? `${count}/${maxLength}` : count}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
