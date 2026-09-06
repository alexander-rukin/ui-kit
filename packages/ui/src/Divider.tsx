/**
 * Divider - a hairline rule that separates content.
 *
 * `orientation` horizontal (default, full-width rule) or vertical (a thin rule
 * for side-by-side content - give the row a height). A horizontal divider may
 * carry a centred `label` ("or"): the rule then splits into two segments with
 * the muted label between them. Colour is a ~33% tint of the theme `muted` tone -
 * sitting between hairline and text so the rule reads clearly on both the card
 * and the grey canvas, in both themes; spacing from tokens. Renders
 * role="separator" with the right aria-orientation.
 */
import type { CSSProperties, ReactNode } from "react";
import { FS, FW, SP } from "@rukin/tokens";
import { useTheme } from "./theme";

export type DividerProps = {
  orientation?: "horizontal" | "vertical";
  /** Horizontal only: a centred label between two rule segments. */
  label?: ReactNode;
  style?: CSSProperties;
};

export function Divider({ orientation = "horizontal", label, style }: DividerProps) {
  const { C } = useTheme();
  // A ~33% tint of the muted text tone: darker than faintLine (which washes out
  // on the grey canvas) yet gentler than a half tint - reads on both
  // surfaces/themes without shouting.
  const ruleColor = `${C.muted}55`;

  if (orientation === "vertical") {
    return (
      <div
        role="separator"
        aria-orientation="vertical"
        style={{
          alignSelf: "stretch",
          width: 1,
          minHeight: SP[4],
          background: ruleColor,
          flexShrink: 0,
          ...style,
        }}
      />
    );
  }

  if (label != null) {
    const line: CSSProperties = { flex: 1, height: 1, background: ruleColor };
    return (
      <div
        role="separator"
        aria-orientation="horizontal"
        style={{ display: "flex", alignItems: "center", gap: SP[3], width: "100%", ...style }}
      >
        <span style={line} />
        <span style={{ fontSize: FS.sm, fontWeight: FW.medium, color: C.muted, whiteSpace: "nowrap" }}>
          {label}
        </span>
        <span style={line} />
      </div>
    );
  }

  return (
    <div
      role="separator"
      aria-orientation="horizontal"
      style={{ width: "100%", height: 1, background: ruleColor, ...style }}
    />
  );
}
