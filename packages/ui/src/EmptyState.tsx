/**
 * EmptyState - a centred placeholder for "no data yet" screens.
 *
 * Slots: an illustration/icon (`icon`; a soft framed placeholder disc is used if
 * omitted), a title, a supporting description, and an optional `action` (usually
 * a Button). Everything is centred in a column with muted supporting text.
 *
 * Colours from the theme; radii/spacing from tokens; both themes.
 */
import type { CSSProperties, ReactNode } from "react";
import { FS, FW, R, SP } from "@rukin/tokens";
import { useTheme } from "./theme";
import { Icon } from "./Icon";

export type EmptyStateProps = {
  title: string;
  description?: ReactNode;
  /** Illustration or icon node; a placeholder is shown if omitted. */
  icon?: ReactNode;
  /** Optional call-to-action, usually a Button. */
  action?: ReactNode;
  style?: CSSProperties;
};

export function EmptyState({ title, description, icon, action, style }: EmptyStateProps) {
  const { C } = useTheme();

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        gap: SP[3],
        padding: `${SP[8]}px ${SP[5]}px`,
        maxWidth: 360,
        margin: "0 auto",
        ...style,
      }}
    >
      <div
        style={{
          width: 64,
          height: 64,
          borderRadius: R.pill,
          // a card-coloured disc with the visible line: on canvas it was canvas-on-canvas
          // with a hairline, and read as a smudge (the owner, 23.09)
          background: C.card,
          border: `1px solid ${C.faintLine}`,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          color: C.muted,
        }}
      >
        {icon ?? <Icon name="image" size={30} strokeWidth={1.6} />}
      </div>
      <div style={{ fontSize: FS.lg, fontWeight: FW.bold, color: C.ink }}>{title}</div>
      {description && (
        <div style={{ fontSize: FS.sm, color: C.muted, lineHeight: 1.55 }}>{description}</div>
      )}
      {action && <div style={{ marginTop: SP[2] }}>{action}</div>}
    </div>
  );
}
