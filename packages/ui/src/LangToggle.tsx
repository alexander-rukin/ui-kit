/**
 * LangToggle - the RU/EN button next to the theme toggle. It shows the language a
 * press will switch TO (like the sun in the dark theme), otherwise the button reads
 * as "you are here". The language itself is kept by the app (useLangPref), the component
 * only draws.
 */
import { FS, FW } from "@rukin/tokens";
import { Button } from "./Button";
import type { Lang } from "./i18n";
import { useKitT } from "./strings";

export type LangToggleProps = {
  lang: Lang;
  onToggle: () => void;
  title?: string;
};

export function LangToggle({ lang, onToggle, title }: LangToggleProps) {
  const t = useKitT();
  const next = lang === "ru" ? "EN" : "RU";
  return (
    <Button
      variant="icon"
      tone="surface"
      onClick={onToggle}
      title={title ?? t("switchLang")}
    >
      <span style={{ fontSize: FS.xs, fontWeight: FW.semibold, letterSpacing: "0.02em" }}>{next}</span>
    </Button>
  );
}
