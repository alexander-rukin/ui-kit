/**
 * Carousel - a horizontal image/slide slider with swipe, arrows and dot dots.
 *
 * Slides come either as `items` (image objects {src, alt}) or as arbitrary
 * `slides` (ReactNode[]). One slide is shown at a time; the track snaps between
 * them. Interaction mirrors DetailSheet's proven pointer mechanics but on the X
 * axis: during a drag the track transform is mutated imperatively with the
 * transition off (no re-render per move), and on release a threshold decides
 * whether to advance. Prev/next arrows and clickable dots also move it, and when
 * the strip is focused the left/right arrow keys step through.
 *
 * Accessibility: role="group" aria-roledescription="carousel", dots are labelled
 * buttons with aria-current. Colours from the theme, radii from tokens; both
 * themes.
 */
import { useEffect, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent, PointerEvent, ReactNode } from "react";
import { R, SP } from "@rukin/tokens";
import { useTheme } from "./theme";
import { useFocusVisible, useHoverIndex } from "./useHover";
import { focusRing } from "./styles";
import type { Theme } from "./theme";
import { Icon } from "./Icon";
import { useKitT } from "./strings";

export type CarouselImage = { src: string; alt?: string };

export type CarouselProps = {
  /** Image slides (convenience). Ignored when `slides` is provided. */
  items?: CarouselImage[];
  /** Arbitrary slides; takes precedence over `items`. */
  slides?: ReactNode[];
  /** Controlled active index. */
  index?: number;
  onIndexChange?: (index: number) => void;
  /** Uncontrolled initial index. */
  defaultIndex?: number;
  /** Slide viewport height (default 260). */
  height?: number | string;
  style?: CSSProperties;
};

const SWIPE_THRESHOLD = 60; // px dragged past which release advances a slide

