# @rukin/ui

The React component library of this kit: 58 components, written from scratch
rather than wrapped around another library. React is the only third-party
runtime dependency; the only other one is the kit's own `@rukin/tokens`.

Every colour, size, radius and timing comes from `@rukin/tokens`. There are no
hardcoded design values in a component - that is what makes the light/dark swap
a change of one token set rather than a second stylesheet.

## Import

```tsx
import { ThemeProvider, Button, Card, DetailSheet, Tag, PrioTag, Author } from "@rukin/ui";

function Root() {
  return (
    <ThemeProvider dark={false}>
      <Button variant="primary" fullWidth>Save</Button>
    </ThemeProvider>
  );
}
```

Wrap the tree in `<ThemeProvider dark={...}>` once. Components read theme colours
(accent, priority, status, agent) through `useTheme()`.

The token scales are re-exported for convenience, so an app needs one import
path: `FS`, `FW`, `R`, `SP`, `FONT`, `MOTION`, `STATUS`, plus `useTheme`,
`keyframes` and `ANIM`.

## What is in here

The full list, with the props of every component, is generated from the sources:

- [`AGENT-INDEX.md`](./AGENT-INDEX.md) - the machine-readable reference, kept in
  sync by `node scripts/gen-agent-index.mjs` (`npm run agent-index` from the
  repository root).
- The showcase (`apps/kit`) - the same components rendered live, with a note on
  what each one is for and when to reach for it.

Groups: foundation (tokens, icons, divider, links, banners, grid and stack),
navigation (app header, breadcrumbs, menu, stepper), forms (button, input,
textarea, search, checkbox, radio, switch, select, combobox, date picker, tabs,
form field), data (cards and sheets, chips, tags, tiles, tables, pagination,
carousel, accordion, slider, badge, skeleton, progress) and feedback (toast,
alert, tooltip, popover, notification, empty state, modal, drawer).

Three gesture hooks ship with it: `usePullToClose` (pull a sheet down to close),
`useSwipeTabs` (a horizontal swipe switches tabs) and `useLongPressReorder`
(long press to pick a row up and drag it). Haptics inside them go through the
Telegram Mini Apps API when the page runs there, and do nothing elsewhere.

## Glass tiers (opt-in)

`Card` looks flat by default (card background plus a soft shadow or a hairline in
dark). Passing `glass="card" | "raised" | "overlay" | "subtle"` applies the
matching backdrop blur from the optional token layer. It stays opt-in: the
default surface is not glass.

## Typecheck

```
npm --workspace packages/ui run typecheck
```

There is no emit step - `npm run build` here is the same typecheck. Consumers
take the `.tsx` sources through the workspace, the same way the tokens package
is consumed.
