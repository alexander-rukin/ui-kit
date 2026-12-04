# UI kit

A small React UI kit I build my own apps on: design tokens, 64 components and a
live showcase you can click through.

**[Open the showcase →](https://alexander-rukin.github.io/ui-kit/)**

It exists because the apps kept re-inventing the same button, card and header,
and the copies drifted apart. Now there is one source: change a value here and
every app that consumes the kit changes with it.

## What is inside

| Package | What it is |
|---|---|
| `packages/tokens` | The design tokens. One W3C DTCG source, built into CSS variables and a TypeScript object, with light and dark as two modes of the same set. |
| `packages/ui` | 64 components, 90 icons and a handful of hooks. Written from scratch rather than wrapped around another library; React is the only third-party runtime dependency. |
| `apps/kit` | The showcase: every component rendered live, with what it is, when to use it and the code to paste. |

Components cover foundation (tokens, icons, dividers, links, banners, grid and
stack), navigation (app header, breadcrumbs, menu, stepper), forms (button,
input, textarea, search, checkbox, radio, switch, select, combobox, date picker,
tabs, form field), data (cards and bottom sheets, chips, tags, tiles, tables,
pagination, carousel, accordion, slider, badge, skeleton, progress) and feedback
(toast, alert, tooltip, popover, notification, empty state, modal, drawer).

Three of the hooks are the mobile gestures that are easy to get wrong, so they
are written once: `usePullToClose`, `useSwipeTabs`, `useLongPressReorder`. Where
a gesture has haptic feedback, it fires through the Telegram Mini Apps API when
a page runs inside it, and is a no-op everywhere else.

## Principles

- **No hardcoded design values.** A component reads colour, size, radius and
  timing from tokens. That is what makes theming a swap of one set rather than a
  second stylesheet.
- **Colour carries meaning, sparingly.** Priority and status are coloured;
  categories stay monochrome so they do not compete for attention.
- **Accessible by construction.** Real inputs behind custom visuals wherever the
  browser gives a usable one, and proper roles plus keyboard handling where it
  does not (the slider). Focus trapping in overlays, one focus ring for every
  control, `aria-*` where it matters - rather than divs with click handlers.
- **The showcase is the documentation.** It renders the real components from
  `packages/ui`, so it cannot drift from the code. A generated
  [`AGENT-INDEX.md`](./packages/ui/AGENT-INDEX.md) gives a coding agent the same
  reference without opening a browser.

## Two languages

The kit speaks English and Russian. Its own strings - placeholders,
`aria-label`s, month names - live in one dictionary
(`packages/ui/src/strings.ts`) and follow the nearest `LangProvider`; a prop
always wins over the built-in string. `useLangPref()` keeps the reader's choice
and `LangToggle` is the button that flips it.

The showcase uses the same switch: the EN / RU button in its header changes
every description, demo and code sample. Its source carries the English text
and `apps/kit/src/i18n.ru.ts` holds the Russian.

## Running it

```
npm install
npm run dev        # builds tokens, then serves the showcase on :5175
npm run build      # tokens + a static build of the showcase into apps/kit/dist
npm run typecheck  # builds tokens, then tsc over packages/ui and the showcase
```

Node 20 or newer. The showcase is built for the `/ui-kit/` path; set `KIT_BASE`
to host it somewhere else, and `VITE_DEFAULT_LANG=ru` to open it in Russian.

## Using it in an app

```tsx
import { ThemeProvider, LangProvider, Button, Card, Tag } from "@rukin/ui";

<ThemeProvider dark={prefersDark}>
  <LangProvider lang="en">
    <Card>
      <Tag name="documents" />
      <Button variant="primary" fullWidth>Save</Button>
    </Card>
  </LangProvider>
</ThemeProvider>
```

These are workspace packages; nothing is published to npm. To use the kit in your
own project, vendor `packages/tokens` and `packages/ui` into your workspace, or
point your package manager at this repository.

## Licence

MIT - see [LICENSE](./LICENSE). The bundled typefaces, Google Sans Flex and
Golos Text, are under the SIL Open Font License 1.1; their licence texts sit
next to the font files in `packages/ui/src/fonts`.
