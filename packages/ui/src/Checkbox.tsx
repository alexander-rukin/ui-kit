/**
 * Checkbox - a custom checkbox with an optional label.
 *
 * States: unchecked / checked / indeterminate / disabled. Checked fills with the
 * accent and shows a hairline-white tick; indeterminate (a mixed/partial set)
 * fills the same accent but draws a horizontal dash instead of the tick;
 * unchecked is a hairline-bordered box on the card surface (mirrors the Chip
 * idle -> active aesthetic). Colours from the theme, radius/sizes from tokens.
 * Rendered as a real <label>+<input> so it stays keyboard- and
 * screenreader-accessible; `indeterminate` is mirrored onto the native input via
 * a ref so assistive tech reports the mixed state.
 */
import { useEffect, useId, useRef } from "react";
import type { CSSProperties } from "react";
import { FS, FW, R, SP } from "@rukin/tokens";
import { useTheme } from "./theme";

export type CheckboxProps = {
  checked?: boolean;
  /** Mixed/partial state: filled box with a dash. Ignored when `checked`. */
  indeterminate?: boolean;
  onChange?: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
  id?: string;
  style?: CSSProperties;
};

export function Checkbox({
  checked = false,
  indeterminate = false,
  onChange,
  label,
  disabled,
  id,
  style,
}: CheckboxProps) {
  const { C } = useTheme();
  const autoId = useId();
  const inputId = id ?? autoId;
  const ref = useRef<HTMLInputElement>(null);

  // `indeterminate` only exists on the DOM node, not as an attribute.
  const isIndeterminate = indeterminate && !checked;
  useEffect(() => {
    if (ref.current) ref.current.indeterminate = isIndeterminate;
  }, [isIndeterminate]);

  const filled = checked || isIndeterminate;
  const box: CSSProperties = {
    width: 20,
    height: 20,
    flexShrink: 0,
    borderRadius: R.sm - 4, // 6px: a touch tighter than the sm token, still token-derived
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    border: `1.5px solid ${filled ? C.accent : C.hairline}`,
    background: filled ? C.accent : C.card,
    color: "#fff",
    transition: "all .2s",
  };

  return (
    <label
      htmlFor={inputId}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: SP[2],
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.55 : 1,
        WebkitTapHighlightColor: "transparent",
        ...style,
      }}
    >
      <input
        ref={ref}
        id={inputId}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked)}
        style={{ position: "absolute", opacity: 0, width: 0, height: 0 }}
      />
      <span style={box}>
        {checked && (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path
              d="M2.5 6.2 4.8 8.5 9.5 3.5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
        {isIndeterminate && (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path
              d="M3 6 H9"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        )}
      </span>
      {label && (
        <span style={{ fontSize: FS.base, fontWeight: FW.medium, color: C.ink }}>
          {label}
        </span>
      )}
    </label>
  );
}
