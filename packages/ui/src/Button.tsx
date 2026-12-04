/**
 * Button - unifies the canon's button shapes into one component.
 *
 *   primary   - accent-filled CTA (canon "Show" sheet button): radius md,
 *               white text. `fullWidth` matches the canon full-bleed footer CTA.
 *   secondary - raised neutral surface: gradient face, top highlight, soft shadow.
 *   tonal     - soft tint fill + readable text of the same tone (lighter than
 *               primary). Tints the accent by default; pass `toneColor` (hex) to
 *               match a context (e.g. a banner passes its own tone) - the text
 *               shade is derived from it, the caller passes one colour.
 *   icon      - round icon button. `tone` covers the canon flavours:
 *               surface (header iconBtn: the raised neutral face),
 *               accent (send), accentSoft (Telegram), muted (menu "…": quiet
 *               neutral fill), outline (ring, no fill or shadow: a control inside a card).
 *   fab       - large round accent floating action button (canon "+" FAB).
 *
 * Interaction, driven by POINTER events so press works on touch as well as
 * mouse; none of it applies while disabled:
 *   - raised neutral buttons (secondary, icon surface) swap their gradient
 *     for the hover / pressed step of it, the outline icon button takes the
 *     theme's `hover` fill. A brightness filter cannot do this job in the dark
 *     theme: 8% off a near-black card is no visible change at all;
 *   - coloured buttons keep a colour-agnostic `wash` (see styles.ts). It
 *     darkens, except for the soft fills of the dark theme (tonal, accentSoft,
 *     muted), which are near-black already and lighten instead. A solid accent
 *     fill darkens in both themes: lighter, it would drop its white text under
 *     4.5:1;
 *   - press adds a stronger step and a slight `scale`, and takes away the
 *     shadow under the button: it is pushed down to the surface.
 *
 * The highlight ("gleam"): every raised button is a gradient face with a
 * light line on its top inner edge and a soft neutral shadow, from the theme's
 * RAISED tokens. Neutral faces (secondary, icon surface) and accent ones
 * (primary, fab, icon accent) get the whole set; tinted ones (tonal, icon
 * accentSoft / muted) only the top line; the outline icon button stays flat.
 * These buttons have no border: a gradient under a transparent border repeats
 * into it, and the inset highlight would sit a border's width inside the edge.
 * EDGE goes into the padding in place of the border. The border was written
 * as 1.5px and at 1x came out 1px wide (measured: md was 48px tall), because
 * a browser snaps borders to whole device pixels - so the height followed the
 * screen. Padding is not snapped: with EDGE = 1 a md button is 48px on every
 * screen, the height of a field (SIZE.field).
 * A caller that repaints a neutral button through `style.background` gets the
 * flat bordered button back: the highlight is tuned for the kit's own face.
 *
 * Text buttons are never pills: sm takes radius R.sm (R.md is half its height),
 * md and lg take R.md. The pill is kept for icon buttons and the FAB.
 *
 * primary / secondary accept `leftIcon` / `rightIcon` to sit an icon beside the
 * label in a flex row (gap from the SP token); the icon side of the button
 * takes the vertical padding, not the label one. The icon-only `icon` variant
 * is unchanged.
 *
 * All colours come from the theme; sizes/radii from tokens.
 */
