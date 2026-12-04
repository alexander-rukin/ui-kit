/**
 * Breadcrumbs - the trail of ancestor pages leading to the current one.
 *
 * Each item is { label, href?, onClick? }. All but the last render as muted
 * links (accent on hover/focus via state); the last is the current page - not
 * clickable, inked and semibold. A chevron-right glyph separates them. When the
 * trail is longer than `maxItems`, the middle collapses into a "…" that expands
 * on click, always keeping the first crumb and the last `tailCount`.
 *
 * <nav aria-label> + an ordered list; the current crumb carries aria-current.
 * Colours from the theme; sizing from tokens.
 */
import { Fragment, useState } from "react";
import type { CSSProperties } from "react";
import { FS, FW, R, SP } from "@rukin/tokens";
import { useTheme } from "./theme";
import { useHover } from "./useHover";
import { Icon } from "./Icon";
import { useKitT } from "./strings";

export type Crumb = {
  label: string;
  href?: string;
  onClick?: () => void;
};

export type BreadcrumbsProps = {
  items: Crumb[];
  /** Collapse the middle into "…" when there are more crumbs than this. Default 0 = never. */
  maxItems?: number;
  /** How many trailing crumbs to always keep visible when collapsed. Default 1. */
  tailCount?: number;
  style?: CSSProperties;
};

function CrumbLink({ item, current }: { item: Crumb; current: boolean }) {
  const { C } = useTheme();
  const [hover, setHover] = useState(false);
  const clickable = !current && (item.href || item.onClick);

  const common: CSSProperties = {
    fontSize: FS.sm,
    fontWeight: current ? FW.semibold : FW.medium,
    color: current ? C.ink : hover ? C.accentOnSoft : C.muted,
    whiteSpace: "nowrap",
  };

  if (current || !clickable) {
    return (
      <span aria-current={current ? "page" : undefined} style={common}>
        {item.label}
      </span>
    );
  }

  return (
    <a
      href={item.href ?? "#"}
      onClick={(e) => {
        if (item.onClick) {
          e.preventDefault();
          item.onClick();
        }
      }}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      style={{
        ...common,
        textDecoration: hover ? "underline" : "none",
        textUnderlineOffset: 2,
        cursor: "pointer",
      }}
    >
      {item.label}
    </a>
  );
}

export function Breadcrumbs({ items, maxItems = 0, tailCount = 1, style }: BreadcrumbsProps) {
  const t = useKitT();
  const { C } = useTheme();
  const more = useHover();
  const [expanded, setExpanded] = useState(false);

  const collapse = maxItems > 0 && items.length > maxItems && !expanded && items.length > tailCount + 1;

  // Build the visible sequence: either everything, or [first, ellipsis, ...tail].
  type Node = { kind: "crumb"; item: Crumb; index: number } | { kind: "ellipsis" };
  let nodes: Node[];
  if (collapse) {
    const tail = items.slice(items.length - tailCount).map((item, i) => ({
      kind: "crumb" as const,
      item,
      index: items.length - tailCount + i,
    }));
    nodes = [{ kind: "crumb", item: items[0]!, index: 0 }, { kind: "ellipsis" }, ...tail];
  } else {
    nodes = items.map((item, i) => ({ kind: "crumb", item, index: i }));
  }

  const sep = (
    <Icon name="chevron-right" size={14} color={C.muted} strokeWidth={2} style={{ margin: `0 ${SP[1]}px` }} />
  );

  return (
    <nav aria-label={t("breadcrumbs")} style={style}>
      <ol
        style={{
          display: "flex",
          alignItems: "center",
          flexWrap: "wrap",
          listStyle: "none",
          margin: 0,
          padding: 0,
        }}
      >
        {nodes.map((n, i) => (
          <Fragment key={n.kind === "crumb" ? `c${n.index}` : "ellipsis"}>
            {i > 0 && <li aria-hidden style={{ display: "inline-flex" }}>{sep}</li>}
            <li style={{ display: "inline-flex", alignItems: "center" }}>
              {n.kind === "ellipsis" ? (
                <button
                  type="button"
                  aria-label={t("showHidden")}
                  onClick={() => setExpanded(true)}
                  {...more.hoverProps}
                  style={{
                    border: "none",
                    borderRadius: R.sm,
                    background: more.hover ? C.hover : "none",
                    padding: `0 ${SP[1]}px`,
                    cursor: "pointer",
                    color: more.hover ? C.ink : C.muted,
                    transition: "background .12s, color .12s",
                    fontFamily: "inherit",
                    display: "inline-flex",
                  }}
                >
                  <Icon name="more-horizontal" size={16} />
                </button>
              ) : (
                <CrumbLink item={n.item} current={n.index === items.length - 1} />
              )}
            </li>
          </Fragment>
        ))}
      </ol>
    </nav>
  );
}
