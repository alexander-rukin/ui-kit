/**
 * ButtonGroup - buttons joined edge-to-edge into one segmented control.
 *
 * Two modes:
 *  - Wrapper: pass Button children; the group flattens their touching corners
 *    (only the outer edges stay rounded, at the radius of the buttons' own
 *    scale) and collapses the doubled borders by overlapping them by exactly
 *    one border width. Good for a toolbar of related actions.
 *  - Segmented: pass `items` + `value` + `onChange` for a single-choice control
 *    (radio-like); the active segment takes the accent, the rest are neutral.
 *    role="radiogroup" / aria-checked so AT reads the selection.
 *
 * Colours from the theme, radii from tokens; both themes.
 */
import { Children, cloneElement, isValidElement } from "react";
import type { CSSProperties, ReactElement, ReactNode } from "react";
import { FS, FW, SP } from "@rukin/tokens";
import { EDGE, GroupedCtx, TEXT_SCALE, textRadius } from "./Button";
import type { ButtonScale, ButtonVariant } from "./Button";
import { useTheme } from "./theme";
import { useHoverIndex } from "./useHover";
import { wash } from "./styles";


export type SegmentItem = { value: string; label: ReactNode; disabled?: boolean };

export type ButtonGroupProps = {
  /** Wrapper mode: Button children to fuse. */
  children?: ReactNode;
  /** Segmented mode: single-choice options. */
  items?: SegmentItem[];
  value?: string;
  onChange?: (value: string) => void;
  /** Segmented mode: stretch to the container, segments share the width equally. */
  fill?: boolean;
  style?: CSSProperties;
};

function edgeRadius(i: number, n: number, r: number): CSSProperties {
  const left = i === 0 ? r : 0;
  const right = i === n - 1 ? r : 0;
  return {
    borderTopLeftRadius: left,
    borderBottomLeftRadius: left,
    borderTopRightRadius: right,
    borderBottomRightRadius: right,
  };
}

export function ButtonGroup({ children, items, value, onChange, fill = false, style }: ButtonGroupProps) {
  const { C, RAISED } = useTheme();
  const { hovered, hoverItem } = useHoverIndex();

  // The group is one raised object: the shadow under it is drawn once, here.
  // Each button's own shadow would fall on the face of its neighbour.
  const wrapOf = (radius: number, lifted: boolean): CSSProperties => ({
    display: fill ? "flex" : "inline-flex",
    borderRadius: radius,
    boxShadow: lifted ? RAISED.drop : undefined,
    ...style,
  });

  // Segmented single-choice control.
  if (items && items.length > 0) {
    return (
      <div role="radiogroup" style={wrapOf(textRadius("sm"), true)}>
        {items.map((it, i) => {
          const on = it.value === value;
          const hot = hovered === i && !it.disabled;
          return (
            <button
              key={it.value}
              type="button"
              role="radio"
              aria-checked={on}
              disabled={it.disabled}
              onClick={() => !it.disabled && onChange?.(it.value)}
              {...hoverItem(i)}
              style={{
                // The sm button row (radius, padding), so segments and sm
                // buttons match - and the ends are not a pill. Raised faces
                // like the buttons: the half-pixel rings of two neighbours
                // meet in the seam and draw the divider.
                ...edgeRadius(i, items.length, textRadius("sm")),
                ...(fill ? { flex: 1, minWidth: 0 } : {}),
                padding: `${TEXT_SCALE.sm.py + EDGE}px ${SP[4] + EDGE}px`,
                fontSize: FS.sm,
                fontWeight: FW.semibold,
                fontFamily: "inherit",
                border: "none",
                background: on ? RAISED.accentFill : it.disabled ? C.disabledFill : hot ? RAISED.fillHover : RAISED.fill,
                boxShadow: on ? `${wash(hot ? 0.06 : 0)}, ${RAISED.accentInset}` : RAISED.inset,
                color: on ? C.onAccent : it.disabled ? C.muted : C.body,
                cursor: it.disabled ? "not-allowed" : "pointer",
                opacity: it.disabled ? 0.55 : 1,
                position: "relative",
                zIndex: on ? 1 : 0,
                transition: "color .15s",
                whiteSpace: "nowrap",
              }}
            >
              {it.label}
            </button>
          );
        })}
      </div>
    );
  }

  // Wrapper mode: fuse arbitrary Button children.
  const arr = Children.toArray(children).filter(isValidElement) as ReactElement<{
    style?: CSSProperties;
    scale?: ButtonScale;
    variant?: ButtonVariant;
  }>[];
  // Tonal buttons are flat: a group of only those has nothing to lift.
  const lifted = arr.some((child) => child.props.variant !== "tonal");
  return (
    <GroupedCtx.Provider value={true}>
      <div style={wrapOf(textRadius(arr[0]?.props.scale), lifted)}>
        {arr.map((child, i) =>
          cloneElement(child, {
            key: child.key ?? i,
            style: {
              ...edgeRadius(i, arr.length, textRadius(child.props.scale)),
              ...(child.props.style ?? {}),
            },
          }),
        )}
      </div>
    </GroupedCtx.Provider>
  );
}
