/**
 * Orb - a decorative audio-reactive "conversation partner orb" for voice screens (the
 * language-practice call screen of one app and future voice features). Moved into
 * the kit as a canon component at the owner's request (15.07: "decorative elements
 * go into the kit too"), so that the pulsing gradient orb is reusable instead of
 * being copy-pasted from page to page.
 *
 * Its own signature palette (warm -> pink -> violet -> deep) is the orb's
 * recognisable look, it is NOT tied to the accent of the tokens (the kit accent is
 * blue; the orb is deliberately a gradient, the owner approved this look). It reacts
 * to the voice through the `level` prop (0..1), which the consumer sets ~30 times/s
 * from WebAudio.
 *
 * Props:
 *   level    - loudness 0..1, drives the glow/brightness/scale
 *   state    - 'idle' | 'active' | 'ended' (in ended: animations off, orb desaturated)
 *   speaker  - 'bot' | 'me' | null: who is speaking (me -> a green rim)
 *   size     - base diameter of the orb in px (118 by default; active grows it by itself)
 */
import type { CSSProperties } from "react";

export type OrbState = "idle" | "active" | "ended";
export type OrbSpeaker = "bot" | "me" | null;

export type OrbProps = {
  level?: number;
  state?: OrbState;
  speaker?: OrbSpeaker;
  size?: number;
  style?: CSSProperties;
};

const CSS = `
.ftorb-wrap{
  position:relative; width:var(--ftorb-size,118px); height:var(--ftorb-size,118px);
  transform:scale(calc(1 + var(--ftorb-lvl,0) * .12));
  transition:width .6s cubic-bezier(.4,0,.2,1), height .6s cubic-bezier(.4,0,.2,1),
             filter .6s, opacity .6s, transform .1s linear;
}
.ftorb-wrap[data-state="active"]{ --ftorb-size:158px; }
.ftorb-wrap[data-state="ended"]{ filter:saturate(.25); opacity:.55; transform:none; }
.ftorb-halo{
  position:absolute; inset:-32%; border-radius:50%;
  background:radial-gradient(closest-side, var(--ftorb-halo) 0%, transparent 74%);
  opacity:calc(var(--ftorb-lvl,0) * .9);
  transition:opacity .1s linear; pointer-events:none;
}
.ftorb-wrap[data-speaker="bot"] .ftorb-halo{ opacity:calc(.12 + var(--ftorb-lvl,0) * .88); }
.ftorb-wrap[data-speaker="me"]  .ftorb-halo{ opacity:calc(.18 + var(--ftorb-lvl,0) * .82); }
.ftorb-wrap[data-state="ended"] .ftorb-halo{ display:none; }
.ftorb-core{
  position:absolute; inset:0; border-radius:50%; overflow:hidden; isolation:isolate;
  background:var(--ftorb-deep);
  box-shadow:0 22px 52px -14px var(--ftorb-glow1), 0 4px 16px -6px var(--ftorb-glow2),
             inset 0 1px 1px rgba(255,255,255,.40);
  animation:ftorbBreathe 5.4s ease-in-out infinite; transition:box-shadow .4s;
}
.ftorb-wrap[data-state="active"] .ftorb-core{ animation-duration:3.4s; }
.ftorb-wrap[data-state="ended"]  .ftorb-core{ animation-play-state:paused; }
.ftorb-wrap[data-speaker="bot"] .ftorb-core{
  animation-duration:2.4s;
  box-shadow:0 28px 66px -12px var(--ftorb-glow1), 0 0 46px -4px var(--ftorb-glow2),
             inset 0 1px 1px rgba(255,255,255,.48);
}
.ftorb-wrap[data-speaker="me"] .ftorb-core{ animation-duration:5.4s; }
@keyframes ftorbBreathe{ 0%,100%{ transform:scale(1);} 50%{ transform:scale(1.055);} }
.ftorb-tint{
  position:absolute; inset:0; border-radius:50%;
  background:radial-gradient(122% 122% at 30% 22%,
    var(--ftorb-warm) 0%, var(--ftorb-a2) 30%, var(--ftorb-a1) 62%, var(--ftorb-deep) 100%);
  filter:brightness(calc(1 + var(--ftorb-lvl,0) * .2)) saturate(calc(1 + var(--ftorb-lvl,0) * .3));
  transition:filter .1s linear;
}
.ftorb-wrap[data-state="ended"] .ftorb-tint{ filter:none; }
.ftorb-aur{
  position:absolute; inset:-32%;
  background:conic-gradient(from 0deg, transparent 0deg, rgba(255,255,255,.5) 62deg,
    transparent 148deg, rgba(255,255,255,.26) 236deg, transparent 360deg);
  filter:blur(15px); opacity:.42; animation:ftorbSpin 15s linear infinite;
}
.ftorb-wrap[data-speaker="bot"] .ftorb-aur{ animation-duration:7s; }
@keyframes ftorbSpin{ to{ transform:rotate(360deg);} }
.ftorb-shine{
  position:absolute; inset:0; border-radius:50%;
  background:radial-gradient(48% 38% at 30% 18%, rgba(255,255,255,.48), transparent 70%);
}
.ftorb-ring{
  position:absolute; inset:-6px; border-radius:50%;
  border:1.5px solid var(--ftorb-a1); opacity:0; pointer-events:none;
}
.ftorb-wrap[data-state="active"] .ftorb-ring{ animation:ftorbRipple 4.2s ease-out infinite; }
.ftorb-wrap[data-state="active"] .ftorb-r2{ animation-delay:1.4s; }
.ftorb-wrap[data-state="active"] .ftorb-r3{ animation-delay:2.8s; }
.ftorb-wrap[data-speaker="bot"] .ftorb-ring{ animation-duration:2.6s; border-width:2px; }
/* "you are being heard": green ripple rings, clearly faster than the bot's violet
   ones - on a phone the state "I speak and I am heard" reads at once */
.ftorb-wrap[data-speaker="me"] .ftorb-ring{ border-color:var(--ftorb-ok); animation-duration:1.7s; border-width:2px; }
@keyframes ftorbRipple{ 0%{ transform:scale(1); opacity:.42;} 70%{ opacity:.10;} 100%{ transform:scale(1.92); opacity:0;} }
.ftorb-wrap::after{
  content:""; position:absolute; inset:-11px; border-radius:50%;
  border:2px solid var(--ftorb-ok); opacity:0; transform:scale(.94);
  transition:opacity .3s, transform .3s; pointer-events:none;
}
.ftorb-wrap[data-speaker="me"]::after{
  opacity:calc(.32 + var(--ftorb-lvl,0) * .55); transform:scale(1);
  animation:ftorbListen 1.2s ease-in-out infinite;
}
@keyframes ftorbListen{ 0%,100%{ transform:scale(1); opacity:.45;} 50%{ transform:scale(1.05); opacity:.9;} }
@media (prefers-reduced-motion: reduce){
  .ftorb-core,.ftorb-aur,.ftorb-ring,.ftorb-wrap::after{ animation:none !important; }
  .ftorb-wrap,.ftorb-core,.ftorb-tint,.ftorb-halo{ transition:none !important; }
}
`;

