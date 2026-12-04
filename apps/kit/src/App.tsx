/**
 * App - the showcase shell.
 *
 * Left: sticky sidebar with grouped tabs (Foundation / Forms / Data ...).
 * Right: the selected section (live components + doc + connect snippet).
 * Top-right: light/dark toggle - it swaps the ThemeProvider mode, so every real
 * component and the shell itself re-theme from the same tokens.
 */
import { Fragment, useEffect, useState } from "react";
import {
  Button, Icon, LangProvider, LangToggle, SearchInput, ThemeProvider, ToastProvider, useLangPref, useTheme,
  FS, FW, R, SP, FONT,
} from "@rukin/ui";
import type { Lang } from "@rukin/ui";
import { SECTIONS } from "./sections";
import { DEFAULT_LANG, setShowcaseLang, tr } from "./i18n";

/** JS media-query hook - inline styles can't do @media, so we branch on viewport. */
function useMediaQuery(query: string): boolean {
  const [match, setMatch] = useState(
    () => typeof window !== "undefined" && window.matchMedia(query).matches,
  );
  useEffect(() => {
    const mql = window.matchMedia(query);
    const on = () => setMatch(mql.matches);
    on();
    mql.addEventListener("change", on);
    return () => mql.removeEventListener("change", on);
  }, [query]);
  return match;
}

/* ── Telegram WebApp + global theme (ft-theme-pref + CloudStorage) ───────────── */
type TG = {
  ready?: () => void;
  expand?: () => void;
  colorScheme?: "light" | "dark";
  setHeaderColor?: (color: string) => void;
  setBackgroundColor?: (color: string) => void;
  BackButton?: { show: () => void; hide: () => void; onClick: (cb: () => void) => void; offClick: (cb: () => void) => void };
  CloudStorage?: {
    getItem: (k: string, cb: (err: unknown, v?: string) => void) => void;
    setItem: (k: string, v: string, cb?: (err: unknown, ok?: boolean) => void) => void;
  };
};
function tgApp(): TG | undefined {
  return (window as unknown as { Telegram?: { WebApp?: TG } }).Telegram?.WebApp;
}
const THEME_KEY = "ft-theme-pref";
type Pref = "system" | "light" | "dark";
function readPref(): Pref {
  try {
    const v = localStorage.getItem(THEME_KEY);
    if (v === "light" || v === "dark" || v === "system") return v;
  } catch {
    /* ignore */
  }
  return "system";
}
function systemDark(): boolean {
  const tg = tgApp();
  if (tg && tg.colorScheme) return tg.colorScheme === "dark";
  try {
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  } catch {
    return false;
  }
}
function isDark(p: Pref): boolean {
  return p === "system" ? systemDark() : p === "dark";
}
function writePref(p: Pref): void {
  try {
    localStorage.setItem(THEME_KEY, p);
  } catch {
    /* ignore */
  }
  try {
    tgApp()?.CloudStorage?.setItem(THEME_KEY, p, () => {});
  } catch {
    /* ignore */
  }
}
function useThemePref(): [boolean, () => void] {
  const [pref, setPref] = useState<Pref>(() => readPref());
  useEffect(() => {
    try {
      tgApp()?.CloudStorage?.getItem(THEME_KEY, (err, val) => {
        if (err) return;
        if (val === "light" || val === "dark" || val === "system") {
          try {
            localStorage.setItem(THEME_KEY, val);
          } catch {
            /* ignore */
          }
          setPref(val);
        }
      });
    } catch {
      /* ignore */
    }
  }, []);
  const toggle = () => {
    const next: Pref = isDark(pref) ? "light" : "dark";
    writePref(next);
    setPref(next);
  };
  return [isDark(pref), toggle];
}

/** The section named in the address (`/#button`), or the first one. */
function sectionFromHash(): string {
  const all = SECTIONS().flatMap((g) => g.items);
  const id = window.location.hash.slice(1).toLowerCase();
  return (all.find((s) => s.id === id) ?? all[0]!).id;
}

export function App() {
  const [dark, onToggle] = useThemePref();
  // The stored choice wins; a first visit starts in the build's default language.
  const [lang, , onLang] = useLangPref(DEFAULT_LANG);
  // Before anything below renders: tr() reads this.
  setShowcaseLang(lang);
  useEffect(() => {
    const tg = tgApp();
    try {
      tg?.ready?.();
      tg?.expand?.();
    } catch {
      /* ignore */
    }
    // A sub-page of the host app: BackButton is always shown and leads back to it.
    const bb = tg?.BackButton;
    if (!bb) return;
    const cb = () => {
      window.location.href = "/";
    };
    bb.onClick(cb);
    bb.show();
    return () => {
      try {
        bb.offClick(cb);
        bb.hide();
      } catch {
        /* ignore */
      }
    };
  }, []);
  return (
    <ThemeProvider dark={dark}>
      <LangProvider lang={lang}>
        <ToastProvider>
          <Shell dark={dark} onToggle={onToggle} lang={lang} onLang={onLang} />
        </ToastProvider>
      </LangProvider>
    </ThemeProvider>
  );
}

