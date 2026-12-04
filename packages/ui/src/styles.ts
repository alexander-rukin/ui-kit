/**
 * Shared animation primitives.
 *
 * Keyframe bodies match the canon (the design reference); the animation
 * shorthand durations/easings are composed from MOTION tokens so timings stay a
 * single source of truth. MOTION.duration.sheet=320ms + easing.standard resolves
 * to the canon "sheetUp .32s cubic-bezier(.3,.8,.3,1)".
 */
import type { CSSProperties } from "react";
import { MOTION } from "@rukin/tokens";

/**
 * Icon that must sit on the FIRST line of a label, not in the middle of it.
 *
 * Centring an icon against a text block (`align-items: center`) is right only
 * while the label is one line; as soon as it wraps, the icon slides to the
 * middle of the paragraph and reads as unaligned. Aligning to the top instead
 * (`flex-start`) puts it a couple of pixels high, which is why this codebase
 * kept sprinkling `marginTop: 1|2` magic numbers - values tuned for one font
 * size and wrong at the next one.
 *
 * The offset here is derived, not guessed: half the difference between the
 * line box (`1lh`) and the icon. It stays correct at any font size, and it is
 * the technique from ishadeed.com/article/aligning-list-icons (21.09).
 *
 * Use on the icon inside a row whose `alignItems` is "flex-start". Browsers
 * without the `lh` unit (Safari < 16.4, Chrome < 109) drop the transform as
 * invalid and simply keep the top alignment - the old behaviour, not a break.
 *
 * `line` is the pair the LABEL uses, and it is not optional dressing: `1lh`
 * resolves against the line box of the element the transform sits on. An icon
 * that sets nothing inherits the ambient 16px, so the shift is computed from a
 * line box that has nothing to do with the text beside it. At the kit's own
 * 15px/1.45 the two happen to coincide; at four times the size the icon lands
 * 33.5px off (measured by ui-tests/align-variants.mjs). Pass the label's own
 * font-size and line-height - on an svg or a button neither changes anything
 * but the line box. The element whose own font-size/line-height already match
 * the label (a wrapper around the label's own line) needs no argument.
 */
export function firstLineIcon(
  size: number,
  line?: { fontSize: number | string; lineHeight: number | string },
): CSSProperties {
  return {
    flexShrink: 0,
    ...(line ?? null),
    transform: `translateY(calc((1lh - ${size}px) / 2))`,
  };
}

/**
 * Box for an icon, marker or control that must sit on the FIRST line of the
 * label beside it. The box is exactly one text line tall and centres its child,
 * so the child lines up with line one however many lines the label wraps to -
 * and a child TALLER than the line (a small button in a banner) overflows the
 * box evenly up and down without making the row any taller.
 *
 * Use it in a row whose `alignItems` is "flex-start". `lineHeight` is the
 * unitless line height of the LABEL; the box has to share the label's font
 * size (it inherits it from the row, or pass `fontSize`), because the height
 * is counted in `em`.
 *
 * The sibling `firstLineIcon` does the same job with a transform and no
 * wrapper; it cannot be used on an element that already has a transform (a
 * rotating chevron) and needs the `lh` unit. Prefer the box for new code.
 */
export function firstLineBox(lineHeight: number, fontSize?: number): CSSProperties {
  return {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    height: `${lineHeight}em`,
    ...(fontSize === undefined ? null : { fontSize }),
  };
}

/**
 * Line height of the label beside a Checkbox, Radio or Switch. One value for
 * the three: they stand in the same form, so a wrapped label must have the
 * same rhythm in each of them.
 */
export const LABEL_LINE = 1.35;

