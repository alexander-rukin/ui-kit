/**
 * Showcase texts in two languages.
 *
 * The source carries the English text: `tr("Save")`. Russian comes from the
 * dictionary in i18n.ru.ts, keyed by that English text, so a text that has no
 * translation yet simply stays English. The kit's own strings (placeholders,
 * aria-labels) are not here - the components translate those themselves through
 * the LangProvider the showcase is wrapped in.
 *
 * The current language is a module variable, set by App on every render, and
 * App remounts the content when it changes (`key={lang}`). That keeps `tr` a
 * plain function: it works in a component, in a callback and in demo data
 * alike, and no demo keeps a state value from the other language.
 */
import { DEFAULT_LANG as KIT_DEFAULT_LANG } from "@rukin/ui";
import type { Lang } from "@rukin/ui";
import { RU } from "./i18n.ru";

/**
 * The language of a first visit; a stored choice wins. A build may set it with
 * VITE_DEFAULT_LANG=en|ru, otherwise it is the kit's own default.
 */
const fromEnv: unknown = import.meta.env.VITE_DEFAULT_LANG;
export const DEFAULT_LANG: Lang = fromEnv === "en" || fromEnv === "ru" ? fromEnv : KIT_DEFAULT_LANG;

let current: Lang = DEFAULT_LANG;

export function setShowcaseLang(lang: Lang): void {
  current = lang;
}

/** The text in the current language. */
export function tr(en: string): string {
  return current === "ru" ? (RU[en] ?? en) : en;
}

/** `tr` for a text with values in it: `trf("Page {0} of {1}", [page, total])`. */
export function trf(en: string, values: readonly (string | number)[]): string {
  return tr(en).replace(/\{(\d+)\}/g, (m, i: string) => {
    const v = values[Number(i)];
    return v === undefined ? m : String(v);
  });
}

/**
 * Demo data that lives at module level and holds texts. The data is built on
 * first use in each language and then reused, so its identity is stable while
 * the language stays the same.
 */
export function perLang<T>(make: () => T): () => T {
  const cache = new Map<Lang, T>();
  return () => {
    if (!cache.has(current)) cache.set(current, make());
    return cache.get(current) as T;
  };
}
