# @rukin/tokens

Design tokens for this UI kit. One W3C DTCG source of truth, built into two
outputs, so a vanilla page and a React app share the exact same values.

- `tokens/primitive` - raw values with no meaning: colour ramps, the spacing
  grid, radii, type scales, motion.
- `tokens/semantic` - roles that reference primitives, as `light` and `dark`
  modes of one set, plus the theme-independent status colours.
- `tokens/optional` - opt-in layers that are kept apart on purpose.

`npm run build` runs `style-dictionary.config.mjs` and writes `build/`
(generated, not committed): `tokens.css` with the custom properties and
`tokens.ts` with the object behind `makeTheme()`.

`python3 scripts/check-contrast.py build/tokens.css` checks the text and
background pairs of both themes against WCAG AA.