import { createContext, useContext, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { FS, FW, R, SP } from "@rukin/tokens";
import { useTheme } from "./theme";
import type { Theme } from "./theme";
import { readableOnTint } from "./color";
import { wash, washText } from "./styles";

export type ButtonVariant = "primary" | "secondary" | "tonal" | "icon" | "fab";
export type IconTone = "surface" | "accent" | "accentSoft" | "muted" | "outline";
export type ButtonScale = "sm" | "md" | "lg";

// Text-variant buttons centre their content with flex, not with the default
// block layout: a lone icon child (no text) otherwise sits on the text baseline
// and renders ~2px above the true centre of the button. Text is unaffected -
// a single line centres identically either way.
// inline-flex, not flex: a block-level flex would stretch a regular button to the
// full width of the container, and here only fullWidth sets the width.
const CENTERED = { display: "inline-flex", alignItems: "center", justifyContent: "center" } as const;

// Size scale for text buttons (primary / secondary / tonal): padding + FS + gap.
// `md` is the historical default look; sm / lg step down / up from it.
// ButtonGroup segments take the sm row, so a segmented control and an sm button
// next to it are one height.
export const TEXT_SCALE: Record<ButtonScale, { py: number; px: number; fontSize: number; gap: number }> = {
  sm: { py: 8, px: 14, fontSize: FS.sm, gap: SP[1] },
  md: { py: 14, px: 20, fontSize: FS.base, gap: SP[2] },
  lg: { py: 18, px: 28, fontSize: FS.lg, gap: SP[3] },
};

/** Corner radius of a text button by scale - see the note on pills above. */
export const textRadius = (scale: ButtonScale = "md"): number => (scale === "sm" ? R.sm : R.md);

/** Width of the border text buttons used to have; now part of their padding. */
export const EDGE = 1;
/** Border of a neutral button the caller repainted: the flat look it always had. */
const FLAT_BORDER = 1.5;

/**
 * True inside a ButtonGroup. Fused buttons leave the shadow under them to the
 * group: each one's own shadow would fall on the face of its neighbour.
 */
export const GroupedCtx = createContext(false);

/** Alpha of the tonal tint built from `toneColor` (hex suffix and its fraction). */
const TINT_HEX = "22";
const TINT_ALPHA = 0x22 / 255;

export type ButtonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  onClick?: () => void;
  /** primary / secondary: stretch to container width (canon footer CTA). */
  fullWidth?: boolean;
  /** icon: square size in px (canon header 38, sheet circle 40). */
  size?: number;
  /** primary / secondary / tonal: text-button size scale (default md). */
  scale?: ButtonScale;
  /** icon: colour flavour. */
  tone?: IconTone;
  /** tonal: base colour of the tint (hex). Defaults to the theme accent. */
  toneColor?: string;
  /** primary / secondary: icon rendered before the label. */
  leftIcon?: ReactNode;
  /** primary / secondary: icon rendered after the label. */
  rightIcon?: ReactNode;
  title?: string;
  disabled?: boolean;
  style?: CSSProperties;
};

function iconToneStyle({ C, RAISED, dark }: Theme, tone: IconTone, repainted: boolean): CSSProperties {
  switch (tone) {
    case "accent":
      // Solid under a caller's own colour: `backgroundColor` in `style` would
      // lie under the gradient and never show.
      return { background: repainted ? C.accentFill : RAISED.accentFill, color: C.onAccent, border: "none" };
    case "accentSoft":
      return { background: RAISED.tonalFill, color: C.accentOnSoft, border: "none" };
    case "muted":
      // hover, not canvas: canvas is the page colour (the button had no shape
      // on it) and in the dark theme it is darker than a card - a hole.
      return { background: C.hover, color: C.muted, border: "none" };
    case "outline":
      // faintLine, not hairline: hairline on a card is near invisible, and the
      // ring is the whole point of this tone.
      return { background: "transparent", color: C.ink, border: `1.5px solid ${C.faintLine}` };
    case "surface":
    default:
      // Repainted by the caller: the flat card-coloured button it always was.
      // `background` here must not be the gradient, or a caller's
      // `backgroundColor` would lie under it and never show.
      return repainted
        ? { background: C.card, color: C.ink, border: `1px solid ${dark ? C.hairline : "transparent"}` }
        : { background: RAISED.fill, color: C.ink, border: "none" };
  }
}

