# UI kit

A small React UI kit I build my own apps on: design tokens, 58 components and a
live showcase you can click through.

**[Open the showcase →](https://alexander-rukin.github.io/ui-kit/)**

It exists because the apps kept re-inventing the same button, card and header,
and the copies drifted apart. Now there is one source: change a value here and
every app that consumes the kit changes with it.

## What is inside

| Package | What it is |
|---|---|
| `packages/tokens` | The design tokens. One W3C DTCG source, built into CSS variables and a TypeScript object, with light and dark as two modes of the same set. |
| `packages/ui` | 58 exported components plus three gesture hooks. Written from scratch rather than wrapped around another library; React is the only third-party runtime dependency. |
| `apps/kit` | The showcase: every component rendered live, with what it is, when to use it and the code to paste. |

Components cover foundation (tokens, 71 icons, dividers, links, banners, grid
and stack), navigation (app header, breadcrumbs, menu, stepper), forms (button,
input, textarea, search, checkbox, radio, switch, select, combobox, date picker,
tabs, form field), data (cards and bottom sheets, chips, tags, tiles, tables,
pagination, carousel, accordion, slider, badge, skeleton, progress) and feedback
(toast, alert, tooltip, popover, notification, empty state, modal, drawer).

The three hooks are the mobile gestures that are easy to get wrong, so they are
written once: `usePullToClose`, `useSwipeTabs`, `useLongPressReorder`. Their
haptics fire through the Telegram Mini Apps API when a page runs inside it, and
are a no-op everywhere else.

## Principles

- **No hardcoded design values.** A component reads colour, size, radius and
  timing from tokens. That is what makes theming a swap of one set rather than a
  second stylesheet.
- **Colour carries meaning, sparingly.** Priority and status are coloured;
  categories stay monochrome so they do not compete for attention.
- **Accessible by construction.** Real inputs behind custom visuals wherever the
  browser gives a usable one, and proper roles plus keyboard handling where it
  does not (the slider). Focus trapping in overlays, `aria-*` where it matters -
  rather than divs with click handlers.
- **The showcase is the documentation.** It renders the real components from
  `packages/ui`, so it cannot drift from the code. A generated
  [`AGENT-INDEX.md`](./packages/ui/AGENT-INDEX.md) gives a coding agent the same
  reference without opening a browser.

## Running it

```
npm install
npm run dev        # builds tokens, then serves the showcase on :5175
npm run build      # tokens + a static build of the showcase into apps/kit/dist
npm run typecheck  # builds tokens, then tsc over packages/ui and the showcase
```

Node 20 or newer.

## Using it in an app

```tsx
import { ThemeProvider, Button, Card, Tag } from "@rukin/ui";

<ThemeProvider dark={prefersDark}>
  <Card>
    <Tag name="documents" />
    <Button variant="primary" fullWidth>Save</Button>
  </Card>
</ThemeProvider>
```

These are workspace packages; nothing is published to npm. To use the kit in your
own project, vendor `packages/tokens` and `packages/ui` into your workspace, or
point your package manager at this repository.

## Licence

MIT - see [LICENSE](./LICENSE).
