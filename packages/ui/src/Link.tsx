/**
 * Link - a text hyperlink in the accent colour.
 *
 * Underlines on hover / focus (driven by state, no pseudo-classes). `external`
 * appends the external-link glyph and sets target=_blank + rel=noopener. It can
 * be a real anchor (`href`) or a button-like link (`onClick`, rendered as an
 * <a role="button">-free plain anchor without href -> we use a <button> styled
 * as a link so keyboard/AT treat it as an action). `disabled` mutes it and drops
 * interaction. Colour from the theme; sizing inherits from surrounding text.
 */
import { useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { FW, SP } from "@rukin/tokens";
import { useTheme } from "./theme";
import { Icon } from "./Icon";

export type LinkProps = {
  children: ReactNode;
  /** Renders an <a href>. Omit + pass onClick for an action link (<button>). */
  href?: string;
  onClick?: () => void;
  /** Opens in a new tab (target=_blank rel=noopener) + trailing external glyph. */
  external?: boolean;
  disabled?: boolean;
  style?: CSSProperties;
};

export function Link({ children, href, onClick, external, disabled, style }: LinkProps) {
  const { C } = useTheme();
  const [active, setActive] = useState(false);

  const shared: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    gap: SP[1],
    fontFamily: "inherit",
    fontSize: "inherit",
    fontWeight: FW.semibold,
    // accentOnSoft, not accent: a link does not know its surface, and on the
    // app background accent text is 4.1:1 (the darker step is 4.9:1 there).
    color: disabled ? C.muted : C.accentOnSoft,
    textDecoration: active && !disabled ? "underline" : "none",
    textUnderlineOffset: 2,
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.6 : 1,
    background: "none",
    border: "none",
    padding: 0,
    ...style,
  };

  const on = disabled
    ? {}
    : {
        onPointerEnter: () => setActive(true),
        onPointerLeave: () => setActive(false),
        onFocus: () => setActive(true),
        onBlur: () => setActive(false),
      };

  const body = (
    <>
      {children}
      {external && <Icon name="external-link" size={16} strokeWidth={2.6} />}
    </>
  );

  if (href && !disabled) {
    return (
      <a
        href={href}
        onClick={onClick}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        style={shared}
        {...on}
      >
        {body}
      </a>
    );
  }

  return (
    <button type="button" disabled={disabled} onClick={onClick} style={shared} {...on}>
      {body}
    </button>
  );
}
