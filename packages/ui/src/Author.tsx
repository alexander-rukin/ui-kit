/**
 * Author - a person/agent byline with an optional timestamp.
 * People are monochrome; the single coloured exception is an agent (violet plus a
 * "◆" marker), carried by the theme's AUTHORS map. This is the kit's agent tag.
 *
 * `name` is the label shown to the reader, `kind` picks the style - so an app can
 * print any name it likes without adding a case to the kit.
 */
import { FS, FW } from "@rukin/tokens";
import { useTheme } from "./theme";

export type AuthorKind = "person" | "agent" | "system";

export function Author({ name, kind = "person", when }: { name: string; kind?: AuthorKind; when?: string }) {
  const { AUTHORS, C } = useTheme();
  const a = AUTHORS[kind] ?? AUTHORS.system;
  return (
    <span style={{ fontSize: FS.xs, fontWeight: FW.bold, color: a.fg }}>
      {a.mark}
      {name}
      {when && (
        <span style={{ color: C.muted, fontWeight: FW.medium }}> · {when}</span>
      )}
    </span>
  );
}
