/**
 * Whole screens, not separate components.
 *
 * The first is the morning sleep summary from Apple Health (a keynote frame,
 * September 2026). The point of the section: to try SOMEONE ELSE'S layering on
 * our screen. The background and the card are colour-picked from the frame,
 * there is no shadow - the card is separated from the background only by tone
 * and rounding. The font, sizes, spacing and radii are our tokens.
 *
 * The data is made up for the mock-up and is the same on every render - this
 * is a showcase, not an app. The live sleep figures live in a separate app.
 */
import type { ReactNode } from "react";
import { Card, useTheme, FS, FW, R, SP } from "@rukin/ui";
import { perLang, tr } from "./i18n";

/* ── Surfaces: the original's gradient recomputed for our accent ────────────
   In the frame the background is not flat: from top to bottom it darkens
   (L 93 -> 89) and shifts the hue from violet 250° to blue 224°. The card also
   has a slight gradient and is almost white. We take the same mechanics - the
   same lightness step, the same technique "the card is separated by tone, not
   by shadow" - but on the hue of our accent 2F6FE0, that is 218°. The result is
   the kit's bluish palette, not Apple's lilac one.

   The values are computed from the accent (HSL 218°) and live only here: they
   are NOT tokens, do not copy them into apps. Contrast is checked: ink 13.2,
   body 5.23 on the darkest part of the background, muted inside the card 4.64. */
const LIGHT_SURFACE = {
  page: "linear-gradient(180deg, #EDF0F5 0%, #DDE3EE 100%)",
  card: "linear-gradient(180deg, #F8FAFD 0%, #F2F5FA 100%)",
  line: "#D8DEE8",
};

function useSurface(shadow: boolean) {
  const { C, dark } = useTheme();
  const box = shadow ? C.shadow : "none";
  if (dark) {
    // In the dark theme the kit tokens already give the right layering: the card is lighter
    // than the background, a hairline border replaces the shadow. No gradient there.
    return { page: C.appBg, card: C.card, border: C.hairline, shadow: box, line: C.hairline };
  }
  return { ...LIGHT_SURFACE, border: "transparent", shadow: box };
}

/* ── Hypnogram ──────────────────────────────────────────────────────────────
   Four lanes across the night. The colours are our one accent colour at different
   densities plus the red from PRIO for awakenings: the kit has no palette for
   charts, and inventing four hex values of our own for one picture is exactly
   what tokens protect against. Sleep depth maps to the density of the colour. */
type Stage = { key: string; label: string; time: string; alpha: number };

const STAGES = perLang((): Stage[] => [
  { key: "awake", label: tr("Awake"), time: tr("14 min"), alpha: 0 },
  { key: "rem", label: tr("REM"), time: tr("1 h 3 min"), alpha: 0.45 },
  { key: "core", label: tr("Core"), time: tr("5 h 33 min"), alpha: 0.7 },
  { key: "deep", label: tr("Deep"), time: tr("36 min"), alpha: 1 },
]);

/** The night as fractions from 0 to 1: [start, end, lane]. */
const NIGHT: Array<[number, number, number]> = [
  [0.0, 0.04, 0], [0.04, 0.1, 2], [0.1, 0.17, 3], [0.17, 0.21, 2],
  [0.21, 0.24, 1], [0.24, 0.33, 2], [0.33, 0.36, 3], [0.36, 0.4, 2],
  [0.4, 0.44, 1], [0.44, 0.47, 0], [0.47, 0.55, 2], [0.55, 0.59, 1],
  [0.59, 0.66, 2], [0.66, 0.69, 3], [0.69, 0.74, 2], [0.74, 0.79, 1],
  [0.79, 0.83, 0], [0.83, 0.91, 2], [0.91, 0.95, 1], [0.95, 1.0, 2],
];

