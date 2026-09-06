/**
 * Theme context for the UI kit.
 *
 * Wraps the framework-agnostic makeTheme() from @rukin/tokens in a React
 * context. Components read theme-dependent colours (C, PRIO, STATUS, AUTHORS,
 * TAG_STYLE) through useTheme(); nothing is hardcoded here - the values come
 * from the tokens package.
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
  return <ThemeCtx.Provider value={makeTheme(dark)}>{children}</ThemeCtx.Provider>;
}

export const useTheme = (): Theme => useContext(ThemeCtx);

export { ThemeCtx };
