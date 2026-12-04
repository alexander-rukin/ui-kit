/**
 * Style Dictionary build config for @rukin/tokens.
 *
 * One DTCG source of truth (tokens/) -> two consumable outputs:
 *   - build/tokens.css        CSS custom properties (:root + [data-theme="dark"]) for gym / vanilla
 *   - build/tokens.ts         makeTheme-compatible TS object for the tasks React app (ThemeCtx)
 *
 * Optional gym-only layers (glass tiers, Unbounded display type, dynamic accent) build to
 * separate files so they never pollute the canon:
 *   - build/tokens.optional.css
 *   - build/tokens.optional.ts
 *
 * Custom formats hand-walk the resolved token tree, so no value-mangling transforms are needed.
 */
import StyleDictionary from 'style-dictionary';

/* ------------------------------------------------------------------ helpers */
const isLeaf = (o) => o && typeof o === 'object' && ('$value' in o || 'value' in o);
const rawVal = (o) => (o.$value !== undefined ? o.$value : o.value);
// resolved value; arrays (fontFamily) joined CSS-ready, quoting multi-word family names
const cssVal = (o) => {
  const v = rawVal(o);
  return Array.isArray(v) ? v.map((s) => (/\s/.test(s) ? `'${s}'` : s)).join(', ') : v;
};
// numeric coercion for JS scales: "16px" -> 16, "999px" -> 999, 500 -> 500
const num = (v) => (typeof v === 'string' && v.endsWith('px') ? parseInt(v, 10) : v);

// walk a group node, calling fn(key, leafNode) for every direct leaf child
const eachLeaf = (node, fn) => {
  for (const [k, child] of Object.entries(node)) if (isLeaf(child)) fn(k, child);
};
// flatten a subtree into { "a-b-c": value } keyed by dash-joined path below `node`
const flatten = (node, prefix = []) => {
  const out = {};
  for (const [k, child] of Object.entries(node)) {
    if (k.startsWith('$')) continue;
    if (isLeaf(child)) out[[...prefix, k].join('-')] = cssVal(child);
    else Object.assign(out, flatten(child, [...prefix, k]));
  }
  return out;
};

const CAMEL = {
  'faint-line': 'faintLine', 'app-bg': 'appBg', 'accent-soft': 'accentSoft', 'accent-on-soft': 'accentOnSoft', 'on-accent': 'onAccent',
  'control-border': 'controlBorder', 'disabled-fill': 'disabledFill', 'accent-fill': 'accentFill', 'hover-overlay': 'hoverOverlay', 'hover-soft': 'hoverSoft', 'focus-ring': 'focusRing',
};
const camel = (k) => CAMEL[k] || k;

