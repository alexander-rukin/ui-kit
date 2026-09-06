/**
 * Popover - a floating panel anchored to a trigger, richer than a Tooltip.
 *
 * Unlike Tooltip (a short non-interactive label), a Popover holds arbitrary
 * content - text, buttons, a little form. `trigger="click"` (default) toggles it
 * on click and closes on outside pointerdown / Esc; `trigger="hover"` shows it
 * while the pointer is over trigger-or-panel. `placement` picks the side
 * (top/bottom/left/right); the positional logic mirrors Tooltip. An optional
 * arrow points back at the trigger.
 *
 * role="dialog" on the panel, aria-haspopup/expanded on the trigger. Colours
 * from the theme; radii/spacing from tokens; both themes.
 */
import { useEffect, useId, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { R, SP } from "@rukin/tokens";
import { useTheme } from "./theme";
import type { Theme } from "./theme";

/**
 * Opacity-only entrance. The shared popIn keyframe also animates `transform`
 * (ending at `transform: none`), which would clobber the inline translateX/Y
 * centering - the panel would sit shifted to one side during the animation and
 * snap to centre when it ends. Fading only leaves the centering transform in
 * place, so the panel is correctly positioned from the first frame.
 */
const POP_ANIM = "kitPopoverIn";
const popKeyframes = `@keyframes ${POP_ANIM}{from{opacity:0}to{opacity:1}}`;

export type PopoverPlacement = "top" | "bottom" | "left" | "right";

export type PopoverProps = {
  content: ReactNode;
  children: ReactNode;
  placement?: PopoverPlacement;
  /** click (default) toggles + outside-close; hover shows while pointed at. */
  trigger?: "click" | "hover";
  /** Draw a small arrow pointing at the trigger. Default true. */
  arrow?: boolean;
  /** Panel width in px. Default 260. */
  width?: number;
  style?: CSSProperties;
};

const GAP = 10;

function panelPosition(p: PopoverPlacement): CSSProperties {
  switch (p) {
    case "bottom":
      return { top: `calc(100% + ${GAP}px)`, left: "50%", transform: "translateX(-50%)" };
    case "left":
      return { right: `calc(100% + ${GAP}px)`, top: "50%", transform: "translateY(-50%)" };
    case "right":
      return { left: `calc(100% + ${GAP}px)`, top: "50%", transform: "translateY(-50%)" };
    case "top":
    default:
      return { bottom: `calc(100% + ${GAP}px)`, left: "50%", transform: "translateX(-50%)" };
  }
}

function arrowStyle(p: PopoverPlacement, C: Theme["C"]): CSSProperties {
  const size = 9;
  const box: CSSProperties = {
    position: "absolute",
    width: size,
    height: size,
    background: C.card,
    transform: "rotate(45deg)",
    borderRight: `1px solid ${C.hairline}`,
    borderBottom: `1px solid ${C.hairline}`,
  };
  switch (p) {
    case "bottom":
      return { ...box, top: -size / 2, left: "50%", marginLeft: -size / 2, borderRight: "none", borderBottom: "none", borderLeft: `1px solid ${C.hairline}`, borderTop: `1px solid ${C.hairline}` };
    case "left":
      return { ...box, right: -size / 2, top: "50%", marginTop: -size / 2, borderBottom: "none", borderLeft: "none", borderRight: `1px solid ${C.hairline}`, borderTop: `1px solid ${C.hairline}` };
    case "right":
      return { ...box, left: -size / 2, top: "50%", marginTop: -size / 2, borderRight: "none", borderTop: "none", borderLeft: `1px solid ${C.hairline}`, borderBottom: `1px solid ${C.hairline}` };
    case "top":
    default:
      return { ...box, bottom: -size / 2, left: "50%", marginLeft: -size / 2 };
  }
}

export function Popover({
  content,
  children,
  placement = "bottom",
  trigger = "click",
  arrow = true,
  width = 260,
  style,
}: PopoverProps) {
  const { C } = useTheme();
  const id = useId();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open || trigger !== "click") return;
    const onDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, trigger]);

  const hoverProps =
    trigger === "hover"
      ? { onPointerEnter: () => setOpen(true), onPointerLeave: () => setOpen(false) }
      : {};

  return (
    <span ref={rootRef} style={{ position: "relative", display: "inline-flex", ...style }} {...hoverProps}>
      <span
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={trigger === "click" ? () => setOpen((o) => !o) : undefined}
        style={{ display: "inline-flex", cursor: trigger === "click" ? "pointer" : undefined }}
      >
        {children}
      </span>
      {open && (
        <div
          id={id}
          role="dialog"
          style={{
            position: "absolute",
            zIndex: 950,
            ...panelPosition(placement),
            width,
            maxWidth: "calc(100vw - 24px)",
            background: C.card,
            border: `1px solid ${C.hairline}`,
            borderRadius: R.md,
            boxShadow: "0 12px 32px rgba(0,0,0,.18)",
            padding: SP[4],
            animation: `${POP_ANIM} .14s ease`,
          }}
        >
          <style>{popKeyframes}</style>
          {arrow && <span style={arrowStyle(placement, C)} />}
          {content}
        </div>
      )}
    </span>
  );
}