export function Button({
  children,
  variant = "primary",
  onClick,
  fullWidth,
  size = 38,
  scale = "md",
  tone = "surface",
  toneColor,
  leftIcon,
  rightIcon,
  title,
  disabled,
  style,
}: ButtonProps) {
  const theme = useTheme();
  const { C, RAISED, dark } = theme;
  const grouped = useContext(GroupedCtx);
  const [hover, setHover] = useState(false);
  const [pressed, setPressed] = useState(false);
  const sc = TEXT_SCALE[scale];
  // A caller's own fill: the kit's gradient and highlight do not belong on it.
  const repainted = style?.background !== undefined || style?.backgroundColor !== undefined;
  // Which part of the highlight this button takes (see the file header).
  // A repainted face of any variant takes none.
  const kind: "neutral" | "accent" | "edge" | "flat" = repainted
    ? "flat"
    : variant === "primary" || variant === "fab"
      ? "accent"
      : variant === "secondary"
        ? "neutral"
        : variant === "tonal"
          ? "edge"
          : tone === "accent"
            ? "accent"
            : tone === "surface"
              ? "neutral"
              : tone === "outline"
                ? "flat"
                : "edge";
  // Borderless text buttons carry the old border's width in their padding.
  const pad = variant === "secondary" && repainted ? 0 : EDGE;
  // An icon at the edge gets the same air at the side as above and below it
  // (vertical padding here plus the icon slot below), so it sits in the corner
  // concentrically instead of floating inward; the text side keeps the wider
  // label padding. fullWidth centres the row, the icon is not at the edge
  // there. One shorthand, so a caller's `padding` in `style` still replaces
  // all four sides.
  const edge = !fullWidth;
  const padding = `${sc.py + pad}px ${(edge && rightIcon ? sc.py : sc.px) + pad}px ${sc.py + pad}px ${(edge && leftIcon ? sc.py : sc.px) + pad}px`;

  let base: CSSProperties;
  if (variant === "icon") {
    base = {
      width: size,
      height: size,
      borderRadius: R.pill,
      padding: 0,
      flexShrink: 0,
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      transition: "background .15s, color .15s, box-shadow .15s, transform .1s",
      ...iconToneStyle(theme, tone, repainted),
    };
  } else if (variant === "fab") {
    base = {
      width: 54,
      height: 54,
      borderRadius: R.pill,
      border: "none",
      background: repainted ? C.accentFill : RAISED.accentFill,
      color: C.onAccent,
      fontSize: 28,
      fontWeight: FW.regular,
      lineHeight: 1,
      cursor: "pointer",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      transition: "color .15s, box-shadow .15s, transform .1s",
    };
  } else if (variant === "secondary") {
    base = {
      width: fullWidth ? "100%" : undefined,
      // Repainted by the caller: the flat bordered button, as it always was.
      border: repainted ? `${FLAT_BORDER}px solid ${C.controlBorder}` : "none",
      borderRadius: textRadius(scale),
      ...CENTERED,
      padding,
      fontSize: sc.fontSize,
      fontWeight: FW.semibold,
      // Not the gradient under a caller's own colour (see iconToneStyle).
      background: repainted ? C.card : RAISED.fill,
      color: C.ink,
      cursor: "pointer",
      transition: "background .15s, color .15s, box-shadow .15s, transform .1s",
    };
  } else if (variant === "tonal") {
    // Soft tint fill + text of the same tone - lighter than primary's solid fill.
    // Default tone is the theme accent: accentSoft with accentOnSoft, the pair
    // tuned to clear AA (accent itself on accentSoft is 4.1:1). A custom
    // `toneColor` gets an ~13% alpha tint so it can match a context, and its
    // text is that tone moved toward ink until it reads: the raw tone on its
    // own tint is 1.9:1 for amber and 2.7:1 for green.
    const tintBg = toneColor ? `${toneColor}${TINT_HEX}` : RAISED.tonalFill;
    // Measured over C.hover: the tint is translucent, so the surface under the
    // button shows through, and hover is the least favourable neutral one in
    // both themes (darkest in light, lightest in dark). Text that reads there
    // reads on a card and on canvas too; over a card alone it fell to 4.1-4.3:1
    // on a hovered row.
    const toneText = toneColor
      ? readableOnTint(toneColor, C.hover ?? "", C.ink ?? "", TINT_ALPHA)
      : C.accentOnSoft;
    base = {
      width: fullWidth ? "100%" : undefined,
      border: "none",
      borderRadius: textRadius(scale),
      ...CENTERED,
      padding,
      fontSize: sc.fontSize,
      fontWeight: FW.semibold,
      background: tintBg,
      color: toneText,
      cursor: "pointer",
      transition: "color .15s, box-shadow .15s, transform .1s",
    };
  } else {
    // primary
    base = {
      width: fullWidth ? "100%" : undefined,
      border: "none",
      borderRadius: textRadius(scale),
      ...CENTERED,
      padding,
      fontSize: sc.fontSize,
      fontWeight: FW.semibold,
      background: repainted ? C.accentFill : RAISED.accentFill,
      color: C.onAccent,
      cursor: "pointer",
      transition: "color .15s, box-shadow .15s, transform .1s",
    };
  }

  // The highlight and the shadow under the button. The shadow goes while the
  // button is pressed (pushed down to the surface), disabled (not liftable) or
  // fused into a group (the group draws one shadow for all).
  const grounded = pressed || !!disabled || grouped;
  // The fab floats over content: it keeps the floating-layer elevation.
  const accentDrop = variant === "fab" ? C.shadowOverlay : RAISED.accentDrop;
  const glint: CSSProperties =
    kind === "neutral"
      ? { boxShadow: grounded ? RAISED.inset : `${RAISED.inset}, ${RAISED.drop}` }
      : kind === "accent"
        ? { boxShadow: grounded ? RAISED.accentInset : `${RAISED.accentInset}, ${accentDrop}` }
        : kind === "edge"
          ? { boxShadow: RAISED.edge }
          : variant === "fab"
            ? // repainted fab: flat face, the elevation it always had
              { boxShadow: C.shadowOverlay }
            : variant === "icon" && tone === "surface"
              ? // repainted surface button: the card shadow it always had
                { boxShadow: C.shadow }
              : {};

  // Hover / press feedback (skip while disabled). A raised neutral face steps
  // through its own gradients; the outline icon button takes the theme's hover
  // fill; everything else, a repainted neutral button included, keeps the
  // colour-agnostic wash (the theme's fills would hide the caller's own).
  const outline = variant === "icon" && tone === "outline" && !repainted;
  const ownHover = kind === "neutral" || outline;
  // By variant, not by `kind`: a repainted accent button is still a solid fill.
  const solidFill = variant === "primary" || variant === "fab" || (variant === "icon" && tone === "accent");
  const lighten = dark && !solidFill;
  const shade = disabled || ownHover ? 0 : pressed ? (lighten ? -0.1 : 0.14) : hover ? (lighten ? -0.06 : 0.08) : 0;
  // A caller's own shadow keeps the hover: the wash goes in front of it.
  const ownShadow = style?.boxShadow ?? glint.boxShadow;
  const boxShadow = ownShadow && ownShadow !== "none" ? `${wash(shade)}, ${ownShadow}` : wash(shade);
  // One disabled look for every variant: a flat grey face with ink text. A
  // dimmed accent still read as an accent button (the owner, 04.12). Only a
  // caller's own fill and the outline button keep theirs.
  const greyed = !!disabled && kind !== "flat";
  const interactive: CSSProperties = !disabled
    ? {
        ...(kind === "neutral" && pressed
          ? { background: RAISED.fillPressed }
          : kind === "neutral" && hover
            ? { background: RAISED.fillHover }
            : outline && (hover || pressed)
              ? { background: C.hover }
              : null),
        transform: pressed ? "scale(0.98)" : undefined,
      }
    : {};

  const clearInteract = () => {
    setHover(false);
    setPressed(false);
  };

  const usesIconRow =
    (variant === "primary" || variant === "secondary" || variant === "tonal") &&
    (leftIcon || rightIcon);

  // At the edge the icon sits in a slot at least one line tall and wide, so
  // the air beside it inside the slot equals the air above and below it.
  // fullWidth keeps the bare icon: there it is not at the edge.
  const slot = (icon: ReactNode) =>
    icon && edge ? (
      <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", minWidth: "1lh", minHeight: "1lh" }}>
        {icon}
      </span>
    ) : icon;

  const label = usesIconRow ? (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: sc.gap,
      }}
    >
      {slot(leftIcon)}
      <span>{children}</span>
      {slot(rightIcon)}
    </span>
  ) : (
    children
  );

  return (
    <button
      onClick={onClick}
      title={title}
      disabled={disabled}
      onPointerEnter={() => !disabled && setHover(true)}
      onPointerLeave={clearInteract}
      onPointerDown={() => !disabled && setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerCancel={clearInteract}
      style={{
        WebkitTapHighlightColor: "transparent",
        ...base,
        ...glint,
        ...interactive,
        ...(greyed ? { background: C.disabledFill } : null),
        ...(disabled ? { opacity: greyed ? 0.6 : 0.5, cursor: "not-allowed" } : {}),
        ...style,
        boxShadow: greyed ? style?.boxShadow : boxShadow,
        color: greyed ? C.ink : solidFill ? (style?.color ?? base.color) : washText(style?.color ?? base.color, shade),
      }}
    >
      {label}
    </button>
  );
}
