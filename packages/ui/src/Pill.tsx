/**
 * Pill - the base rounded label/chip primitive.
 * Verbatim from the canon Pill of the design reference. Tag and Chip build on it.
 */
import type { ReactNode } from "react";
import { FS, FW, R } from "@rukin/tokens";
import { moreReadable } from "./color";
import { useTheme } from "./theme";

export type PillProps = {
  children: ReactNode;
  /** Resting background. */
  bg: string;
  /** Resting text colour (also the active background). */
  fg: string;
  onClick?: () => void;
  /** Active state inverts: fg becomes the background, the text takes whichever of surface and ink reads on it. */
  active?: boolean;
};

export function Pill({ children, bg, fg, onClick, active }: PillProps) {
  const { C } = useTheme();
  return (
    <span
      onClick={onClick}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 5,
        background: active ? fg : bg,
        // Not a fixed white: `fg` is usually a theme text colour, dark in the
        // light theme and LIGHT in the dark one, where white on it was 3.25:1.
        // The surface colour is its opposite there - but a caller may pass a
        // fixed `fg` too, so the text is whichever of surface and ink reads
        // better on the `fg` actually given.
        color: active ? moreReadable(fg, C.card ?? "", C.ink ?? "") : fg,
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
