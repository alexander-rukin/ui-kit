/**
 * Shared feedback-tone helpers used by Alert / Toast / Notification.
 *
 * Every colour is derived from the theme so nothing is hardcoded and both light
 * and dark resolve from the same tokens:
 *   info    -> accent (blue)         + accentSoft background
 *   success -> STATUS.done (green)   + 10% tint background
 *   warning -> PRIO.med (amber)      + 10% tint background
 *   error   -> PRIO.high (red)       + 10% tint background
 * `text` is the readable label colour, `base` the vivid icon/border colour,
 * `soft` a low-alpha surface tint.
 */
import type { CSSProperties } from "react";
import { STATUS } from "@rukin/tokens";
import type { Theme } from "./theme";
import { Icon } from "./Icon";
import { readableOnTint } from "./color";
import type { IconName } from "./Icon";

export type FeedbackTone = "info" | "success" | "warning" | "error";

/** `icon` is the tone moved toward ink until a glyph reads at 3:1 on `soft`. */
export type ToneColors = { base: string; text: string; soft: string; icon: string };

/** ~10% alpha tint appended to a 6-digit hex (#RRGGBB -> #RRGGBB1A). */
const TINT = "1A";
const TINT_ALPHA = 0x1a / 255;

export function toneColors(t: Theme, tone: FeedbackTone): ToneColors {
  const { C, PRIO } = t;
  // The raw tone on its own 10% tint is 1.9:1 for amber and 2.8:1 for green:
  // under the 3:1 a meaningful glyph needs.
  const glyph = (base: string) => readableOnTint(base, C.card ?? "", C.ink ?? "", TINT_ALPHA, 3);
  switch (tone) {
    case "success":
      return { base: STATUS.done.dot, text: STATUS.done.dot, soft: STATUS.done.dot + TINT, icon: glyph(STATUS.done.dot) };
    case "warning":
      return { base: PRIO.med.dot, text: PRIO.med.fg, soft: PRIO.med.dot + TINT, icon: glyph(PRIO.med.dot) };
    case "error":
      return { base: PRIO.high.dot, text: PRIO.high.fg, soft: PRIO.high.dot + TINT, icon: glyph(PRIO.high.dot) };
    case "info":
    default:
      return { base: C.accent ?? "", text: C.accentOnSoft ?? "", soft: C.accentSoft ?? "", icon: C.accent ?? "" };
  }
}

/** Maps a feedback tone to its outline glyph from the shared Icon family. */
const TONE_ICON: Record<FeedbackTone, IconName> = {
  info: "info",
  success: "check-circle",
  warning: "alert-triangle",
  error: "x-circle",
};

/**
 * Tone icon for Alert / feedback surfaces: the shared outline Icon drawn in the
 * tone's vivid colour. `color` is the tone's `base`; `size` matches the old
 * placeholder default.
 */
export function ToneIcon({
  tone,
  color,
  size = 20,
  style,
}: {
  tone: FeedbackTone;
  color: string;
  size?: number;
  style?: CSSProperties;
}) {
  return <Icon name={TONE_ICON[tone]} color={color} size={size} style={style} />;
}
