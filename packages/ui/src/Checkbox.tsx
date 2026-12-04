/**
 * Checkbox - a custom checkbox with an optional label.
 *
 * States: unchecked / checked / indeterminate / disabled. Checked fills with the
 * accent and shows a white tick; indeterminate (a mixed/partial set) fills the
 * same accent but draws a horizontal dash instead of the tick; unchecked is a
 * box with the control border on the card surface (mirrors the Chip idle ->
 * active aesthetic). The box sits on the FIRST line of the label, however many
 * lines the label wraps to. Colours from the theme, radius/sizes from tokens.
 * Rendered as a real <label>+<input> so it stays keyboard- and
 * screenreader-accessible; `indeterminate` is mirrored onto the native input via
 * a ref so assistive tech reports the mixed state.
 */
import { useEffect, useId, useRef } from "react";
import type { CSSProperties } from "react";
import { FS, FW, R, SP } from "@rukin/tokens";
import { useTheme } from "./theme";
import { useFocusVisible, useHover } from "./useHover";
import { LABEL_LINE, firstLineBox, focusRing, wash } from "./styles";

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

const BORDER = 1.5;

export function Checkbox({
  checked = false,
  indeterminate = false,
  onChange,
  label,
  disabled,
  id,
  style,
}: CheckboxProps) {
  const { C, RAISED } = useTheme();
  const { hover, hoverProps } = useHover(disabled);
  const { focusVisible, focusProps } = useFocusVisible();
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
    position: "relative",
    isolation: "isolate",
    width: 20,
    height: 20,
    flexShrink: 0,
    borderRadius: R.sm - 4, // 6px: a touch tighter than the sm token, still token-derived
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    // controlBorder, not hairline: an empty box drawn with hairline (1.15:1 on
    // a card) was not there at all, and a disabled one vanished completely.
    // Under the pointer an empty box darkens its border, a filled one dims.
    border: `${BORDER}px solid ${filled ? "transparent" : hover ? C.muted : C.controlBorder}`,
    // Filled: the fill is the layer inside, see below.
    background: filled ? "transparent" : C.card,
    // The native input is hidden: its keyboard focus shows on the box.
    ...(focusVisible ? focusRing(C) : null),
    color: C.onAccent,
    transition: "all .2s",
  };

  return (
    <label
      htmlFor={inputId}
      {...hoverProps}
      style={{
        display: "inline-flex",
        alignItems: "flex-start",
        gap: SP[2],
        fontSize: FS.base,
        lineHeight: LABEL_LINE,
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
        {...focusProps}
        style={{ position: "absolute", opacity: 0, width: 0, height: 0 }}
      />
      <span style={firstLineBox(LABEL_LINE)}>
        <span style={box}>
          {/* The accent fill with the button's light along its edge. A layer of
              its own, under the tick: an inset shadow on the box would start
              inside its border. */}
          <span
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: -BORDER,
              zIndex: -1,
              borderRadius: "inherit",
              background: C.accentFill,
              boxShadow: `${wash(filled && hover ? 0.08 : 0)}, ${RAISED.accentInset}`,
              opacity: filled ? 1 : 0,
              transition: "opacity .2s, box-shadow .2s",
            }}
          />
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
      </span>
      {label && <span style={{ fontWeight: FW.medium, color: C.ink }}>{label}</span>}
    </label>
  );
}
