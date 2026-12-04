# @rukin/ui

The React components of this UI kit: 65 components, 90 icons and a few
hooks. They read every colour, size, radius and timing from `@rukin/tokens`
through `useTheme()`, so a theme is a swap of one token set.

```tsx
import { ThemeProvider, Button, Card, Tag } from "@rukin/ui";

<ThemeProvider dark={prefersDark}>
  <Card>
    <Tag name="documents" />
    <Button variant="primary" fullWidth>Save</Button>
  </Card>
</ThemeProvider>
```

- `src/index.ts` is the public surface: everything an app may import.
- `src/strings.ts` holds the kit's own interface strings in English and Russian;
  wrap an app in `LangProvider` to pick the language.
- `src/fonts.css` declares the kit typefaces; it is imported by `src/index.ts`.
- `AGENT-INDEX.md` and `kit-spec.json` are the same reference for a coding agent
  and for tooling: props with their defaults, variants and the real token keys.
  Both are generated - `npm run spec` rewrites them, `npm run spec:check` tells
  whether they are stale.
- The live reference is the showcase in `apps/kit`.

`npm run typecheck` runs `tsc --noEmit` over the package.
