/**
 * Stepper - progress through an ordered sequence of steps.
 *
 * `steps` is an array of { label, description? }; `current` is the active index.
 * Each step is done (index < current), current (== current) or upcoming (>). A
 * done step shows a check glyph in a filled accent disc; current shows its
 * number in an accent-ringed disc; upcoming shows a muted number in a ring of
 * the `track` colour. A connector line between markers is accent up to the
 * current step, `track` after - the same "not filled yet" colour as the ring.
 * Horizontal by default; `orientation="vertical"` stacks them.
 *
 * <ol> with aria-current on the active step. Colours from the theme; sizing from
 * tokens; both themes.
 */
import { Fragment } from "react";
import type { CSSProperties } from "react";
import { FS, FW, SP } from "@rukin/tokens";
import { useTheme } from "./theme";
import { Icon } from "./Icon";

export type Step = { label: string; description?: string };

export type StepperProps = {
  steps: Step[];
  /** Zero-based index of the active step. */
  current: number;
  orientation?: "horizontal" | "vertical";
  style?: CSSProperties;
};

const DISC = 28;

export function Stepper({ steps, current, orientation = "horizontal", style }: StepperProps) {
  const { C, RAISED } = useTheme();
  const vertical = orientation === "vertical";

  function disc(state: "done" | "current" | "upcoming") {
    const base: CSSProperties = {
      width: DISC,
      height: DISC,
      borderRadius: 999,
      flexShrink: 0,
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: FS.sm,
      fontWeight: FW.bold,
      boxSizing: "border-box",
    };
    if (state === "done")
      return { ...base, background: C.accentFill, color: C.onAccent, border: `2px solid ${C.accentFill}` };
    // The step you are on is the lifted one: top line and a soft shadow.
    if (state === "current")
      return {
        ...base,
        background: C.accentSoft,
        color: C.accentOnSoft,
        border: `2px solid ${C.accent}`,
        boxShadow: `${RAISED.edge}, ${RAISED.drop}`,
      };
    // track, not hairline: the steps still ahead were drawn at 1.15:1 and the
    // sequence looked like it ended at the current step.
    return { ...base, background: "transparent", color: C.muted, border: `2px solid ${C.track}` };
  }

  return (
    <ol
      style={{
        display: "flex",
        flexDirection: vertical ? "column" : "row",
        alignItems: vertical ? "stretch" : "flex-start",
        listStyle: "none",
        margin: 0,
        padding: 0,
        ...style,
      }}
    >
      {steps.map((step, i) => {
        const state = i < current ? "done" : i === current ? "current" : "upcoming";
        const lineColor = i < current ? C.accentFill : C.track;
        const last = i === steps.length - 1;

        if (vertical) {
          return (
            <li key={i} aria-current={state === "current" ? "step" : undefined} style={{ display: "flex", gap: SP[3] }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <span style={disc(state)}>
                  {state === "done" ? <Icon name="check" size={16} color={C.onAccent} /> : i + 1}
                </span>
                {!last && <span style={{ width: 2, flex: 1, minHeight: SP[5], background: lineColor, marginTop: 2 }} />}
              </div>
              <div style={{ paddingBottom: last ? 0 : SP[5], paddingTop: 3 }}>
                <div
                  style={{
                    fontSize: FS.base,
                    fontWeight: state === "upcoming" ? FW.medium : FW.semibold,
                    color: state === "upcoming" ? C.muted : C.ink,
                  }}
                >
                  {step.label}
                </div>
                {step.description && (
                  <div style={{ fontSize: FS.sm, color: C.muted, marginTop: 2, lineHeight: 1.45 }}>
                    {step.description}
                  </div>
                )}
              </div>
            </li>
          );
        }

        return (
          <Fragment key={i}>
            <li
              aria-current={state === "current" ? "step" : undefined}
              style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flexShrink: 0, maxWidth: 140 }}
            >
              <span style={disc(state)}>
                {state === "done" ? <Icon name="check" size={16} color={C.onAccent} /> : i + 1}
              </span>
              <div
                style={{
                  fontSize: FS.sm,
                  fontWeight: state === "upcoming" ? FW.medium : FW.semibold,
                  color: state === "upcoming" ? C.muted : C.ink,
                  marginTop: SP[2],
                }}
              >
                {step.label}
              </div>
              {step.description && (
                <div style={{ fontSize: FS.xs, color: C.muted, marginTop: 2, lineHeight: 1.4 }}>{step.description}</div>
              )}
            </li>
            {!last && (
              <span
                aria-hidden
                style={{ flex: 1, minWidth: SP[5], height: 2, background: lineColor, marginTop: DISC / 2 - 1 }}
              />
            )}
          </Fragment>
        );
      })}
    </ol>
  );
}