export function Carousel({
  items,
  slides,
  index,
  onIndexChange,
  defaultIndex = 0,
  height = 260,
  style,
}: CarouselProps) {
  const t = useKitT();
  const { C } = useTheme();
  const { hovered, hoverItem } = useHoverIndex();
  const { focusVisible, focusProps } = useFocusVisible();
  const [dotFocus, setDotFocus] = useState(-1);
  const resolved: ReactNode[] =
    slides ??
    (items ?? []).map((im, i) => (
      <img
        key={i}
        src={im.src}
        alt={im.alt ?? ""}
        draggable={false}
        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
      />
    ));
  const count = resolved.length;

  const [internal, setInternal] = useState(clamp(defaultIndex, count));
  const controlled = index !== undefined;
  const active = clamp(controlled ? index! : internal, count);

  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const startX = useRef<number | null>(null);
  const dragging = useRef(false);

  const go = (i: number) => {
    const next = clamp(i, count);
    if (next === active) return;
    if (controlled) onIndexChange?.(next);
    else setInternal(next);
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (count <= 1) return;
    startX.current = e.clientX;
    dragging.current = false;
    const track = trackRef.current;
    if (track) track.style.transition = "none";
    (e.currentTarget as HTMLDivElement).setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    const vw = viewportRef.current?.clientWidth ?? 1;
    if (track === null || startX.current === null) return;
    const dx = e.clientX - startX.current;
    if (Math.abs(dx) > 4) dragging.current = true;
    // resist dragging past the first/last edge
    const resist = (active === 0 && dx > 0) || (active === count - 1 && dx < 0) ? 0.35 : 1;
    track.style.transform = `translateX(${-active * vw + dx * resist}px)`;
  };

  const endDrag = (e: PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (track) track.style.transition = "";
    if (startX.current !== null && dragging.current) {
      const dx = e.clientX - startX.current;
      if (dx <= -SWIPE_THRESHOLD) go(active + 1);
      else if (dx >= SWIPE_THRESHOLD) go(active - 1);
    }
    // drop the inline px transform so the % state transform takes back over
    if (track) track.style.transform = "";
    startX.current = null;
    dragging.current = false;
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(active + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(active - 1);
    }
  };

  if (count === 0) return null;

  return (
    <div
      role="group"
      aria-roledescription={t("carousel")}
      tabIndex={0}
      onKeyDown={onKeyDown}
      {...focusProps}
      style={{
        position: "relative",
        borderRadius: R.md,
        overflow: "hidden",
        background: C.canvas,
        // Keyboard focus (arrows flip the slides): the kit ring.
        ...(focusVisible ? focusRing(C) : { outline: "none" }),
        ...style,
      }}
    >
      <div
        ref={viewportRef}
        style={{ overflow: "hidden", height, touchAction: "pan-y" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div
          ref={trackRef}
          style={{
            display: "flex",
            height: "100%",
            transform: `translateX(${-active * 100}%)`,
            transition: "transform .32s cubic-bezier(0.3, 0.8, 0.3, 1)",
          }}
        >
          {resolved.map((s, i) => (
            <div
              key={i}
              aria-hidden={i !== active}
              style={{ flex: "0 0 100%", height: "100%", overflow: "hidden", userSelect: "none" }}
            >
              {s}
            </div>
          ))}
        </div>
      </div>

      {count > 1 && (
        <>
          <NavArrow C={C} dir="prev" disabled={active === 0} onClick={() => go(active - 1)} />
          <NavArrow C={C} dir="next" disabled={active === count - 1} onClick={() => go(active + 1)} />
          <div style={dotsRow}>
            {resolved.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={t("slideN", { n: i + 1 })}
                aria-current={i === active}
                onClick={() => go(i)}
                {...hoverItem(i)}
                onFocus={(e) => setDotFocus(e.currentTarget.matches(":focus-visible") ? i : -1)}
                onBlur={() => setDotFocus(-1)}
                style={{
                  width: i === active ? 20 : 8,
                  height: 8,
                  padding: 0,
                  border: "none",
                  borderRadius: R.pill,
                  background: i === active || hovered === i ? "#fff" : "rgba(255,255,255,.55)",
                  boxShadow: "0 1px 3px rgba(0,0,0,.3)",
                  cursor: "pointer",
                  transition: "width .2s, background .2s",
                  ...(dotFocus === i ? ON_SLIDE_RING : null),
                }}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function clamp(i: number, count: number): number {
  if (count <= 0) return 0;
  return Math.max(0, Math.min(count - 1, i));
}

function NavArrow({
  C,
  dir,
  disabled,
  onClick,
}: {
  C: Theme["C"];
  dir: "prev" | "next";
  disabled: boolean;
  onClick: () => void;
}) {
  const t = useKitT();
  const [hover, setHover] = useState(false);
  // Own state, cleared when the arrow goes away: a button removed while it
  // has focus gets no blur event, and the ring would come back with it.
  const [ring, setRing] = useState(false);
  useEffect(() => {
    if (disabled) setRing(false);
  }, [disabled]);
  if (disabled) return null;
  return (
    <button
      type="button"
      aria-label={t(dir === "prev" ? "previous" : "next")}
      onClick={onClick}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      onFocus={(e) => setRing(e.currentTarget.matches(":focus-visible"))}
      onBlur={() => setRing(false)}
      style={{
        position: "absolute",
        top: "50%",
        [dir === "prev" ? "left" : "right"]: SP[3],
        transform: "translateY(-50%)",
        width: 36,
        height: 36,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        border: "none",
        borderRadius: R.pill,
        background: hover ? "rgba(0,0,0,.62)" : "rgba(0,0,0,.42)",
        color: "#fff",
        cursor: "pointer",
        transition: "background .15s",
        zIndex: 2,
        ...(ring ? ON_SLIDE_RING : null),
      }}
    >
      <Icon name={dir === "prev" ? "chevron-left" : "chevron-right"} size={20} strokeWidth={2} />
    </button>
  );
}

/**
 * Focus ring of a control that lies ON the slide (dots, arrows). The kit ring
 * is the accent colour and disappears on a slide of that colour, so this one
 * is white with a dark halo: one of the two shows on any picture.
 */
const ON_SLIDE_RING: CSSProperties = {
  outline: "2px solid #fff",
  outlineOffset: 2,
  boxShadow: "0 0 0 5px rgba(0,0,0,.6)",
};

const dotsRow: CSSProperties = {
  position: "absolute",
  left: 0,
  right: 0,
  bottom: 12,
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: 6,
  zIndex: 2,
};
