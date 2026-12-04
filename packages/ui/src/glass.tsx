/**
 * Glass - the translucent surface of everything that floats above the page:
 * menus, option lists, popovers, toasts, sheets, dialogs, the sticky header.
 * Cards, rows and fields stay solid.
 *
 * Two ways to apply it:
 *  - <GlassLayer> is a separate layer behind the content. The default choice:
 *    an element with its own `backdrop-filter` traps `position: fixed` children
 *    and cuts nested glass (a submenu, a menu in the header) off from the page,
 *    so that glass would have nothing to blur. The parent needs a `position`
 *    and a `z-index` - the layer sits at -1 inside it.
 *  - glassSurface() paints the element itself. For panels that scroll their own
 *    content: an absolute layer would scroll away with it.
 */
import type { CSSProperties } from "react";
import { useTheme } from "./theme";
import type { Theme } from "./theme";

export type GlassKind = "panel" | "sheet" | "bar";

export function glassSurface({ GLASS }: Pick<Theme, "GLASS">, kind: GlassKind = "panel"): CSSProperties {
  const fill = kind === "bar" ? GLASS.barFill : kind === "sheet" ? GLASS.sheetFill : GLASS.fill;
  const shadow = kind === "bar" ? undefined : kind === "sheet" ? GLASS.rim : `${GLASS.rim}, ${GLASS.drop}`;
  return {
    background: fill,
    backdropFilter: GLASS.filter,
    WebkitBackdropFilter: GLASS.filter,
    ...(shadow ? { boxShadow: shadow } : null),
  };
}

export function GlassLayer({ kind = "panel" }: { kind?: GlassKind }) {
  const theme = useTheme();
  return (
    <div
      aria-hidden
      style={{
        position: "absolute",
        inset: 0,
        zIndex: -1,
        borderRadius: "inherit",
        pointerEvents: "none",
        ...glassSurface(theme, kind),
      }}
    />
  );
}