function Hypnogram() {
  const { C, PRIO } = useTheme();
  const H = 64;
  const lane = H / STAGES().length;
  return (
    <svg viewBox={`0 0 100 ${H}`} preserveAspectRatio="none" style={{ width: "100%", height: H }}>
      {NIGHT.map(([from, to, row], i) => {
        const alpha = STAGES()[row]?.alpha ?? 1;
        const fill = row === 0 ? PRIO.high.dot : C.accent;
        return (
          <rect
            key={i}
            x={from * 100}
            y={row * lane + lane * 0.15}
            width={Math.max((to - from) * 100, 0.6)}
            height={lane * 0.7}
            rx={0.8}
            fill={fill}
            fillOpacity={row === 0 ? 1 : alpha}
          />
        );
      })}
    </svg>
  );
}

/* ── Score ring ────────────────────────────────────────────────────────────
   The kit has no component for a ring: Progress draws a bar. Built from SVG,
   but every colour and size is a token. */
function ScoreRing({ value, size = 64 }: { value: number; size?: number }) {
  const { C } = useTheme();
  const stroke = size / 8;
  const r = (size - stroke) / 2;
  const len = 2 * Math.PI * r;
  return (
    <div style={{ position: "relative", width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        {/* The ring track is the same accent at half strength: a grey faintLine on a
            bluish card reads as dirt. */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={C.accent}
          strokeOpacity={0.15}
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={C.accent}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${(len * value) / 100} ${len}`}
        />
      </svg>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          // xs in the small ring: base-size digits touched the stroke of a 28px ring.
          fontSize: size > 48 ? FS.xl : FS.xs,
          fontWeight: FW.semibold,
          color: C.ink,
          letterSpacing: "-0.02em",
        }}
      >
        {value}
      </div>
    </div>
  );
}

/** A metric chip in the top strip: ring, label, state. */
function MetricChip({ value, name, state }: { value: number; name: string; state: string }) {
  const { C } = useTheme();
  const S = useSurface(false);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: SP[2],
        padding: `${SP[2]}px ${SP[3]}px ${SP[2]}px ${SP[2]}px`,
        background: S.card,
        border: `1px solid ${S.line}`,
        borderRadius: R.pill,
        flexShrink: 0,
      }}
    >
      <ScoreRing value={value} size={28} />
      <div style={{ lineHeight: 1.25 }}>
        <div style={{ fontSize: FS.xs, color: C.muted }}>{name}</div>
        <div style={{ fontSize: FS.sm, fontWeight: FW.medium, color: C.ink }}>{state}</div>
      </div>
    </div>
  );
}

/** Right-edge fade of the metric strip. A mask reads only the alpha, so the
    keyword is an opacity here, not a colour of the palette. */
const STRIP_FADE = `linear-gradient(to right, black calc(100% - ${SP[6]}px), transparent)`;

function CardLabel({ children }: { children: ReactNode }) {
  const { C } = useTheme();
  return <div style={{ fontSize: FS.xs, color: C.muted }}>{children}</div>;
}

/* ── Screen ────────────────────────────────────────────────────────────────*/

export function HealthInsightsScreen() {
  const { C, PRIO } = useTheme();
  const S = useSurface(true);
  // The owner chose the shadow by eye on a segmented switch on 11.09: a 6% lightness
  // step was enough for the card to read, but without a shadow there was no depth.
  const cardStyle = { background: S.card, boxShadow: S.shadow, border: `1px solid ${S.border}` };

  return (
    <div
      id="screen-health-demo"
      style={{
        width: 390,
        maxWidth: "100%",
        background: S.page,
        borderRadius: R.lg,
        border: `1px solid ${S.line}`,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Metric strip: horizontal scroll, as in the original's header */}
      <div
        style={{
          display: "flex",
          gap: SP[2],
          padding: `${SP[3]}px ${SP[6]}px ${SP[3]}px ${SP[4]}px`,
          overflowX: "auto",
          borderBottom: `1px solid ${S.line}`,
          // The strip scrolls sideways. Without a cue the chip cut by the frame
          // read as a layout bug, so the right edge fades out; the end padding
          // is as wide as the fade, and the last chip is clear when scrolled to.
          maskImage: STRIP_FADE,
          WebkitMaskImage: STRIP_FADE,
        }}
      >
        <MetricChip value={84} name={tr("Sleep")} state={tr("High")} />
        <MetricChip value={70} name={tr("Readiness")} state={tr("Ready")} />
        <MetricChip value={56} name={tr("Activity")} state={tr("Below normal")} />
      </div>

      <div style={{ padding: `${SP[5]}px ${SP[4]}px ${SP[3]}px` }}>
        <h1
          style={{
            margin: 0,
            fontSize: FS.xxl,
            fontWeight: FW.bold,
            color: C.ink,
            letterSpacing: "-0.02em",
          }}
        >
          {tr("A good night")}
        </h1>
        <p style={{ margin: `${SP[2]}px 0 0`, fontSize: FS.base, color: C.body, lineHeight: 1.45 }}>
          {tr("You slept an hour longer than the night before, and that raised your sleep score.")}
        </p>
      </div>

      <div style={{ padding: `0 ${SP[4]}px` }}>
        {/* Sleep */}
        <Card style={cardStyle}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: SP[3] }}>
            <div>
              <CardLabel>{tr("Sleep")}</CardLabel>
              <div style={{ fontSize: FS.lg, fontWeight: FW.semibold, color: C.ink, marginTop: SP[1] }}>
                {tr("High score")}
              </div>
              <div style={{ marginTop: SP[3] }}>
                <CardLabel>{tr("Duration")}</CardLabel>
                <div style={{ fontSize: FS.lg, fontWeight: FW.semibold, color: C.ink, marginTop: SP[1] }}>
                  {tr("7 h 12 min")}
                </div>
              </div>
            </div>
            <ScoreRing value={84} />
          </div>

          <div style={{ display: "flex", gap: SP[4], marginTop: SP[4], alignItems: "center" }}>
            <div style={{ flexShrink: 0 }}>
              {STAGES().map((s) => (
                <div
                  key={s.key}
                  style={{ display: "flex", alignItems: "center", gap: SP[2], marginBottom: SP[1] }}
                >
                  <span
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: R.pill,
                      background: s.key === "awake" ? PRIO.high.dot : C.accent,
                      opacity: s.key === "awake" ? 1 : s.alpha,
                      flexShrink: 0,
                    }}
                  />
                  <span style={{ fontSize: FS.xs, color: C.muted, width: 96 }}>{s.label}</span>
                  <span style={{ fontSize: FS.xs, color: C.ink, fontWeight: FW.medium }}>{s.time}</span>
                </div>
              ))}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <Hypnogram />
            </div>
          </div>

          <div
            style={{
              marginTop: SP[4],
              paddingTop: SP[3],
              borderTop: `1px solid ${S.line}`,
              fontSize: FS.sm,
              color: C.body,
              lineHeight: 1.45,
            }}
          >
            {tr("You hardly woke up during the night - hence the high score.")}
          </div>
        </Card>

        {/* Readiness */}
        <Card style={cardStyle}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: SP[3] }}>
            <div>
              <CardLabel>{tr("Readiness")}</CardLabel>
              <div style={{ fontSize: FS.lg, fontWeight: FW.semibold, color: C.ink, marginTop: SP[1] }}>
                {tr("Ready")}
              </div>
            </div>
            <ScoreRing value={70} size={56} />
          </div>
          <div style={{ marginTop: SP[2], fontSize: FS.sm, color: C.body, lineHeight: 1.45 }}>
            {tr("Your load has been lower than usual over the last few days, and the other metrics are within the normal range. Looks like you can add a bit more.")}
          </div>
        </Card>
      </div>

      {/* Bottom navigation */}
      <div
        style={{
          marginTop: SP[2],
          display: "flex",
          borderTop: `1px solid ${S.line}`,
          background: S.card,
        }}
      >
        {[
          { name: tr("Summary"), active: true },
          { name: tr("Trends"), active: false },
          { name: tr("Everything"), active: false },
        ].map((t) => (
          <div
            key={t.name}
            style={{
              flex: 1,
              textAlign: "center",
              padding: `${SP[3]}px 0 ${SP[4]}px`,
              fontSize: FS.xs,
              fontWeight: t.active ? FW.medium : FW.regular,
              // accentOnSoft (5.6:1): the plain accent is 4.7:1 by its values and
              // measured 4.4:1 in pixels at this 12px size.
              color: t.active ? C.accentOnSoft : C.muted,
            }}
          >
            {t.name}
          </div>
        ))}
      </div>
    </div>
  );
}
