/**
 * Radio / RadioGroup - mutually exclusive choice.
 *
 * Real <input type="radio"> elements (visually hidden) drive a custom ring +
 * dot, so native keyboard/arrow navigation and screenreader semantics are
 * preserved. Radio is a single option; RadioGroup wraps a set that shares one
 * `name` and reports the selected value. Colours from the theme, sizes/radii
 * from tokens; works in both themes.
 */
import { useId } from "react";
import type { CSSProperties, ReactNode } from "react";
import { FS, FW, SP } from "@rukin/tokens";
import { useTheme } from "./theme";

export type RadioProps = {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: ReactNode;
  disabled?: boolean;
  /** Shared group name for native single-select behaviour. */
  name?: string;
  value?: string;
  id?: string;
  style?: CSSProperties;
};

export function Radio({
  checked = false,
  onChange,
  label,
  disabled,
  name,
  value,
  id,
  style,
}: RadioProps) {
  const { C } = useTheme();
  const autoId = useId();
  const inputId = id ?? autoId;

  const ring: CSSProperties = {
    width: 20,
    height: 20,
    flexShrink: 0,
    borderRadius: 999,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    border: `1.5px solid ${checked ? C.accent : C.hairline}`,
    background: C.card,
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
        id={inputId}
        type="radio"
        name={name}
        value={value}
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked)}
        style={{ position: "absolute", opacity: 0, width: 0, height: 0 }}
      />
      <span style={ring}>
        {checked && (
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: 999,
              background: C.accent,
            }}
          />
        )}
      </span>
      {label != null && (
        <span style={{ fontSize: FS.base, fontWeight: FW.medium, color: C.ink }}>
          {label}
        </span>
      )}
    </label>
  );
}

export type RadioOption = { value: string; label: ReactNode; disabled?: boolean };

export type RadioGroupProps = {
  value?: string;
  onChange?: (value: string) => void;
  options: RadioOption[];
  /** Optional group name; auto-generated when omitted. */
  name?: string;
  /** Visible group label (rendered as a legend for accessibility). */
  label?: string;
  /** Lay the options out in a row instead of a column. */
  row?: boolean;
  disabled?: boolean;
  style?: CSSProperties;
};

export function RadioGroup({
  value,
  onChange,
  options,
  name,
  label,
  row = false,
  disabled,
  style,
}: RadioGroupProps) {
  const { C } = useTheme();
  const autoName = useId();
  const groupName = name ?? autoName;

  return (
    <fieldset
      style={{
        border: "none",
        margin: 0,
        padding: 0,
        display: "flex",
        flexDirection: "column",
        gap: SP[3],
        ...style,
      }}
    >
      {label && (
        <legend
          style={{
            padding: 0,
            fontSize: FS.sm,
            fontWeight: FW.semibold,
            color: C.body,
          }}
        >
          {label}
        </legend>
      )}
      <div
        style={{
          display: "flex",
          flexDirection: row ? "row" : "column",
          flexWrap: "wrap",
          gap: row ? SP[4] : SP[3],
        }}
      >
        {options.map((o) => (
          <Radio
            key={o.value}
            name={groupName}
            value={o.value}
            label={o.label}
            checked={value === o.value}
            disabled={disabled || o.disabled}
            onChange={() => onChange?.(o.value)}
          />
        ))}
      </div>
    </fieldset>
  );
}
