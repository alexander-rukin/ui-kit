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
import { FS, FW, R, SP } from "@rukin/tokens";
import { useTheme } from "./theme";
import { Icon } from "./Icon";

export type SearchInputProps = {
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
  placeholder = "Search…",
  disabled,
  id,
  style,
}: SearchInputProps) {
  const { C } = useTheme();
  const [focused, setFocused] = useState(false);
  const autoId = useId();
  const inputId = id ?? autoId;
  const ref = useRef<HTMLInputElement>(null);

  const borderColor = disabled ? `${C.muted}55` : focused ? C.accent : C.hairline;
  const ring = focused && !disabled ? `0 0 0 3px ${C.accentSoft}` : "none";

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
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: SP[2],
        width: "100%",
        boxSizing: "border-box",
        border: `1.5px solid ${borderColor}`,
        borderRadius: R.md,
        padding: "0 12px",
        background: disabled ? C.canvas : C.card,
        boxShadow: ring,
        cursor: disabled ? "not-allowed" : "text",
        transition: "border-color .2s, box-shadow .2s",
        ...style,
      }}
    >
      <button
        type="button"
        aria-label="Search"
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
          // hide the native WebKit search clear button - we render our own ×
          WebkitAppearance: "none",
        }}
      />
      {value && !disabled && (
        <button
          type="button"
          aria-label="Clear"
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
            background: C.canvas,
            flexShrink: 0,
          }}
        >
          <Icon name="x" size={13} strokeWidth={2} />
        </button>
      )}
    </div>
  );
}
