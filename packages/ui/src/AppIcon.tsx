/**
 * AppIcon - the launcher tile icon of an app in the hub.
 *
 * A 46x46 rounded square filled with the app's own two-stop gradient (a brand
 * mark, the same in both themes) and a white glyph on top. The gradients live
 * in the optional token layer (app-icon.tone.<app>), the glyphs here, so the
 * hub and any app header draw the same mark from one source.
 *
 * The gradient id comes from useId: two copies of one icon on a page (the
 * favourites tab next to the full list) no longer share an id.
 */
import { useId, type ReactNode } from "react";
import { optional } from "@rukin/tokens/build/tokens.optional";

const AI = optional["app-icon"];

export type AppIconName = keyof typeof AI.tone;

export type AppIconProps = {
  name: AppIconName;
  /** Rendered size in px; the drawing stays on its 46 grid. */
  size?: number;
};

type Tone = { from: string; to: string; mark?: string };

/* Glyphs on the 46 grid. `g` is the glyph colour, `t` the tone (some marks cut
   a hole in the glyph with the gradient's dark stop, redstone has its own red). */
const GLYPHS: Record<AppIconName, (g: string, t: Tone) => ReactNode> = {
  tasks: (g) => (
    <g stroke={g} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 18l2 2 3.6-3.6" /><path d="M25 18.5h6.5" />
      <path d="M15 27.5l2 2 3.6-3.6" /><path d="M25 28h6.5" />
    </g>
  ),
  status: (g) => (
    <path d="M13 24h4.5l3-8 4.5 15 3.2-7h4.8" stroke={g} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  ),
  de: (g, t) => (
    <>
      <path fill={g} d="M16 14h14a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4h-8l-5.5 4.2a0.8 0.8 0 0 1-1.3-0.65V28a4 4 0 0 1-3.2-3.9V18a4 4 0 0 1 4-4z" />
      <g fill={t.to}><circle cx="19.5" cy="21" r="1.5" /><circle cx="24" cy="21" r="1.5" /><circle cx="28.5" cy="21" r="1.5" /></g>
    </>
  ),
  digest: (g) => (
    <>
      <path fill={g} d="M22.5 13l2.1 6.4 6.4 2.1-6.4 2.1-2.1 6.4-2.1-6.4-6.4-2.1 6.4-2.1z" />
      <path fill={g} opacity="0.85" d="M30.5 26l0.85 2.35 2.35 0.85-2.35 0.85L30.5 32.4l-0.85-2.35L27.3 29.2l2.35-0.85z" />
    </>
  ),
  priemy: (g) => (
    <>
      <circle cx="23" cy="23" r="10" stroke={g} strokeWidth="2.4" fill="none" />
      <circle cx="23" cy="23" r="4.5" stroke={g} strokeWidth="2.4" fill="none" />
      <circle cx="23" cy="23" r="1.4" fill={g} />
    </>
  ),
  energy: (g) => <path fill={g} d="M25.5 12l-9 13h6l-2 9 9-13h-6z" />,
  redstone: (g, t) => (
    <>
      <g stroke={t.mark} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 30h8l3-6h9" />
      </g>
      <circle cx="13" cy="30" r="2.6" fill={t.mark} />
      <rect x="30" y="15" width="6" height="6" rx="1.2" fill={g} />
    </>
  ),
  gym: (g) => (
    <g stroke={g} strokeWidth="2.4" strokeLinecap="round">
      <path d="M17 23h12" /><path d="M15.5 18.5v9" /><path d="M18.8 20v6" />
      <path d="M30.5 18.5v9" /><path d="M27.2 20v6" />
    </g>
  ),
  triage: (g) => (
    <>
      <path d="M14 17.5l3 3 6-6" stroke={g} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14 28.5l3 3 6-6" stroke={g} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M27 18.5h6M27 29.5h6" stroke={g} strokeWidth="2.4" strokeLinecap="round" />
    </>
  ),
  agents: (g) => (
    <>
      <rect x="12" y="14" width="22" height="18" rx="3" stroke={g} strokeWidth="2.2" fill="none" />
      <g stroke={g} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16.5 20.5l3 2.5-3 2.5" /><path d="M22.5 26h6" />
      </g>
    </>
  ),
  kit: (g) => (
    <g fill={g}>
      <rect x="13" y="13" width="9" height="9" rx="2.5" />
      <rect x="24" y="13" width="9" height="9" rx="2.5" />
      <rect x="13" y="24" width="9" height="9" rx="2.5" />
      <rect x="24" y="24" width="9" height="9" rx="2.5" />
    </g>
  ),
  mobbin: (g) => (
    <g fill={g}>
      <rect x="13" y="13" width="11" height="7" rx="2.2" />
      <rect x="26" y="13" width="7" height="7" rx="2.2" />
      <rect x="13" y="22" width="7" height="11" rx="2.2" />
      <rect x="22" y="22" width="11" height="11" rx="2.2" />
    </g>
  ),
  recipes: (g) => (
    <>
      <rect x="14" y="21" width="18" height="13" rx="4" fill={g} />
      <rect x="12" y="18.5" width="22" height="2.6" rx="1.3" fill={g} />
      <rect x="21.4" y="14.4" width="3.2" height="3.2" rx="1.6" fill={g} />
    </>
  ),
  photo: (g, t) => (
    <>
      <rect x="11" y="16" width="24" height="16" rx="4" fill={g} />
      <rect x="18.6" y="12.8" width="8.8" height="3.8" rx="1.6" fill={g} />
      <circle cx="23" cy="24.2" r="4.6" fill={t.to} />
    </>
  ),
  syntx: (g, t) => (
    <>
      <rect x="10.5" y="12" width="15" height="15" rx="3.4" fill={g} opacity=".55" />
      <rect x="20.5" y="19" width="15" height="15" rx="3.4" fill={g} />
      <path d="M28 23.6 L29.35 26.65 L32.4 28 L29.35 29.35 L28 32.4 L26.65 29.35 L23.6 28 L26.65 26.65 Z" fill={t.to} />
    </>
  ),
  jobs: (g) => (
    <>
      <rect x="11" y="17.5" width="24" height="16" rx="3.2" stroke={g} strokeWidth="2.4" fill="none" />
      <path d="M18.5 17.5v-2.2a2.2 2.2 0 0 1 2.2-2.2h4.6a2.2 2.2 0 0 1 2.2 2.2v2.2" stroke={g} strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <path d="M11 24h24" stroke={g} strokeWidth="2.4" strokeLinecap="round" />
    </>
  ),
  build: (g) => (
    <g stroke={g} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d="M12 21l11-8 11 8" />
      <path d="M15 19v14h16V19" />
      <path d="M20 33v-7h6v7" />
    </g>
  ),
  gens: (g) => (
    <>
      <rect x="12" y="13" width="9" height="9" rx="2.4" fill={g} />
      <rect x="12" y="24" width="9" height="9" rx="2.4" fill={g} opacity=".7" />
      <g stroke={g} strokeWidth="2.4" strokeLinecap="round">
        <path d="M25 16h9" /><path d="M25 20h5" />
        <path d="M25 27h9" /><path d="M25 31h5" />
      </g>
    </>
  ),
  vitals: (g) => (
    <path d="M10 25.5h5.4l2.6-6.4 3.4 12 3.2-9.2 2.2 3.6H36"
      stroke={g} strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  ),
  // Two chain links on a diagonal, the common "link" mark, spanning 13..33.
  // A test card with a tick: the citizenship test trainer (Leben in Deutschland).
  lid: (g) => (
    <g stroke={g} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none">
      <rect x="13" y="12" width="20" height="22" rx="4" />
      <path d="M18 23.5l3.4 3.4 6.6-7.4" />
    </g>
  ),
  // A pie chart: the ring of the finance app with its biggest slice filled.
  finance: (g) => (
    <g stroke={g} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="23" cy="23" r="10" fill="none" />
      <path d="M23 23V13a10 10 0 0 1 10 10z" fill={g} />
    </g>
  ),
  links: (g) => (
    <g stroke={g} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d="M21.16 23.92a4.6 4.6 0 0 0 6.94.5l2.76-2.76a4.6 4.6 0 0 0-6.5-6.5l-1.58 1.57" />
      <path d="M24.84 22.08a4.6 4.6 0 0 0-6.94-.5l-2.76 2.76a4.6 4.6 0 0 0 6.5 6.5l1.57-1.57" />
    </g>
  ),
};

export function AppIcon({ name, size = 46 }: AppIconProps) {
  const id = `app-icon-${useId().replace(/:/g, "")}`;
  const tone: Tone = AI.tone[name];
  return (
    <svg viewBox="0 0 46 46" fill="none" xmlns="http://www.w3.org/2000/svg" width={size} height={size}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="46" y2="46" gradientUnits="userSpaceOnUse">
          <stop stopColor={tone.from} /><stop offset="1" stopColor={tone.to} />
        </linearGradient>
      </defs>
      <rect width="46" height="46" rx="13" fill={`url(#${id})`} />
      {GLYPHS[name](AI.glyph, tone)}
    </svg>
  );
}
