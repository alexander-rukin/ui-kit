/**
 * Progress - a linear determinate/indeterminate bar, plus a circular Spinner.
 *
 * <Progress value={0..100} /> fills an accent bar; omit `value` (or pass
 * `indeterminate`) for a looping sweep when the amount is unknown. <Spinner /> is
 * a rotating accent ring for inline "loading" states. Both use keyframes from
 * styles.ts and colour from the theme accent.
 *
 * Accessibility: the bar is role="progressbar" with aria-valuemin/max/now (absent
 * when indeterminate); the spinner is role="status" with an aria-label.
 */
import type { CSSProperties } from "react";
import { R } from "@rukin/tokens";
import { useTheme } from "./theme";
import { keyframes, ANIM } from "./styles";
import { useKitT } from "./strings";

export type ProgressProps = {
  /** 0-100. Omit (or set indeterminate) for the looping sweep. */
  value?: number;
  indeterminate?: boolean;
  /** Bar thickness in px (default 8). */
  height?: number;
  /** Accessible label. */
  ariaLabel?: string;
  style?: CSSProperties;
};

export function Progress({
  value,
  indeterminate,
  height = 8,
  ariaLabel: ariaLabelProp,
  style,
}: ProgressProps) {
  const t = useKitT();
  const ariaLabel = ariaLabelProp ?? t("progress");
  const { C } = useTheme();
  const isIndeterminate = indeterminate || value === undefined;
  const pct = Math.max(0, Math.min(100, value ?? 0));

  return (
    <div
      role="progressbar"
      aria-label={ariaLabel}
      aria-valuemin={isIndeterminate ? undefined : 0}
      aria-valuemax={isIndeterminate ? undefined : 100}
      aria-valuenow={isIndeterminate ? undefined : Math.round(pct)}
      style={{
        position: "relative",
        width: "100%",
        height,
        borderRadius: R.pill,
        // track, not hairline: an empty bar at 1.14:1 on a card was invisible.
        background: C.track,
        overflow: "hidden",
        ...style,
      }}
    >
      <style>{keyframes}</style>
      {isIndeterminate ? (
        <span
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            width: "40%",
            borderRadius: R.pill,
            background: C.accent,
            animation: ANIM.progressSlide,
          }}
        />
      ) : (
        <span
          style={{
            display: "block",
            width: `${pct}%`,
            height: "100%",
            borderRadius: R.pill,
            background: C.accent,
            transition: "width .3s ease",
          }}
        />
      )}
    </div>
  );
}

export type SpinnerProps = {
  /** Diameter in px (default 24). */
  size?: number;
  /** Ring thickness in px (default size/8). */
  thickness?: number;
  /** Ring colour; defaults to the theme accent. */
  color?: string;
  ariaLabel?: string;
  style?: CSSProperties;
};

export function Spinner({
  size = 24,
  thickness,
  color,
  ariaLabel: ariaLabelProp,
  style,
}: SpinnerProps) {
  const t = useKitT();
  const ariaLabel = ariaLabelProp ?? t("loading");
  const { C } = useTheme();
  const bw = thickness ?? Math.max(2, Math.round(size / 8));
  return (
    <span
      role="status"
      aria-label={ariaLabel}
      style={{ display: "inline-flex", ...style }}
    >
      <style>{keyframes}</style>
      <span
        style={{
          display: "block",
          width: size,
          height: size,
          borderRadius: R.pill,
          border: `${bw}px solid ${C.track}`,
          borderTopColor: color ?? C.accent,
          animation: ANIM.spin,
        }}
      />
    </span>
  );
}