// The orb's signature palette (not from tokens - deliberately a gradient, owner-approved).
const PALETTE: CSSProperties = {
  ["--ftorb-warm" as string]: "#FF9E63",
  ["--ftorb-a2" as string]: "#F0658A",
  ["--ftorb-a1" as string]: "#6C5AE0",
  ["--ftorb-deep" as string]: "#3A2F86",
  ["--ftorb-glow1" as string]: "rgba(108,90,224,.18)",
  ["--ftorb-glow2" as string]: "rgba(240,101,138,.14)",
  ["--ftorb-halo" as string]: "rgba(108,90,224,.32)",
  ["--ftorb-ok" as string]: "#2FA45C",
};

export function Orb({ level = 0, state = "idle", speaker = null, size = 118, style }: OrbProps) {
  const wrapStyle: CSSProperties = {
    ...PALETTE,
    ["--ftorb-lvl" as string]: String(Math.max(0, Math.min(1, level))),
    ["--ftorb-size" as string]: `${size}px`,
    // for the "me" speaker the halo is recoloured green
    ...(speaker === "me" ? { ["--ftorb-halo" as string]: "rgba(47,164,92,.30)" } : null),
    ...style,
  };
  return (
    <div className="ftorb-wrap" data-state={state} data-speaker={speaker ?? undefined} style={wrapStyle}>
      <style>{CSS}</style>
      <div className="ftorb-halo" />
      <i className="ftorb-ring ftorb-r1" />
      <i className="ftorb-ring ftorb-r2" />
      <i className="ftorb-ring ftorb-r3" />
      <div className="ftorb-core">
        <div className="ftorb-tint" />
        <div className="ftorb-aur" />
        <div className="ftorb-shine" />
      </div>
    </div>
  );
}
