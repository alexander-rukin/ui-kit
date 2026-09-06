/**
 * Pill - the base rounded label/chip primitive.
 * The base pill of the kit. Tag and Chip build on it.
 */
import type { ReactNode } from "react";
import { FS, FW, R } from "@rukin/tokens";

export type PillProps = {
  children: ReactNode;
  /** Resting background. */
  bg: string;
  /** Resting text colour (also the active background). */
  fg: string;
  onClick?: () => void;
  /** Active state inverts to fg background + white text. */
  active?: boolean;
};

export function Pill({ children, bg, fg, onClick, active }: PillProps) {
  return (
    <span
      onClick={onClick}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 5,
        background: active ? fg : bg,
        color: active ? "#fff" : fg,
        fontSize: FS.xs,
        fontWeight: FW.semibold,
        lineHeight: 1,
        padding: "5px 10px",
        borderRadius: R.pill,
        cursor: onClick ? "pointer" : "default",
        transition: "all .2s",
        whiteSpace: "nowrap",
      }}
    >
      {children}
    </span>
  );
}
