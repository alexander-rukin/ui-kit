/**
 * Tile - a launcher tile for the host app: icon + name + description, with an
 * optional soon state (muted content + badge) and a favourite star. Renders as
 * an anchor when `href` is set (host app navigation), otherwise a div with optional
 * onClick.
 *
 * The soon state mutes the CONTENT (icon, name) and keeps the surface as it
 * is. It used to fade the whole tile with opacity: the white surface went
 * translucent, the border dissolved and the tile melted into the page.
 *
 * There used to be a green "live" dot in the top-right corner. It was dropped
 * (the owner, 27.07): with every app live it sat on every tile and carried no
 * information - there is no yellow/red counterpart, an app that is down simply
 * has no tile. The corner now belongs to the favourite star.
 *
 * Visuals match the launcher tiles of the host app; all values flow from
 * @rukin/tokens. The star itself is the shared FavStar of the kit, so a
 * favourite looks identical here and in the card showcases.
 */
import type { CSSProperties, ReactNode } from "react";
import { FS, FW, R, SP } from "@rukin/tokens";
import { useTheme } from "./theme";
import { useHover } from "./useHover";
import { FavStar } from "./FavStar";
import { useKitT } from "./strings";

export type TileState = "soon" | "default";

export type TileProps = {
  /** The app icon (usually a 46x46 SVG). */
  icon: ReactNode;
  name: string;
  desc?: string;
  /** When set, the tile renders as an <a> for hub navigation. */
  href?: string;
  onClick?: () => void;
  /** soon = muted content + badge, default = plain. */
  state?: TileState;
  /** Badge text for the soon state. */
  soonLabel?: string;
  /** Favourite marker - an amber star in the top-right corner. */
  starred?: boolean;
  style?: CSSProperties;
};

export function Tile({
  icon,
  name,
  desc,
  href,
  onClick,
  state = "default",
  soonLabel: soonLabelProp,
  starred = false,
  style,
}: TileProps) {
  const t = useKitT();
  const soonLabel = soonLabelProp ?? t("soon");
  const { C } = useTheme();
  const soon = state === "soon";
  // A tile that leads somewhere lifts under the pointer, like a clickable card.
  const clickable = Boolean(href || onClick) && !soon;
  const { hover, hoverProps } = useHover(!clickable);

  const shell: CSSProperties = {
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    boxSizing: "border-box",
    minHeight: 124,
    padding: SP[4],
    borderRadius: R.md,
    background: C.card,
    // faintLine in both themes. A `C.dark ? hairline : faintLine` branch stood
    // here, but `C.dark` does not exist, so faintLine is what both themes have
    // always shown - and it is the visible one.
    border: `1px solid ${hover ? C.controlBorder : C.faintLine}`,
    boxShadow: soon ? "none" : hover ? C.shadowOverlay : C.shadow,
    transition: "box-shadow .15s, border-color .15s",
    textDecoration: "none",
    color: soon ? C.muted : C.ink,
    position: "relative",
    overflow: "hidden",
    cursor: href || onClick ? "pointer" : "default",
    WebkitTapHighlightColor: "transparent",
    ...style,
  };

  const body = (
    <>
      {starred && !soon && (
        <span
          aria-hidden
          style={{
            position: "absolute",
            top: SP[3],
            right: SP[3],
            display: "flex",
            lineHeight: 0,
          }}
        >
          <FavStar />
        </span>
      )}
      {soon && (
        <span
          style={{
            position: "absolute",
            top: SP[3],
            right: SP[3],
            fontSize: FS.xs,
            fontWeight: FW.semibold,
            textTransform: "uppercase",
            letterSpacing: "0.04em",
            // body on hover, not muted on canvas: canvas is darker than the tile
            // in the dark theme, and muted on the hover fill is under 4.5:1.
            color: C.body,
            background: C.hover,
            padding: `${SP[1]}px ${SP[2]}px`,
            borderRadius: R.pill,
          }}
        >
          {soonLabel}
        </span>
      )}
      <div style={{ width: 46, height: 46, ...(soon ? { opacity: 0.45, filter: "grayscale(1)" } : null) }}>
        {icon}
      </div>
      <div>
        <div style={{ fontSize: FS.base, fontWeight: FW.semibold, letterSpacing: "-0.01em" }}>
          {name}
        </div>
        {desc && (
          <div
            style={{
              fontSize: FS.xs,
              color: C.muted,
              marginTop: 2,
              // one line: a long desc must not break the tile height or
              // make the row spacing in the grid uneven (noticed by the owner).
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {desc}
          </div>
        )}
      </div>
    </>
  );

  if (href) {
    return (
      <a href={href} style={shell} {...hoverProps}>
        {body}
      </a>
    );
  }
  return (
    <div onClick={onClick} style={shell} {...hoverProps}>
      {body}
    </div>
  );
}
