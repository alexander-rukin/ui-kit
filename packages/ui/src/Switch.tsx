/**
 * Switch - an on/off toggle for a setting.
 *
 * Semantically distinct from Checkbox: a Checkbox marks an item done / selects
 * from a set, a Switch flips a setting on or off with immediate effect. A
 * pill-shaped track holds a sliding knob (transform transition); on = accent
 * fill, off = the neutral `track` fill. Backed by a real (visually hidden)
 * <input type="checkbox" role="switch"> for keyboard + screenreader access.
 * The track sits on the FIRST line of the label, however many lines the label
 * wraps to. Colours from the theme, radii from tokens; both themes.
 */
import { useId } from "react";
import type { CSSProperties } from "react";
import { FS, FW, R, SP } from "@rukin/tokens";
import { useTheme } from "./theme";
import { useFocusVisible, useHover } from "./useHover";
import { LABEL_LINE, focusRing, wash } from "./styles";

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
// The track is taller than one line of the label, so a one-line box cannot
// hold it without shrinking the row. Here the TEXT moves instead: padded until
// its first line is centred on the track, and a one-line row stays H tall.
const LABEL_PAD = (H - FS.base * LABEL_LINE) / 2;

export function Switch({
  checked = false,
  onChange,
  label,
  disabled,
  id,
  style,
}: SwitchProps) {
  const { C, RAISED, dark } = useTheme();
  const { hover, hoverProps } = useHover(disabled);
  const { focusVisible, focusProps } = useFocusVisible();
  const autoId = useId();
  const inputId = id ?? autoId;

  return (
    <label
      htmlFor={inputId}
      {...hoverProps}
      style={{
        display: "inline-flex",
        alignItems: "flex-start",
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
        {...focusProps}
        style={{ position: "absolute", opacity: 0, width: 0, height: 0 }}
      />
      <span
        style={{
          position: "relative",
          width: W,
          height: H,
          flexShrink: 0,
          borderRadius: R.pill,
          // Off = `track`, a solid neutral fill with no border. It used to be
          // canvas with a hairline border: on the page that left only the white
          // knob visible, and in the dark theme canvas is darker than a card,
          // so the switch read as a hole.
          background: checked ? C.accentFill : C.track,
          // On: the same light along the edge as an accent button.
          boxShadow: [wash(hover ? (dark && !checked ? -0.08 : 0.07) : 0), checked && RAISED.accentInset]
            .filter(Boolean)
            .join(", "),
          transition: "background .2s, box-shadow .2s",
          // The native input is hidden: its keyboard focus shows on the track.
          ...(focusVisible ? focusRing(C) : null),
        }}
      >
        <span
          style={{
            position: "absolute",
            top: PAD,
            left: PAD,
            width: KNOB,
            height: KNOB,
            borderRadius: 999,
            background: RAISED.knobFill,
            boxShadow: RAISED.knobShadow,
            transform: checked ? `translateX(${W - KNOB - PAD * 2}px)` : "translateX(0)",
            transition: "transform .2s cubic-bezier(0.3, 0.8, 0.3, 1)",
          }}
        />
      </span>
      {label && (
        <span
          style={{
            fontSize: FS.base,
            lineHeight: LABEL_LINE,
            padding: `${LABEL_PAD}px 0`,
            fontWeight: FW.medium,
            color: C.ink,
          }}
        >
          {label}
        </span>
      )}
    </label>
  );
}
