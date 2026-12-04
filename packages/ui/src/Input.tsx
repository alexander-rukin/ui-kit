/**
 * Input - single-line text field with optional label and hint.
 *
 * States: default / focus / disabled / error. Focus is tracked in React state
 * (the kit styles inline via useTheme, so there is no :focus pseudo to lean on);
 * on focus the border takes the accent colour plus a soft accent ring built from
 * C.accentSoft. The error accent reuses the theme's red (PRIO.high) - the only
 * red the token surface exposes - so nothing is hardcoded.
 *
 * All colours come from the theme; sizes/radii from tokens, matching Button/Chip.
 */
import { useId, useState } from "react";
import type { CSSProperties } from "react";
import { FS, FW, R, SP, SIZE } from "@rukin/tokens";
import { useTheme } from "./theme";
import { useHover } from "./useHover";
import { FIELD_PAD_X, fieldBorder } from "./styles";
import type { FieldAria } from "./FormField";

export type InputProps = FieldAria & {
  value?: string;
  onChange?: (value: string) => void;
  label?: string;
  /** Helper text under the field. In the error state it turns red. */
  hint?: string;
  placeholder?: string;
  /** true = red border; string = red border + the string shown as hint. */
  error?: boolean | string;
  disabled?: boolean;
  type?: string;
  id?: string;
  style?: CSSProperties;
};

export function Input({
  value,
  onChange,
  label,
  hint,
  placeholder,
  error,
  disabled,
  type = "text",
  id,
  style,
  "aria-invalid": ariaInvalid,
  "aria-describedby": ariaDescribedBy,
  "aria-required": ariaRequired,
}: InputProps) {
  const { C, PRIO } = useTheme();
  const [focused, setFocused] = useState(false);
  const autoId = useId();
  const inputId = id ?? autoId;

  const danger = PRIO.high.dot;
  // `aria-invalid` comes from a wrapping FormField, which shows the message itself.
  const hasError = Boolean(error) || Boolean(ariaInvalid);
  const hintText = typeof error === "string" ? error : hint;

  // Strength of the outline: disabled < default < focus. Disabled keeps a
  // border (no opacity on the element - that washes the border out too), but a
  // fainter one than a live field: it used to be the other way round.
  const { hover, hoverProps } = useHover(disabled);
  const borderColor = fieldBorder(C, { invalid: hasError, focused, disabled, hover }, danger);

  // An error field keeps a focus ring, in the error colour: the border is red
  // with and without focus, so without the ring focus had no sign at all.
  const ring = focused ? `0 0 0 3px ${hasError ? `${danger}33` : C.accentSoft}` : "none";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: SP[2], ...style }}>
      {label && (
        <label
          htmlFor={inputId}
          style={{ fontSize: FS.sm, fontWeight: FW.semibold, color: C.body }}
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        type={type}
        value={value}
        placeholder={placeholder}
        disabled={disabled}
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
          // One height for every single-line field, equal to the md button.
          height: SIZE.field,
          fontSize: FS.field,
          fontWeight: FW.medium,
          fontFamily: "inherit",
          background: disabled ? C.canvas : C.card,
          color: disabled ? C.muted : C.ink,
          // explicit caret: left on auto, iOS paints it with the webview tint Telegram sets for
          // its own theme, so a light app in a dark Telegram got a white caret (the owner, 23.09)
          caretColor: C.accent,
          outline: "none",
          boxShadow: ring,
          cursor: disabled ? "not-allowed" : "text",
          transition: "border-color .2s, box-shadow .2s",
        }}
      />
      {hintText && (
        <span
          style={{
            fontSize: FS.xs,
            fontWeight: FW.medium,
            // fg, not dot: the dot red is 3.9:1 as text, fg clears 4.5:1.
            color: hasError ? PRIO.high.fg : C.muted,
          }}
        >
          {hintText}
        </span>
      )}
    </div>
  );
}