export const keyframes = `
  @keyframes sheetUp { from { transform: translateY(100%) } to { transform: none } }
  @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
  @keyframes popIn { from { opacity: 0; transform: translateY(-4px) } to { opacity: 1; transform: none } }
  @keyframes spin { to { transform: rotate(360deg) } }
  @keyframes shimmer { from { background-position: 100% 0 } to { background-position: 0 0 } }
  @keyframes progressSlide { from { left: -40% } to { left: 100% } }
  @keyframes drawerRight { from { transform: translateX(100%) } to { transform: none } }
  @keyframes drawerLeft { from { transform: translateX(-100%) } to { transform: none } }
  @keyframes drawerTop { from { transform: translateY(-100%) } to { transform: none } }
  @keyframes drawerBottom { from { transform: translateY(100%) } to { transform: none } }
`;

export const ANIM = {
  sheetUp: `sheetUp ${MOTION.duration.sheet} ${MOTION.easing.standard}`,
  fadeIn: `fadeIn ${MOTION.duration.fade} ${MOTION.easing.ease}`,
  popIn: `popIn ${MOTION.duration.pop} ${MOTION.easing.ease}`,
  spin: "spin 0.7s linear infinite",
  shimmer: "shimmer 1.4s ease infinite",
  progressSlide: "progressSlide 1.1s cubic-bezier(0.4, 0, 0.2, 1) infinite",
  drawerRight: `drawerRight ${MOTION.duration.sheet} ${MOTION.easing.standard}`,
  drawerLeft: `drawerLeft ${MOTION.duration.sheet} ${MOTION.easing.standard}`,
  drawerTop: `drawerTop ${MOTION.duration.sheet} ${MOTION.easing.standard}`,
  drawerBottom: `drawerBottom ${MOTION.duration.sheet} ${MOTION.easing.standard}`,
} as const;

/** Side padding of a field: the text starts here in every one of them. */
export const FIELD_PAD_X = 14;

/**
 * Border colour of a field by its state - one order for Input, Textarea,
 * Select, Combobox, SearchInput and DatePicker:
 * error > focus (or open) > disabled > hover > rest.
 * `danger` is the error colour (PRIO.high.dot), passed in because it lives
 * outside C.
 */
export function fieldBorder(
  C: Record<string, string | undefined>,
  state: { invalid?: boolean; focused?: boolean; disabled?: boolean; hover?: boolean },
  danger: string,
): string {
  if (state.invalid) return danger;
  if (state.disabled) return C.faintLine ?? "";
  if (state.focused) return C.accent ?? "";
  // muted: the control border under the pointer, a clear step that is still
  // quieter than the accent of focus.
  if (state.hover) return C.muted ?? "";
  return C.controlBorder ?? "";
}

/**
 * Darkens (positive) or lightens (negative) a control's own face, whatever its
 * colour: an inset shadow wide enough to cover it. Used for hover and press in
 * place of `filter: brightness()`, which moves the control to its own layer
 * while it animates and shifts the icon by a pixel.
 * Put it FIRST in `box-shadow` and keep it there at 0 when idle, so the list
 * has the same shape in every state and the browser can animate it.
 */
export function wash(amount: number): string {
  const c = amount < 0 ? 255 : 0;
  return `inset 0 0 0 999px rgba(${c},${c},${c},${Math.abs(amount)})`;
}

/**
 * Text on a washed soft fill. The wash brings the fill closer to its coloured
 * text (tonal in the dark theme fell from 4.9:1 to 4.1:1), so the text moves
 * the same way and keeps its distance.
 */
export function washText(color: string | undefined, amount: number): string | undefined {
  if (!color || !amount) return color;
  return `color-mix(in srgb, ${color}, ${amount < 0 ? "#fff" : "#000"} ${Math.round(Math.abs(amount) * 250)}%)`;
}

/**
 * The kit's keyboard focus ring: a 2px outline in the theme's `focusRing`,
 * 2px off the control. ThemeProvider applies the same ring to every native
 * focusable through `:focus-visible`; this helper is for the elements that
 * draw it by hand (see useFocusVisible).
 */
export function focusRing(C: Record<string, string | undefined>): CSSProperties {
  return { outline: `2px solid ${C.focusRing}`, outlineOffset: 2 };
}