/* ------------------------------------------------------ theme data extractor */
// build a { C, PRIO, AGENT, TAG_STYLE, SOLID } record from one theme.<mode> subtree
function themeData(modeNode) {
  const C = {};
  eachLeaf(modeNode.color, (k, leaf) => { C[camel(k)] = rawVal(leaf); });
  C.shadow = rawVal(modeNode.shadow);
  C.shadowOverlay = rawVal(modeNode['shadow-overlay']);

  const PRIO = {};
  for (const p of ['high', 'med', 'low']) {
    const n = modeNode.priority[p];
    PRIO[p] = { label: rawVal(n.label), fg: rawVal(n.fg), dot: rawVal(n.dot) };
  }
  const AGENT = { fg: rawVal(modeNode.agent.fg), soft: rawVal(modeNode.agent.soft), fgOnSoft: rawVal(modeNode.agent['fg-on-soft']) };
  const TAG_STYLE = { bg: rawVal(modeNode.tag.bg), fg: rawVal(modeNode.tag.fg) };
  const SOLID = {};
  for (const k of ['neutral', 'success', 'warning', 'error']) {
    const n = modeNode.solid[k];
    SOLID[k] = { bg: rawVal(n.bg), fg: rawVal(n.fg) };
  }
  // Raised controls: gradient faces and their highlight / shadow parts.
  const RAISED = {};
  eachLeaf(modeNode.raised, (k, leaf) => { RAISED[k.replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = rawVal(leaf); });
  // Glass surfaces of the floating layers.
  const GLASS = {};
  eachLeaf(modeNode.glass, (k, leaf) => { GLASS[k.replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = rawVal(leaf); });
  return { C, PRIO, AGENT, TAG_STYLE, SOLID, RAISED, GLASS };
}

/* -------------------------------------------------------------- CSS: canon */
StyleDictionary.registerFormat({
  name: 'css/canon-themed',
  format: ({ dictionary }) => {
    const t = dictionary.tokens;
    const root = [];   // :root primitives + light semantic
    const dark = [];   // [data-theme="dark"] semantic overrides

    // primitives -> :root
    const prim = (group, prefix) => {
      if (!group) return;
      for (const [name, val] of Object.entries(flatten(group))) {
        root.push(`  --${prefix}-${name}: ${val};`);
      }
    };
    prim(t.color, 'color');
    prim(t.space, 'space');
    prim(t.radius, 'radius');
    prim(t.size, 'size');
    prim(t.blur, 'blur');
    prim(t.font?.size, 'font-size');
    prim(t.font?.weight, 'font-weight');
    if (t.font?.family) for (const [n, v] of Object.entries(flatten(t.font.family))) root.push(`  --font-family-${n}: ${v};`);
    prim(t.duration, 'duration');
    prim(t.easing, 'easing');

    // theme-independent status
    for (const [k, node] of Object.entries(t.status)) root.push(`  --status-${k}-dot: ${rawVal(node.dot)};`);

    // semantic modes: light -> :root, dark -> [data-theme="dark"]
    const emitMode = (modeNode, sink) => {
      for (const [name, val] of Object.entries(flatten(modeNode))) {
        if (name.endsWith('-label')) continue; // labels are text, not CSS vars
        sink.push(`  --${name}: ${val};`);
      }
    };
    emitMode(t.theme.light, root);
    emitMode(t.theme.dark, dark);

    return [
      '/* AUTO-GENERATED by Style Dictionary from packages/tokens/tokens. Do not edit by hand. */',
      ':root {',
      root.join('\n'),
      '}',
      '',
      '[data-theme="dark"] {',
      dark.join('\n'),
      '}',
      '',
    ].join('\n');
  },
});

/* --------------------------------------------------------------- TS: canon */
StyleDictionary.registerFormat({
  name: 'ts/theme-ctx',
  format: ({ dictionary }) => {
    const t = dictionary.tokens;
    const j = (o) => JSON.stringify(o);

    const FS = {}; eachLeaf(t.font.size, (k, l) => { FS[k] = num(rawVal(l)); });
    const FW = {}; eachLeaf(t.font.weight, (k, l) => { FW[k] = rawVal(l); });
    const R = {};  eachLeaf(t.radius, (k, l) => { R[k] = num(rawVal(l)); });
    const SP = {}; eachLeaf(t.space, (k, l) => { SP[k] = num(rawVal(l)); });
    const SIZE = {}; eachLeaf(t.size, (k, l) => { SIZE[k] = num(rawVal(l)); });
    const FONT = { sans: cssVal(t.font.family.sans) };
    const MOTION = { duration: {}, easing: {} };
    eachLeaf(t.duration, (k, l) => { MOTION.duration[k] = rawVal(l); });
    eachLeaf(t.easing, (k, l) => { MOTION.easing[k] = rawVal(l); });
    const STATUS = {};
    for (const [k, node] of Object.entries(t.status)) STATUS[k] = { label: rawVal(node.label), dot: rawVal(node.dot) };

    const light = themeData(t.theme.light);
    const dark = themeData(t.theme.dark);
    // Both modes must define the same colours: C is typed Record<string, string>,
    // so a key present in one mode only would compile and be undefined in the
    // other theme at runtime.
    const missing = [
      ...Object.keys(light.C).filter((k) => !(k in dark.C)),
      ...Object.keys(dark.C).filter((k) => !(k in light.C)),
    ];
    if (missing.length) throw new Error(`theme.light and theme.dark define different colours: ${missing.join(', ')}`);
    const raisedDiff = Object.keys(light.RAISED).filter((k) => !(k in dark.RAISED)).concat(Object.keys(dark.RAISED).filter((k) => !(k in light.RAISED)));
    if (raisedDiff.length) throw new Error(`theme.light and theme.dark define different raised.* tokens: ${raisedDiff.join(', ')}`);
    const glassDiff = Object.keys(light.GLASS).filter((k) => !(k in dark.GLASS)).concat(Object.keys(dark.GLASS).filter((k) => !(k in light.GLASS)));
    if (glassDiff.length) throw new Error(`theme.light and theme.dark define different glass.* tokens: ${glassDiff.join(', ')}`);

    return `/* AUTO-GENERATED by Style Dictionary from packages/tokens/tokens. Do not edit by hand. */
/* Shape mirrors the canonical makeTheme() of the design reference, so an app that used  */
/* that one adopts these tokens through ThemeCtx without any visual shift.               */

export const FS = ${j(FS)} as const;
export const FW = ${j(FW)} as const;
export const R = ${j(R)} as const;
export const SP = ${j(SP)} as const;
export const SIZE = ${j(SIZE)} as const;
export const FONT = ${j(FONT)} as const;
export const MOTION = ${j(MOTION)} as const;
export const STATUS = ${j(STATUS)} as const;

type Prio = { label: string; fg: string; dot: string };
type Fill = { bg: string; fg: string };
type ThemeData = {
  C: Record<string, string>;
  PRIO: { high: Prio; med: Prio; low: Prio };
  AGENT: { fg: string; soft: string; fgOnSoft: string };
  TAG_STYLE: { bg: string; fg: string };
  SOLID: { neutral: Fill; success: Fill; warning: Fill; error: Fill };
  RAISED: {
    fill: string; fillHover: string; fillPressed: string; inset: string; drop: string;
    accentFill: string; accentInset: string; accentDrop: string;
    tonalFill: string; edge: string; knobFill: string; knobShadow: string;
  };
  GLASS: {
    fill: string; sheetFill: string; barFill: string; filter: string;
    rim: string; drop: string; hover: string;
  };
};

const _light: ThemeData = ${j(light)};
const _dark: ThemeData = ${j(dark)};

export function makeTheme(dark: boolean) {
  const t = dark ? _dark : _light;
  const C = t.C;
  // fgOnSoft keeps 4.5:1 on the soft background; use fg on page/card
  // backgrounds and fgOnSoft when the byline sits on soft.
  const AUTHORS = {
    person: { fg: C.body,     fgOnSoft: C.body,           soft: C.canvas,     mark: "" },
    agent:  { fg: t.AGENT.fg, fgOnSoft: t.AGENT.fgOnSoft, soft: t.AGENT.soft, mark: "◆ " },
    system: { fg: C.muted,    fgOnSoft: C.muted,          soft: C.canvas,     mark: "" },
  };
  return { C, AUTHORS, TAG_STYLE: t.TAG_STYLE, PRIO: t.PRIO, STATUS, SOLID: t.SOLID, RAISED: t.RAISED, GLASS: t.GLASS, dark };
}

export const light = makeTheme(false);
export const dark = makeTheme(true);
`;
  },
});

/* --------------------------------------------------- generic optional formats */
StyleDictionary.registerFormat({
  name: 'css/flat-root',
  format: ({ dictionary }) => {
    const lines = Object.entries(flatten(dictionary.tokens)).map(([k, v]) => `  --${k}: ${v};`);
    return `/* AUTO-GENERATED optional layer. Do not edit by hand. */\n:root {\n${lines.join('\n')}\n}\n`;
  },
});
StyleDictionary.registerFormat({
  name: 'ts/optional-module',
  format: ({ dictionary }) => {
    // rebuild a nested plain object of resolved values for JS consumption
    const build = (node) => {
      if (isLeaf(node)) return cssVal(node);
      const o = {};
      for (const [k, child] of Object.entries(node)) if (!k.startsWith('$')) o[k] = build(child);
      return o;
    };
    return `/* AUTO-GENERATED optional layer (gym glass / display type / dynamic accent). Do not edit by hand. */\nexport const optional = ${JSON.stringify(build(dictionary.tokens), null, 2)} as const;\n`;
  },
});

/* ----------------------------------------------------------------- instances */
const canon = new StyleDictionary({
  usesDtcg: true,
  source: ['tokens/primitive/*.json', 'tokens/semantic/*.json'],
  platforms: {
    css: { transforms: ['name/kebab'], buildPath: 'build/', files: [{ destination: 'tokens.css', format: 'css/canon-themed' }] },
    ts:  { transforms: ['name/kebab'], buildPath: 'build/', files: [{ destination: 'tokens.ts', format: 'ts/theme-ctx' }] },
  },
});

const optional = new StyleDictionary({
  usesDtcg: true,
  source: ['tokens/optional/*.json'],
  platforms: {
    css: { transforms: ['name/kebab'], buildPath: 'build/', files: [{ destination: 'tokens.optional.css', format: 'css/flat-root' }] },
    ts:  { transforms: ['name/kebab'], buildPath: 'build/', files: [{ destination: 'tokens.optional.ts', format: 'ts/optional-module' }] },
  },
});

await canon.buildAllPlatforms();
await optional.buildAllPlatforms();
console.log('tokens built -> build/tokens.css, build/tokens.ts, build/tokens.optional.css, build/tokens.optional.ts');
