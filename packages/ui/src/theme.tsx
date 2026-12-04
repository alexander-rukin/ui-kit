/**
 * Theme context for the UI kit.
 *
 * Wraps the framework-agnostic makeTheme() from @rukin/tokens in a React
 * context, mirroring the ThemeCtx / useTheme pair from the canonical reference
 * (the design reference). Components read theme-dependent
 * colours (C, PRIO, STATUS, AUTHORS, TAG_STYLE) through useTheme(); nothing is
 * hardcoded here - values come from the tokens package.
 */
import { createContext, useContext } from "react";
import type { ReactNode } from "react";
import { makeTheme } from "@rukin/tokens";

export type Theme = ReturnType<typeof makeTheme>;

const ThemeCtx = createContext<Theme>(makeTheme(false));

export function ThemeProvider({
  dark = false,
  children,
}: {
  dark?: boolean;
  children: ReactNode;
}) {
  const theme = makeTheme(dark);
  // One focus ring for everything that takes keyboard focus, instead of the
  // browser's own (it differs between engines and ignores the theme). Zero
  // specificity through :where(), so a control that draws its own ring and
  // sets `outline: none` inline (the fields) still wins.
  // The rule is global: with two providers of different themes on one page
  // the later one sets the ring colour for both (two steps of the same blue).
  const ring = `:where(a,button,input,select,textarea,summary,[tabindex],[contenteditable]):focus-visible{outline:2px solid ${theme.C.focusRing};outline-offset:2px}`;
  // Browsers give form controls the system font instead of the page's: every
  // Button and Chip stood in SF next to text in the kit font.
  const font = ":where(button,input,select,textarea){font-family:inherit}";
  return (
    <ThemeCtx.Provider value={theme}>
      <style>{ring + font}</style>
      {children}
    </ThemeCtx.Provider>
  );
}

export const useTheme = (): Theme => useContext(ThemeCtx);

export { ThemeCtx };
