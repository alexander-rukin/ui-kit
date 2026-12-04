/**
 * Colour maths for the one case where a text colour has to be DERIVED: a
 * surface tinted with a colour the caller passes in (a tonal button with
 * `toneColor`). Theme colours come from tokens and never go through here.
 *
 * Why derive at all: the vivid tone itself is not readable on its own tint -
 * green #2FA855 on a 13% green tint is 2.7:1, amber 1.9:1 (kit audit
 * 03.12.2026). Asking every caller for a second, darker colour would leave the
 * existing callers broken, so the readable shade is computed here instead.
 */
type RGB = readonly [number, number, number];

function parse(hex: string): RGB | null {
  const m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex.trim());
  return m ? [parseInt(m[1]!, 16), parseInt(m[2]!, 16), parseInt(m[3]!, 16)] : null;
}

const mix = (a: RGB, b: RGB, t: number): RGB => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];

const toHex = (c: RGB): string =>
  `#${c.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`;

const channel = (v: number): number => {
  const s = v / 255;
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};

/** WCAG relative luminance. */
const luminance = (c: RGB): number =>
  0.2126 * channel(c[0]) + 0.7152 * channel(c[1]) + 0.0722 * channel(c[2]);

/** WCAG contrast ratio of two #RRGGBB colours (1 when either does not parse). */
export function contrast(a: string, b: string): number {
  const x = parse(a);
  const y = parse(b);
  if (!x || !y) return 1;
  const la = luminance(x);
  const lb = luminance(y);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

/**
 * Of two candidate text colours, the one that contrasts more with `bg`.
 * A `bg` that is not #RRGGBB cannot be measured: `first` wins.
 */
export function moreReadable(bg: string, first: string, second: string): string {
  return contrast(second, bg) > contrast(first, bg) ? second : first;
}

/**
 * Text colour for a surface tinted with `tone`: the tone itself, moved toward
 * `ink` only as far as it takes to read at `min`:1. Light theme darkens it,
 * dark theme lightens it - `ink` is the theme's text colour, so the direction
 * follows the theme without a branch.
 *
 * `alpha` is the opacity of the tint over `surface`. The backdrop is taken as
 * the tint laid TWICE: the same button often sits on a soft surface of its own
 * tone (the action inside a warning banner), and the text has to clear the
 * ratio there too.
 *
 * Anything that is not #RRGGBB comes back unchanged.
 */
export function readableOnTint(tone: string, surface: string, ink: string, alpha: number, min = 4.5): string {
  const t = parse(tone);
  const s = parse(surface);
  const k = parse(ink);
  if (!t || !s || !k) return tone;
  const backdrop = toHex(mix(mix(s, t, alpha), t, alpha));
  for (let step = 0; step <= 20; step++) {
    const candidate = toHex(mix(t, k, step / 20));
    if (contrast(candidate, backdrop) >= min) return candidate;
  }
  return ink;
}
