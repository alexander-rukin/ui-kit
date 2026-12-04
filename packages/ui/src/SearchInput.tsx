/**
 * SearchInput - a text field tuned for search.
 *
 * Same visual language as Input, plus a leading magnifier (Icon "search") and a
 * trailing clear × that appears only when there is text. Typing fires onChange;
 * pressing Enter (or tapping the magnifier) fires onSearch with the current
 * value; the × clears the field (onChange("") + onClear) and refocuses it.
 *
 * All colours from the theme; sizes/radii from tokens.
 */
import { useId, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent } from "react";
import { FS, FW, R, SP, SIZE } from "@rukin/tokens";
import { useTheme } from "./theme";
import { useHover } from "./useHover";
import { FIELD_PAD_X, fieldBorder } from "./styles";
import { Icon } from "./Icon";
import type { FieldAria } from "./FormField";
import "./search.css";
import { useKitT } from "./strings";

export type SearchInputProps = FieldAria & {
  value?: string;
  onChange?: (value: string) => void;
  /** Fired on Enter or magnifier tap with the current value. */
  onSearch?: (value: string) => void;
  /** Fired when the clear × is tapped (after value is reset to ""). */
  onClear?: () => void;
  placeholder?: string;
  disabled?: boolean;
  id?: string;
  style?: CSSProperties;
};

export function SearchInput({
  value = "",
  onChange,
  onSearch,
  onClear,
  placeholder: placeholderProp,
  disabled,
  id,
  style,
  "aria-invalid": ariaInvalid,
  "aria-describedby": ariaDescribedBy,
  "aria-required": ariaRequired,
}: SearchInputProps) {
  const t = useKitT();
  const placeholder = placeholderProp ?? t("searchPlaceholder");
  const { C, PRIO } = useTheme();
  const [focused, setFocused] = useState(false);
  const autoId = useId();
  const inputId = id ?? autoId;
  const ref = useRef<HTMLInputElement>(null);

  // Same order as Input: disabled < default < focus; error (from a wrapping
  // FormField) wins over all of them.
  const invalid = Boolean(ariaInvalid);
  const { hover, hoverProps } = useHover(disabled);
  const borderColor = fieldBorder(C, { invalid, focused, disabled, hover }, PRIO.high.dot);
  // Same as Input: the error state keeps a focus ring, in the error colour.
  const ring =
    focused && !disabled ? `0 0 0 3px ${invalid ? `${PRIO.high.dot}33` : C.accentSoft}` : "none";

  const clear = () => {
    onChange?.("");
    onClear?.();
    ref.current?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      onSearch?.(value);
    } else if (e.key === "Escape" && value) {
      e.preventDefault();
      clear();
    }
  };

  return (
    <div
      {...hoverProps}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: SP[2],
        width: "100%",
        boxSizing: "border-box",
        border: `1.5px solid ${borderColor}`,
        borderRadius: R.md,
        padding: `0 ${FIELD_PAD_X}px`,
        minHeight: SIZE.field,
        background: disabled ? C.canvas : C.card,
        boxShadow: ring,
        cursor: disabled ? "not-allowed" : "text",
        transition: "border-color .2s, box-shadow .2s",
        ...style,
      }}
    >
      <button
        type="button"
        aria-label={t("search")}
        disabled={disabled}
        onClick={() => !disabled && onSearch?.(value)}
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 0,
          border: "none",
          background: "transparent",
          color: C.muted,
          cursor: disabled ? "not-allowed" : "pointer",
          flexShrink: 0,
        }}
      >
        <Icon name="search" size={18} />
      </button>
      <input
        ref={ref}
        id={inputId}
        type="search"
        value={value}
        placeholder={placeholder}
        disabled={disabled}
        aria-invalid={invalid || undefined}
        aria-describedby={ariaDescribedBy}
        aria-required={ariaRequired}
        onChange={(e) => onChange?.(e.target.value)}
        onKeyDown={onKeyDown}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          flex: 1,
          minWidth: 0,
          border: "none",
          outline: "none",
          background: "transparent",
          padding: "12px 0",
          fontSize: FS.field,
          fontWeight: FW.medium,
          fontFamily: "inherit",
          color: disabled ? C.muted : C.ink,
          // explicit caret: left on auto, iOS paints it with the webview tint Telegram sets for
          // its own theme, so a light app in a dark Telegram got a white caret (the owner, 23.09)
          caretColor: C.accent,
          // the native clear button is hidden in search.css - we render our own ×
          WebkitAppearance: "none",
        }}
      />
      {value && !disabled && (
        <button
          type="button"
          aria-label={t("clear")}
          onClick={clear}
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: 22,
            height: 22,
            padding: 0,
            border: "none",
            borderRadius: 999,
            cursor: "pointer",
            color: C.muted,
            // hover, not canvas: 1.08:1 on the white field, and darker than
            // the field in the dark theme.
            background: C.hover,
            flexShrink: 0,
          }}
        >
          {/* 14 in a 22 box: both even, so the glyph is not snapped off centre. */}
          <Icon name="x" size={14} strokeWidth={2} />
        </button>
      )}
    </div>
  );
}
