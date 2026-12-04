/**
 * i18n for the mini apps of the host app: Russian is the working language, English is
 * for screenshots.
 *
 * WHY: the owner takes screenshots of the apps on a phone for posts, and the interface
 * in them must be English, not redrawn in Photoshop afterwards. So the language is
 * a switchable setting just like the theme, not a build flag.
 *
 * Storage deliberately mirrors the theme (useThemePref): the 'ft-lang-pref' key in
 * localStorage as a fast cache + Telegram CloudStorage as the source of truth
 * (localStorage in the iOS webview does not survive closing the mini app). The same
 * key is read by the vanilla lang.js script on the gated pages of the host app - the
 * domain is the same, so the language is shared across the whole host app.
 *
 * Interface strings live in a dictionary next to the screen (dict), content lives in
 * the data: the English variant goes into item.i18n.en, see pickLang().
 */
import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

export type Lang = "ru" | "en";
export const LANG_KEY = "ft-lang-pref";
/** The language of an app that has no stored choice and no LangProvider. */
export const DEFAULT_LANG: Lang = "en";

type CloudStorage = {
  getItem: (k: string, cb: (err: unknown, v?: string) => void) => void;
  setItem: (k: string, v: string, cb?: (err: unknown, ok?: boolean) => void) => void;
};
function cloud(): CloudStorage | undefined {
  return (window as unknown as { Telegram?: { WebApp?: { CloudStorage?: CloudStorage } } })
    .Telegram?.WebApp?.CloudStorage;
}

function readLang(fallback: Lang): Lang {
  try {
    const v = localStorage.getItem(LANG_KEY);
    if (v === "ru" || v === "en") return v;
  } catch {
    /* ignore */
  }
  return fallback;
}
function writeLang(l: Lang): void {
  try {
    localStorage.setItem(LANG_KEY, l);
  } catch {
    /* ignore */
  }
  try {
    cloud()?.setItem(LANG_KEY, l, () => {});
  } catch {
    /* ignore */
  }
}

/** The single owner of the language in an app: called once in the shell. */
export function useLangPref(fallback: Lang = DEFAULT_LANG): [Lang, (l: Lang) => void, () => void] {
  const [lang, setLang] = useState<Lang>(() => readLang(fallback));
  // The user has already switched the language themselves - a late CloudStorage reply
  // does not undo that choice (the reply is async and easily arrives after the tap).
  const touched = useRef(false);
  useEffect(() => {
    try {
      cloud()?.getItem(LANG_KEY, (err, val) => {
        if (err || touched.current) return;
        if (val === "ru" || val === "en") {
          try {
            localStorage.setItem(LANG_KEY, val);
          } catch {
            /* ignore */
          }
          setLang(val);
        }
      });
    } catch {
      /* ignore */
    }
  }, []);
  const set = (l: Lang) => {
    touched.current = true;
    if (l === lang) return;
    writeLang(l);
    setLang(l);
  };
  return [lang, set, () => set(lang === "ru" ? "en" : "ru")];
}

const LangCtx = createContext<Lang>(DEFAULT_LANG);

export function LangProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  useEffect(() => {
    document.documentElement.setAttribute("lang", lang);
  }, [lang]);
  return <LangCtx.Provider value={lang}>{children}</LangCtx.Provider>;
}

export const useLang = (): Lang => useContext(LangCtx);

export type Dict<K extends string> = Record<Lang, Record<K, string>>;

/**
 * Screen dictionary -> translation function. If a key is missing in English, the Russian
 * string is returned: an empty string on screen is worse than an untranslated one.
 */
export function useT<K extends string>(dict: Dict<K>): (key: K) => string {
  const lang = useLang();
  return (key: K) => {
    // An empty string is no translation: an invisible label is worse than a Russian one.
    const val = (dict[lang] ?? dict.ru)?.[key];
    if (val) return val;
    return dict.ru[key] || key;
  };
}

/** Content from data: the en variant lives in obj.i18n.en, otherwise Russian is shown. */
export function pickLang<T extends Record<string, unknown>>(
  obj: T | undefined,
  field: string,
  lang: Lang,
): string {
  if (!obj) return "";
  if (lang === "en") {
    const i18n = obj["i18n"] as { en?: Record<string, string> } | undefined;
    const en = i18n?.en?.[field];
    if (en) return en; // an empty translation = none, show the Russian one
  }
  const v = obj[field];
  return v == null ? "" : String(v);
}
