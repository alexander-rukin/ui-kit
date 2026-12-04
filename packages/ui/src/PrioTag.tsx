/**
 * PrioTag - priority label with a coloured dot. Colour = meaning (priority),
 * per the canon PRIO map. Verbatim from the design reference.
 */
import { FS, FW, R, SP } from "@rukin/tokens";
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
        gap: SP[1],
        fontSize: FS.xs,
        fontWeight: FW.semibold,
        color: pr.fg,
        lineHeight: 1,
      }}
    >
      <span style={{ width: 6, height: 6, borderRadius: R.pill, background: pr.dot }} />
      {/* The label, not the dot, gives the tag its baseline. A flex container
          takes its baseline from the FIRST item unless one asks for baseline
          alignment; the first item here is the dot, whose baseline is its
          bottom edge - so in running text and in a table cell the tag sat 1px
          below the text beside it (measured in the Table demo, 03.12.2026). */}
      <span style={{ alignSelf: "baseline" }}>{pr.label}</span>
    </span>
  );
}
