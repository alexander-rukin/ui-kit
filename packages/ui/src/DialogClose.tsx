/**
 * DialogClose - the close cross in the header of Modal and Drawer.
 *
 * Internal. Like every close cross in the kit, its circle shows under the
 * pointer only. A component of its own so the hover state goes away with the
 * dialog: closed by a click, it would otherwise reopen with the circle lit.
 */
import { useTheme } from "./theme";
import { useHover } from "./useHover";
import { Icon } from "./Icon";
import { useKitT } from "./strings";

export function DialogClose({ onClose }: { onClose: () => void }) {
  const { C } = useTheme();
  const t = useKitT();
  const { hover, hoverProps } = useHover();
  return (
    <button
      type="button"
      aria-label={t("close")}
      onClick={onClose}
      {...hoverProps}
      style={{
        flexShrink: 0,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: 30,
        height: 30,
        // The cross, not its invisible circle, lines up with the content edge.
        marginRight: -6,
        border: "none",
        borderRadius: 999,
        cursor: "pointer",
        color: C.muted,
        background: hover ? C.hoverOverlay : "transparent",
        transition: "background .15s",
      }}
    >
      {/* Heavier than the other crosses: it stands beside a bold title. */}
      <Icon name="x" size={18} strokeWidth={2.5} />
    </button>
  );
}
