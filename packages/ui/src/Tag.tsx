/**
 * Tag - a monochrome category label (e.g. "documents", "shopping").
 * Canon: a Pill fed by the theme's TAG_STYLE.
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
import { useKitT } from "./strings";

export type TagProps = {
  name: string;
  /** When set, renders a clickable × that calls this on click. */
  onRemove?: () => void;
};

export function Tag({ name, onRemove }: TagProps) {
  const t = useKitT();
  const { C, TAG_STYLE } = useTheme();
  const [hover, setHover] = useState(false);

  return (
    <Pill bg={TAG_STYLE.bg} fg={TAG_STYLE.fg}>
      {/* Tags are written in lower case; with the line box centred, the small
          letters sit 1px low in the pill. */}
      <span style={{ position: "relative", top: -1 }}>{name}</span>
      {onRemove && (
        <button
          type="button"
          aria-label={t("remove", { name })}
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
            // Pill padding is 5px 10px and the × is 16px tall, so it has 5px
            // above and below; -5 gives it 5px on the right too, concentric
            // with the pill's rounded end.
            marginRight: -5,
            padding: 0,
            border: "none",
            borderRadius: 999,
            cursor: "pointer",
            color: TAG_STYLE.fg,
            // The translucent hover: the × sits on the tag's own fill, not on a card.
            background: hover ? C.hoverOverlay : "transparent",
            transition: "background .15s",
          }}
        >
          <Icon name="x" size={12} strokeWidth={2} />
        </button>
      )}
    </Pill>
  );
}
