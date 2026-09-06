# @rukin/tokens

Design tokens for this UI kit. One W3C DTCG source of truth, built into two
consumable outputs, so a vanilla frontend and a React app can share the exact
same values.

## Layout

```
packages/tokens/
├── tokens/                      # DTCG JSON source of truth ($value / $type)
│   ├── primitive/               # layer 1 - raw values, no meaning
│   │   ├── color.json           #   palette ramps (blue / red / amber / green / violet / neutral)
│   │   ├── dimension.json       #   space (4-grid 1..8), radius (sm10/md16/lg24/pill), blur tiers
│   │   ├── typography.json      #   font size / weight scales + system sans stack
│   │   └── motion.json          #   durations + easing curves
│   ├── semantic/                # layer 2 - roles that reference primitives
│   │   └── color.json           #   theme.light + theme.dark modes, plus theme-independent status
│   └── optional/                # opt-in layers, kept separate on purpose
│       ├── glass.json           #   glassmorphism blur tiers + accent glow/shadow effects
│       └── display.json         #   display type + a dynamic per-context accent
├── style-dictionary.config.mjs  # build: DTCG -> outputs (custom formats, no value transforms)
└── build/                       # GENERATED (gitignored) - do not edit
    ├── tokens.css               #   :root + [data-theme="dark"] custom properties
    ├── tokens.ts                #   makeTheme()-compatible object for React
    ├── tokens.optional.css      #   the optional layers as CSS vars
    └── tokens.optional.ts       #   the same, as a JS object
```

## Two layers, and a reserved third

1. **primitive** - raw values under neutral names (`color.blue.400`, `space.4`,
   `radius.md`). No meaning, not tied to usage.
2. **semantic** - roles that alias primitives (`theme.dark.color.bg`,
   `theme.light.priority.high.fg`). Both themes live here as modes; only this
   layer knows about accent roles.
3. **component** - reserved. Per-component tokens get added only when a
   component actually needs its own; none does so far.

## Editing tokens

- Edit the JSON under `tokens/`. Keep the DTCG shape: every leaf has `$value` and
  `$type`; cross-layer links use `{group.name}` references, for example
  `"$value": "{color.blue.500}"`.
- Change a value in exactly one place (usually a primitive); semantic aliases
  follow on their own.
- Never edit `build/*` - it is regenerated.
- Optional layers stay in `tokens/optional/` and build to `tokens.optional.*`.
  Do not fold them into the default set: the default is a fixed blue accent plus
  colour-as-meaning.

## Building

```
npm install                                # once, from the repo root
npm --workspace packages/tokens run build
```

This produces the four files under `build/`. The build uses custom Style Dictionary
formats that walk the resolved token tree directly, so no unit-mangling
transforms run: `16px` stays `16px` in CSS and becomes the number `16` in TS.

## How a project consumes it

- **Vanilla** takes `build/tokens.css`: link it and read `var(--color-bg)`,
  `var(--space-4)`, `var(--radius-md)`. `[data-theme="dark"]` on a wrapper
  switches the semantic layer. The optional glass and display vars come from
  `build/tokens.optional.css`.
- **React** takes `build/tokens.ts`: it exports `FS`, `FW`, `R`, `SP`, `STATUS`,
  `FONT`, `MOTION` and `makeTheme(dark)`, which returns
  `{ C, AUTHORS, TAG_STYLE, PRIO, STATUS, dark }`. `@rukin/ui` re-exports the
  scales, so an app that already uses the components needs no separate import;
  `makeTheme` itself is not re-exported - there you use `ThemeProvider` and
  `useTheme`.
