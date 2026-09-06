/**
 * Tile - a launcher tile for an app hub: icon + name + description, with an
 * optional soon state (dimmed + badge) and a favourite star. It renders as an
 * anchor when `href` is set, otherwise as a div with an optional onClick.
 *
 * There used to be a green "live" dot in the top-right corner. It was dropped:
 * with every app live it sat on every tile and carried no information - there is
 * no yellow or red counterpart, and an app that is down simply has no tile. The
 * corner now belongs to the favourite star.
 *
 * All values flow from @rukin/tokens. The star is the kit's shared FavStar, so a
 * favourite looks identical here and in a card grid.
 */
import type { CSSProperties, ReactNode } from "react";
import { FS, FW, R, SP } from "@rukin/tokens";
import { useTheme } from "./theme";
import { FavStar } from "./FavStar";

export type TileState = "soon" | "default";

export type TileProps = {
  /** The app icon (usually a 46x46 SVG). */
  icon: ReactNode;
  name: string;
  desc?: string;
  /** When set, the tile renders as an <a>. */
  href?: string;
  onClick?: () => void;
  /** soon = dimmed + badge, default = plain. */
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
  soonLabel = "soon",
  starred = false,
  style,
}: TileProps) {
  const { C } = useTheme();
  const soon = state === "soon";

  const shell: CSSProperties = {
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    boxSizing: "border-box",
    minHeight: 124,
    padding: SP[4],
    borderRadius: R.md,
    background: C.card,
    border: `1px solid ${C.dark ? C.hairline : C.faintLine}`,
    boxShadow: soon ? "none" : C.shadow,
    textDecoration: "none",
    color: C.ink,
    position: "relative",
    overflow: "hidden",
    opacity: soon ? 0.6 : 1,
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
            color: C.muted,
            background: C.canvas,
            padding: "3px 7px",
            borderRadius: R.pill,
          }}
        >
          {soonLabel}
        </span>
      )}
      <div style={{ width: 46, height: 46 }}>{icon}</div>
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
              // single line: a long desc must not change the tile height and
              // break the rhythm of the grid.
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
      <a href={href} style={shell}>
        {body}
      </a>
    );
  }
  return (
    <div onClick={onClick} style={shell}>
      {body}
    </div>
  );
}
