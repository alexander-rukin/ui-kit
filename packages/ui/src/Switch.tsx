/**
 * Switch - an on/off toggle for a setting.
 *
 * Semantically distinct from Checkbox: a Checkbox marks an item done / selects
 * from a set, a Switch flips a setting on or off with immediate effect. A
 * pill-shaped track holds a sliding knob (transform transition); on = accent
 * fill, off = hairline-bordered canvas. Backed by a real (visually hidden)
 * <input type="checkbox" role="switch"> for keyboard + screenreader access.
 * Colours from the theme, radii from tokens; both themes.
 */
import { useId } from "react";
import type { CSSProperties } from "react";
import { FS, FW, R, SP } from "@rukin/tokens";
import { useTheme } from "./theme";

export type SwitchProps = {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
  id?: string;
  style?: CSSProperties;
};

const W = 44;
const H = 26;
const PAD = 3;
const KNOB = H - PAD * 2;

export function Switch({
  checked = false,
  onChange,
  label,
  disabled,
  id,
  style,
}: SwitchProps) {
  const { C } = useTheme();
  const autoId = useId();
  const inputId = id ?? autoId;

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
        id={inputId}
        type="checkbox"
        role="switch"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked)}
        style={{ position: "absolute", opacity: 0, width: 0, height: 0 }}
      />
      <span
        style={{
          position: "relative",
          width: W,
          height: H,
          flexShrink: 0,
          borderRadius: R.pill,
          background: checked ? C.accent : C.canvas,
          border: `1.5px solid ${checked ? C.accent : C.hairline}`,
          boxSizing: "border-box",
          transition: "background .2s, border-color .2s",
        }}
      >
        <span
          style={{
            position: "absolute",
            top: PAD - 1.5,
            left: PAD - 1.5,
            width: KNOB,
            height: KNOB,
            borderRadius: 999,
            background: "#fff",
            boxShadow: "0 1px 3px rgba(0,0,0,.25)",
            transform: checked ? `translateX(${W - KNOB - PAD * 2}px)` : "translateX(0)",
            transition: "transform .2s cubic-bezier(0.3, 0.8, 0.3, 1)",
          }}
        />
      </span>
      {label && (
        <span style={{ fontSize: FS.base, fontWeight: FW.medium, color: C.ink }}>
          {label}
        </span>
      )}
    </label>
  );
}
