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
import type { IconName } from "./Icon";

export type FeedbackTone = "info" | "success" | "warning" | "error";

export type ToneColors = { base: string; text: string; soft: string };

/** ~10% alpha tint appended to a 6-digit hex (#RRGGBB -> #RRGGBB1A). */
const TINT = "1A";

export function toneColors(t: Theme, tone: FeedbackTone): ToneColors {
  const { C, PRIO } = t;
  switch (tone) {
    case "success":
      return { base: STATUS.done.dot, text: STATUS.done.dot, soft: STATUS.done.dot + TINT };
    case "warning":
      return { base: PRIO.med.dot, text: PRIO.med.fg, soft: PRIO.med.dot + TINT };
    case "error":
      return { base: PRIO.high.dot, text: PRIO.high.fg, soft: PRIO.high.dot + TINT };
    case "info":
    default:
      return { base: C.accent ?? "", text: C.accent ?? "", soft: C.accentSoft ?? "" };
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
