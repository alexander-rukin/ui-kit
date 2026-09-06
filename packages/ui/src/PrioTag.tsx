/**
 * PrioTag - priority label with a coloured dot. Colour = meaning (priority),
 * from the theme's PRIO map.
 */
import { FS, FW, R } from "@rukin/tokens";
import { useTheme } from "./theme";

export type Priority = "high" | "med" | "low";

export function PrioTag({ p }: { p: Priority }) {
  const { PRIO } = useTheme();
  const pr = PRIO[p];
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 5,
        fontSize: FS.xs,
        fontWeight: FW.semibold,
        color: pr.fg,
        lineHeight: 1,
      }}
    >
      <span style={{ width: 6, height: 6, borderRadius: R.pill, background: pr.dot }} />
      {pr.label}
    </span>
  );
}
