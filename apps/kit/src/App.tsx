/**
 * App - the showcase shell.
 *
 * Left: sticky sidebar with grouped tabs (Foundation / Forms / Data ...).
 * Right: the selected section (live components + doc + connect snippet).
 * Top-right: light/dark toggle - it swaps the ThemeProvider mode, so every real
 * component and the shell itself re-theme from the same tokens.
 */
import { useEffect, useState } from "react";
import { Button, ThemeProvider, ToastProvider, useTheme, FS, FW, R, SP, FONT } from "@rukin/ui";
import { SECTIONS } from "./sections";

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

/* ── Theme preference (localStorage + prefers-color-scheme) ─────────────────── */
const THEME_KEY = "ui-kit-theme";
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
}
function useThemePref(): [boolean, () => void] {
  const [pref, setPref] = useState<Pref>(() => readPref());
  const toggle = () => {
    const next: Pref = isDark(pref) ? "light" : "dark";
    writePref(next);
    setPref(next);
  };
  return [isDark(pref), toggle];
}

export function App() {
  const [dark, onToggle] = useThemePref();
  return (
    <ThemeProvider dark={dark}>
      <ToastProvider>
        <Shell dark={dark} onToggle={onToggle} />
      </ToastProvider>
    </ThemeProvider>
  );
}

function Shell({ dark, onToggle }: { dark: boolean; onToggle: () => void }) {
  const { C } = useTheme();
  // Paint the page background with the theme so the area outside the shell (and
  // the browser's overscroll area) matches instead of staying white in dark mode.
  useEffect(() => {
    const bg = C.appBg;
    if (!bg) return;
    document.documentElement.style.background = bg;
  }, [C.appBg]);
  const [activeId, setActiveId] = useState(SECTIONS[0]!.items[0]!.id);
  const isMobile = useMediaQuery("(max-width: 860px)");
  const [menuOpen, setMenuOpen] = useState(false);

  const active =
    SECTIONS.flatMap((g) => g.items).find((s) => s.id === activeId) ??
    SECTIONS[0]!.items[0]!;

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
        borderRight: `1px solid ${C.hairline}`,
        background: C.card,
        overflowY: "auto",
        boxSizing: "border-box",
        padding: `${SP[5]}px ${SP[3]}px`,
      }
    : {
        width: 248,
        flexShrink: 0,
        borderRight: `1px solid ${C.hairline}`,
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
  };

  // The theme toggle is the kit's own icon button, so the showcase shell is
  // Button variant="icon" tone="surface" (card + shadow + hairline, 38px circle).
  // Icon-only, no text - matches the toggle on the live pages.
  const themeBtn = (
    <Button variant="icon" tone="surface" onClick={onToggle} title="Theme">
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
              <div style={{ fontSize: FS.lg, fontWeight: FW.heavy, color: C.ink }}>UI kit</div>
              <div style={{ fontSize: FS.sm, color: C.muted, marginTop: 2 }}>component library</div>
            </div>
            {isMobile && (
              <button
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                style={{
                  border: "none",
                  background: "transparent",
                  color: C.muted,
                  fontSize: 26,
                  lineHeight: 1,
                  cursor: "pointer",
                  padding: 4,
                }}
              >
                ×
              </button>
            )}
          </div>

          {SECTIONS.map((g) => (
            <div key={g.group} style={{ marginBottom: SP[5] }}>
              <div
                style={{
                  fontSize: FS.xs,
                  fontWeight: FW.medium,
                  letterSpacing: ".08em",
                  textTransform: "uppercase",
                  color: C.muted,
                  opacity: 0.75,
                  padding: `0 ${SP[3]}px`,
                  marginBottom: SP[2],
                }}
              >
                {g.group}
              </div>
              {g.items.map((s) => {
                const on = s.id === activeId;
                return (
                  <button
                    key={s.id}
                    onClick={() => pick(s.id)}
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
                      background: on ? C.accentSoft : "transparent",
                      color: on ? C.accent : C.body,
                      cursor: "pointer",
                      transition: "all .15s",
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
            borderBottom: `1px solid ${C.hairline}`,
            position: "sticky",
            top: 0,
            background: `${C.appBg}ee`,
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            zIndex: 5,
          }}
        >
          {/* Title of the active section. On mobile the whole title (icon + text)
              is tappable and opens the off-canvas menu. On desktop the sidebar is
              always visible, so the title is just an h1. */}
          {isMobile ? (
            <button
              onClick={() => setMenuOpen(true)}
              title="Open menu"
              aria-label="Open menu"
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
          {/* Only the theme button on the right (the menu opens from the title). */}
          <div style={{ display: "flex", alignItems: "center", flexShrink: 0 }}>
            {themeBtn}
          </div>
        </header>

        <div
          style={{
            padding: isMobile ? `${SP[5]}px ${SP[4]}px 96px` : `${SP[7]}px ${SP[7]}px 96px`,
          }}
        >
          {active.render()}
        </div>
      </main>
    </div>
  );
}
