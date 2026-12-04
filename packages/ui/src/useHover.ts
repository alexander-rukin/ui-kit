/**
 * useHover - pointer hover and press state for a clickable element.
 *
 * One way to answer the pointer for every clickable thing in the kit that is
 * not a Button (Button has the same logic inline): a chip, a tab, an accordion
 * header, a field trigger, a clickable card. Spread `hoverProps` on the
 * element and style it from `hover` / `pressed`.
 *
 * Pointer events, not mouse events, so a press shows on touch as well. Nothing
 * is reported while `disabled`.
 *
 * What the state turns into is the component's call, by its kind:
 *   - a neutral surface (chip, row, header) takes the theme's `hover` fill;
 *   - a field darkens its border (see `fieldBorder` in styles.ts);
 *   - a filled or selected thing keeps its colour and takes a filter;
 *   - a card lifts: the floating-layer shadow instead of the resting one.
 */
import { useState } from "react";
import type { FocusEvent } from "react";

export function useHover(disabled = false) {
  const [hover, setHover] = useState(false);
  const [pressed, setPressed] = useState(false);
  const clear = () => {
    setHover(false);
    setPressed(false);
  };
  return {
    hover: hover && !disabled,
    pressed: pressed && !disabled,
    hoverProps: {
      onPointerEnter: () => setHover(true),
      onPointerLeave: clear,
      onPointerDown: () => setPressed(true),
      onPointerUp: () => setPressed(false),
      onPointerCancel: clear,
    },
  };
}

/**
 * The same for a list of siblings rendered in one map (tabs, segments,
 * accordion headers): the index under the pointer, and props per item.
 */
export function useHoverIndex() {
  const [index, setIndex] = useState(-1);
  return {
    hovered: index,
    hoverItem: (i: number) => ({
      onPointerEnter: () => setIndex(i),
      onPointerLeave: () => setIndex((cur) => (cur === i ? -1 : cur)),
      onPointerCancel: () => setIndex((cur) => (cur === i ? -1 : cur)),
    }),
  };
}

/**
 * Keyboard focus of an element, for a ring drawn by hand: a hidden native
 * input whose visible stand-in is another element (Checkbox, Radio, Switch),
 * or a custom focusable (slider knob, carousel). True only for focus the
 * browser would show a ring for (`:focus-visible`), so a mouse click draws
 * nothing. Spread `focusProps` on the element that takes focus and add
 * `focusRing(C)` from styles.ts to the element that shows it.
 */
export function useFocusVisible() {
  const [focusVisible, setFocusVisible] = useState(false);
  return {
    focusVisible,
    focusProps: {
      // Only the element's own focus: React's onFocus bubbles, and focus on a
      // child (a carousel dot) is not focus on the element that carries these.
      onFocus: (e: FocusEvent<HTMLElement>) =>
        setFocusVisible(e.target === e.currentTarget && e.target.matches(":focus-visible")),
      onBlur: () => setFocusVisible(false),
    },
  };
}
