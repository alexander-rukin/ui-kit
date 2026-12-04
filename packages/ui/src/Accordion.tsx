/**
 * Accordion - collapsible sections (spoilers).
 *
 * Each item is a { id, title, content } row: a header button toggles a region
 * open/closed, the chevron rotates, and the height animates. In "single" mode
 * (default) opening one closes the rest; "multiple" lets several stay open.
 * Controlled via `openIds` + `onOpenChange`, or uncontrolled via `defaultOpenIds`.
 *
 * The open/close height transition uses the grid-template-rows 0fr->1fr trick so
 * no height measuring is needed and it animates smoothly at any content size.
 * Accessibility: header is a real <button aria-expanded aria-controls>, the panel
 * is role="region" aria-labelledby the header. Colours from the theme, radii from
 * tokens; both themes.
 */
import { useId, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { FS, FW, R, SP } from "@rukin/tokens";
import { useTheme } from "./theme";
import { useHoverIndex } from "./useHover";
import { firstLineBox } from "./styles";
import { Icon } from "./Icon";

/** Line height of a header title; the chevron is centred on its first line. */
const TITLE_LINE = 1.35;

export type AccordionItem = {
  id: string;
  title: ReactNode;
  content: ReactNode;
  disabled?: boolean;
};

export type AccordionProps = {
  items: AccordionItem[];
  /** "single" (default) closes others on open; "multiple" allows many open. */
  mode?: "single" | "multiple";
  /** Controlled set of open ids. */
  openIds?: string[];
  onOpenChange?: (openIds: string[]) => void;
  /** Uncontrolled initial open ids. */
  defaultOpenIds?: string[];
  style?: CSSProperties;
};

export function Accordion({
  items,
  mode = "single",
  openIds,
  onOpenChange,
  defaultOpenIds = [],
  style,
}: AccordionProps) {
  const { C } = useTheme();
  const { hovered, hoverItem } = useHoverIndex();
  const baseId = useId();
  const [internal, setInternal] = useState<string[]>(defaultOpenIds);
  const controlled = openIds !== undefined;
  const open = controlled ? openIds! : internal;

  const toggle = (id: string) => {
    const isOpen = open.includes(id);
    let next: string[];
    if (mode === "multiple") {
      next = isOpen ? open.filter((x) => x !== id) : [...open, id];
    } else {
      next = isOpen ? [] : [id];
    }
    if (controlled) onOpenChange?.(next);
    else setInternal(next);
  };

  return (
    <div
      style={{
        // faintLine for the outline (hairline is left to the dividers inside):
        // at 1.15:1 the block had no edge on a card.
        border: `1px solid ${C.faintLine}`,
        borderRadius: R.md,
        background: C.card,
        overflow: "hidden",
        ...style,
      }}
    >
      {items.map((it, i) => {
        const isOpen = open.includes(it.id);
        const hId = `${baseId}-h-${it.id}`;
        const pId = `${baseId}-p-${it.id}`;
        return (
          <div
            key={it.id}
            style={{
              borderTop: i === 0 ? "none" : `1px solid ${C.hairline}`,
              // The whole section lights up, not just the header: on an open one
              // a lit header cut a band across the block. Only the header reacts
              // to the pointer, as only the header is clickable.
              background: hovered === i && !it.disabled ? C.hoverSoft : "transparent",
              transition: "background .12s",
            }}
          >
            <h3 style={{ margin: 0 }}>
              <button
                id={hId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={pId}
                disabled={it.disabled}
                onClick={() => !it.disabled && toggle(it.id)}
                {...hoverItem(i)}
                style={{
                  display: "flex",
                  // The chevron sits on the FIRST line of a title that wraps:
                  // it gets a box one text line tall and centres inside it.
                  alignItems: "flex-start",
                  justifyContent: "space-between",
                  gap: SP[3],
                  width: "100%",
                  textAlign: "left",
                  border: "none",
                  background: "transparent",
                  padding: `${SP[4]}px ${SP[4]}px`,
                  fontSize: FS.base,
                  lineHeight: TITLE_LINE,
                  fontWeight: FW.semibold,
                  fontFamily: "inherit",
                  color: it.disabled ? C.muted : C.ink,
                  cursor: it.disabled ? "not-allowed" : "pointer",
                  opacity: it.disabled ? 0.6 : 1,
                }}
              >
                <span style={{ minWidth: 0 }}>{it.title}</span>
                <span style={firstLineBox(TITLE_LINE)}>
                  <Icon
                    name="chevron-down"
                    size={18}
                    color={C.muted}
                    style={{
                      transform: isOpen ? "rotate(180deg)" : "none",
                      transition: "transform .22s ease",
                    }}
                  />
                </span>
              </button>
            </h3>
            <div
              id={pId}
              role="region"
              aria-labelledby={hId}
              style={{
                display: "grid",
                gridTemplateRows: isOpen ? "1fr" : "0fr",
                transition: "grid-template-rows .25s ease",
              }}
            >
              <div style={{ overflow: "hidden" }}>
                <div
                  style={{
                    padding: `0 ${SP[4]}px ${SP[4]}px`,
                    fontSize: FS.sm,
                    color: C.body,
                    lineHeight: 1.55,
                  }}
                >
                  {it.content}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
