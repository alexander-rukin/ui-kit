/**
 * FavStar - the favourite marker used across the host app and the card showcases.
 *
 * A rounded five-point star, not the ★ glyph: the glyph rendered small and
 * needle-sharp (the owner, 27.07). Drawn with a round-joined stroke, which both
 * fattens the points and doubles as the outline.
 *
 * The amber is intentionally theme-constant (amber-400 / amber-500 from the
 * token primitives, which tokens.ts does not export) - a status mark reads the
 * same in light and dark. Lives in the kit so every surface that marks a
 * favourite shows the SAME star: Tile (the host app), card grids (a gallery app)
 * and the favourite toggle of a recipes app.
 *
 * `filled={false}` is the empty half of a toggle button - same outline, no
 * amber fill - so a surface with an explicit toggle does not have to draw its
 * own star for the "not a favourite yet" state.
 *
 * `onPhoto` adds the drop shadow the star needs when it sits over a photograph
 * (the gallery and recipes card grids) - amber on a bright photo otherwise sinks
 * into it. It lives here rather than in each app's wrapper span so the two
 * grids cannot drift apart; a flat tile (the host app) leaves it off.
 */
const STAR = "#FF9F0A";
const STAR_EDGE = "#E08A2E";
const PHOTO_SHADOW = "drop-shadow(0 1px 2px rgba(0,0,0,.35))";

export type FavStarProps = {
  /** Pixel size of the square icon box. */
  size?: number;
  /** false - hollow outline (the "not a favourite" half of a toggle). */
  filled?: boolean;
  /** Outline colour while hollow; default white, for photos / accent fills. */
  emptyColor?: string;
  /** Star sits over a photo - add the shadow that keeps it readable. */
  onPhoto?: boolean;
};

export function FavStar({ size = 22, filled = true, emptyColor = "#fff", onPhoto = false }: FavStarProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      style={onPhoto ? { filter: PHOTO_SHADOW } : undefined}
    >
      <path
        d="M12 2.5 L14.47 8.6 L21.04 9.06 L15.99 13.3 L17.58 19.69 L12 16.2 L6.42 19.69 L8.01 13.3 L2.96 9.06 L9.53 8.6 Z"
        fill={filled ? STAR : "none"}
        stroke={filled ? STAR_EDGE : emptyColor}
        strokeWidth="2.4"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}