function Shell({
  dark,
  onToggle,
  lang,
  onLang,
}: {
  dark: boolean;
  onToggle: () => void;
  lang: Lang;
  onLang: () => void;
}) {
  const { C } = useTheme();
  // Match Telegram's native header to the theme (otherwise it stays black on a light one).
  useEffect(() => {
    const tg = tgApp();
    const bg = C.appBg;
    if (!bg) return;
    try {
      tg?.setHeaderColor?.(bg);
      tg?.setBackgroundColor?.(bg);
    } catch {
      /* ignore */
    }
  }, [C.appBg]);
  const [activeId, setActiveId] = useState(sectionFromHash);
  // Back, forward and an address edited by hand.
  useEffect(() => {
    const sync = () => setActiveId(sectionFromHash());
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  const isMobile = useMediaQuery("(max-width: 860px)");
  const [menuOpen, setMenuOpen] = useState(false);
  const [hotId, setHotId] = useState<string | null>(null);
  // Sidebar filter: case-insensitive match on the section label.
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const groups = q
    ? SECTIONS().map((g) => ({ ...g, items: g.items.filter((s) => s.label.toLowerCase().includes(q)) })).filter(
        (g) => g.items.length > 0,
      )
    : SECTIONS();

  const active =
    SECTIONS().flatMap((g) => g.items).find((s) => s.id === activeId) ??
    SECTIONS()[0]!.items[0]!;

  // On mobile the sidebar is an off-canvas drawer; on desktop it's in-flow sticky.
  const drawerOpen = !isMobile || menuOpen;
  const aside: React.CSSProperties = isMobile
    ? {
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 40,
        width: "82vw",
        maxWidth: 300,
        height: "100vh",
        transform: menuOpen ? "translateX(0)" : "translateX(-100%)",
        transition: "transform .22s ease",
        boxShadow: menuOpen ? "0 0 40px rgba(0,0,0,.28)" : "none",
        borderRight: `1px solid ${C.faintLine}`,
        background: C.card,
        overflowY: "auto",
        boxSizing: "border-box",
        padding: `${SP[5]}px ${SP[3]}px`,
      }
    : {
        width: 248,
        flexShrink: 0,
        borderRight: `1px solid ${C.faintLine}`,
        background: C.card,
        position: "sticky",
        top: 0,
        alignSelf: "flex-start",
        height: "100vh",
        overflowY: "auto",
        boxSizing: "border-box",
        padding: `${SP[5]}px ${SP[3]}px`,
      };

  const pick = (id: string) => {
    setActiveId(id);
    setMenuOpen(false);
    // A link to the component. Inside Telegram the hash carries its launch data.
    if (id !== activeId && !window.location.hash.startsWith("#tgWebApp")) {
      window.history.pushState(null, "", `#${id}`);
    }
  };

  // Canonical theme toggle = the tasks Header iconBtn, encoded as the kit's own
  // Button variant="icon" tone="surface" (card + shadow + hairline, 38px circle).
  // Icon-only, no text - matches the toggle on the live pages.
  const themeBtn = (
    <Button variant="icon" tone="surface" onClick={onToggle} title={tr("Theme")}>
      {dark ? (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="2" strokeLinecap="round">
          <circle cx="12" cy="12" r="4.5" />
          <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
        </svg>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z" />
        </svg>
      )}
    </Button>
  );

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: C.appBg,
        fontFamily: FONT.sans,
        color: C.ink,
      }}
    >
      {/* Backdrop under the mobile drawer */}
      {isMobile && menuOpen && (
        <div
          onClick={() => setMenuOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 30,
            background: "rgba(0,0,0,.42)",
          }}
        />
      )}

      {/* Sidebar (drawer on mobile) */}
      {drawerOpen && (
        <aside style={aside}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: `0 ${SP[3]}px`,
              marginBottom: SP[6],
            }}
          >
            <div>
              <div style={{ fontSize: FS.lg, fontWeight: FW.heavy, color: C.ink }}>UI-Kit</div>
              <div style={{ fontSize: FS.sm, color: C.muted, marginTop: 2 }}>component library</div>
            </div>
            {isMobile && (
              <button
                onClick={() => setMenuOpen(false)}
                aria-label={tr("Close menu")}
                style={{
                  // A square box with the kit glyph: the text "×" sat off
                  // centre by its font metrics. 16 in 32, both even.
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 32,
                  height: 32,
                  padding: 0,
                  border: "none",
                  borderRadius: R.pill,
                  background: "transparent",
                  color: C.muted,
                  cursor: "pointer",
                }}
              >
                <Icon name="x" size={16} strokeWidth={2} />
              </button>
            )}
          </div>

          <SearchInput
            value={query}
            onChange={setQuery}
            onSearch={() => {
              const first = groups[0]?.items[0];
              if (first) pick(first.id);
            }}
            placeholder={tr("Find a component")}
            style={{ margin: `0 ${SP[1]}px ${SP[5]}px` }}
          />
          {groups.length === 0 && (
            <div style={{ fontSize: FS.sm, color: C.muted, padding: `0 ${SP[3]}px` }}>{tr("No matches")}</div>
          )}
          {groups.map((g) => (
            <div key={g.group} style={{ marginBottom: SP[5] }}>
              <div
                style={{
                  fontSize: FS.xs,
                  fontWeight: FW.medium,
                  letterSpacing: ".08em",
                  textTransform: "uppercase",
                  color: C.muted,
                  padding: `0 ${SP[3]}px`,
                  marginBottom: SP[2],
                }}
              >
                {g.group}
              </div>
              {g.items.map((s) => {
                const on = s.id === activeId;
                const hot = hotId === s.id && !on;
                return (
                  <button
                    key={s.id}
                    onClick={() => pick(s.id)}
                    onPointerEnter={() => setHotId(s.id)}
                    onPointerLeave={() => setHotId((h) => (h === s.id ? null : h))}
                    style={{
                      display: "block",
                      width: "100%",
                      textAlign: "left",
                      border: "none",
                      borderRadius: R.sm,
                      padding: `10px ${SP[3]}px`,
                      marginBottom: 2,
                      fontSize: FS.base,
                      fontWeight: on ? FW.semibold : FW.medium,
                      fontFamily: "inherit",
                      // Selected = accentSoft with its paired text colour
                      // (accent on it is 4.1:1); under the pointer = hover
                      // with ink.
                      background: on ? C.accentSoft : hot ? C.hover : "transparent",
                      color: on ? C.accentOnSoft : hot ? C.ink : C.body,
                      cursor: "pointer",
                      transition: "background .15s, color .15s",
                    }}
                  >
                    {s.label}
                  </button>
                );
              })}
            </div>
          ))}
        </aside>
      )}

      {/* Main */}
      <main style={{ flex: 1, minWidth: 0 }}>
        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: SP[3],
            padding: isMobile ? `${SP[3]}px ${SP[4]}px` : `${SP[4]}px ${SP[7]}px`,
            borderBottom: `1px solid ${C.faintLine}`,
            position: "sticky",
            top: 0,
            background: `${C.appBg}ee`,
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            // above the AppHeader demos, which stick at 5
            zIndex: 6,
          }}
        >
          {/* Title of the active section. On mobile the whole title (icon + text)
              is clickable and opens the off-canvas menu. On desktop the sidebar is
              always visible - the title is a plain h1. */}
          {isMobile ? (
            <button
              onClick={() => setMenuOpen(true)}
              title={tr("Open menu")}
              aria-label={tr("Open menu")}
              style={{
                display: "flex",
                alignItems: "center",
                gap: SP[2],
                border: "none",
                background: "transparent",
                padding: 0,
                margin: 0,
                minWidth: 0,
                cursor: "pointer",
                color: C.ink,
                fontFamily: "inherit",
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="2" strokeLinecap="round" style={{ flexShrink: 0 }}>
                <path d="M3 6h18M3 12h18M3 18h18" />
              </svg>
              <span style={{
                fontSize: FS.xl,
                fontWeight: FW.heavy,
                minWidth: 0,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}>
                {active.label}
              </span>
            </button>
          ) : (
            <h1 style={{
              margin: 0,
              fontSize: FS.xl,
              fontWeight: FW.heavy,
              color: C.ink,
              minWidth: 0,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}>
              {active.label}
            </h1>
          )}
          {/* On the right: language and theme (the menu opens by a tap on the title). */}
          <div style={{ display: "flex", alignItems: "center", gap: SP[2], flexShrink: 0 }}>
            <LangToggle lang={lang} onToggle={onLang} />
            {themeBtn}
          </div>
        </header>

        <div
          style={{
            padding: isMobile ? `${SP[5]}px ${SP[4]}px 96px` : `${SP[7]}px ${SP[7]}px 96px`,
          }}
        >
          {/* A section remounts with the language: no demo keeps a state value from the other one. */}
          <Fragment key={lang}>{active.render()}</Fragment>
        </div>
      </main>
    </div>
  );
}
