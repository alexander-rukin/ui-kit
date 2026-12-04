/**
 * Popover - a floating panel anchored to a trigger, richer than a Tooltip.
 *
 * Unlike Tooltip (a short non-interactive label), a Popover holds arbitrary
 * content - text, buttons, a little form. `trigger="click"` (default) toggles it
 * on click and closes on outside pointerdown / Esc; `trigger="hover"` shows it
 * while the pointer is over trigger-or-panel (a hover card); crossing the gap
 * toward the panel uses the five-point safe area (useSafeArea), so the card
 * neither closes on the way nor lingers when the pointer turns away. `placement` picks the side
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
import { GlassLayer } from "./glass";
import type { Theme } from "./theme";
import { useSafeArea } from "./useSafeArea";
import { useFloatingClamp } from "./useFloatingClamp";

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

const OPPOSITE = { top: "bottom", bottom: "top", left: "right", right: "left" } as const;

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

// Only the half that sticks out of the panel is painted: the panel is
// translucent, so the other half would show through it as a darker triangle.
const ARROW_CLIP: Record<PopoverPlacement, string> = {
  top: "polygon(100% 0, 100% 100%, 0 100%)",
  bottom: "polygon(0 0, 100% 0, 0 100%)",
  left: "polygon(0 0, 100% 0, 100% 100%)",
  right: "polygon(0 0, 100% 100%, 0 100%)",
};

function arrowStyle(p: PopoverPlacement, { C, GLASS }: Theme): CSSProperties {
  const size = 9;
  const box: CSSProperties = {
    position: "absolute",
    width: size,
    height: size,
    background: GLASS.sheetFill,
    clipPath: ARROW_CLIP[p],
    transform: "rotate(45deg)",
    borderRight: `1px solid ${C.faintLine}`,
    borderBottom: `1px solid ${C.faintLine}`,
  };
  switch (p) {
    case "bottom":
      return { ...box, top: -size / 2, left: "50%", marginLeft: -size / 2, borderRight: "none", borderBottom: "none", borderLeft: `1px solid ${C.faintLine}`, borderTop: `1px solid ${C.faintLine}` };
    case "left":
      return { ...box, right: -size / 2, top: "50%", marginTop: -size / 2, borderBottom: "none", borderLeft: "none", borderRight: `1px solid ${C.faintLine}`, borderTop: `1px solid ${C.faintLine}` };
    case "right":
      return { ...box, left: -size / 2, top: "50%", marginTop: -size / 2, borderRight: "none", borderTop: "none", borderLeft: `1px solid ${C.faintLine}`, borderBottom: `1px solid ${C.faintLine}` };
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
  const theme = useTheme();
  const id = useId();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const safe = useSafeArea(panelRef, open && trigger === "hover");
  // Out of room on its side: the card opens on the opposite one; whatever
  // still sticks out of the window is pulled back in.
  const flipped = useFloatingClamp(panelRef, open, { flip: true });
  const side = flipped ? OPPOSITE[placement] : placement;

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
      ? {
          onPointerEnter: (e: { clientX: number; clientY: number }) => {
            safe.cancel();
            safe.track(e);
            setOpen(true);
          },
          // Heading for the card across the gap? Keep it; otherwise close now.
          onPointerLeave: (e: { clientX: number; clientY: number }) => safe.request(() => setOpen(false), e),
        }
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
          ref={panelRef}
          id={id}
          role="dialog"
          style={{
            position: "absolute",
            zIndex: 950,
            ...panelPosition(side),
            width,
            maxWidth: "calc(100vw - 24px)",
            borderRadius: R.md,
            padding: SP[4],
            animation: `${POP_ANIM} .14s ease`,
          }}
        >
          <style>{popKeyframes}</style>
          <GlassLayer />
          {/* The card may be shifted to stay in the window: the arrow moves
              back by the same amount and keeps pointing at the trigger. Only
              along the edge it sits on: moved across it, the arrow would leave
              the edge and lie over the content. */}
          {arrow && (
            <span
              style={{
                ...arrowStyle(side, theme),
                translate: side === "top" || side === "bottom" ? "var(--float-dx, 0px) 0px" : "0px var(--float-dy, 0px)",
              }}
            />
          )}
          {content}
        </div>
      )}
    </span>
  );
}
