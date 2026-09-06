/**
 * Tag - a monochrome category label (e.g. "documents", "shopping").
 * It is a Pill fed by the theme's TAG_STYLE.
 *
 * Pass `onRemove` for a dismissible tag: a small × (SVG, keyboard-focusable
 * button) appears on the right with a hover highlight; clicking it calls
 * `onRemove` without triggering anything on the Tag itself. Without `onRemove`
 * the Tag is a static label, unchanged.
 */
import { useState } from "react";
import { useTheme } from "./theme";
import { Pill } from "./Pill";
import { Icon } from "./Icon";

export type TagProps = {
  name: string;
  /** When set, renders a clickable × that calls this on click. */
  onRemove?: () => void;
};

export function Tag({ name, onRemove }: TagProps) {
  const { TAG_STYLE } = useTheme();
  const [hover, setHover] = useState(false);

  return (
    <Pill bg={TAG_STYLE.bg} fg={TAG_STYLE.fg}>
      {name}
      {onRemove && (
        <button
          type="button"
          aria-label={`Remove ${name}`}
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          onPointerEnter={() => setHover(true)}
          onPointerLeave={() => setHover(false)}
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: 16,
            height: 16,
            marginLeft: 2,
            marginRight: -2,
            padding: 0,
            border: "none",
            borderRadius: 999,
            cursor: "pointer",
            color: TAG_STYLE.fg,
            background: hover ? `${TAG_STYLE.fg}22` : "transparent",
            transition: "background .15s",
          }}
        >
          <Icon name="x" size={12} strokeWidth={2} />
        </button>
      )}
    </Pill>
  );
}
