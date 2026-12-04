# UI kit: reference for a coding agent

Generated from the sources: `node packages/ui/scripts/build-kit-spec.mjs`.
Do not edit by hand - it will be overwritten. The machine version of the same is `kit-spec.json`.
The human version is the showcase in `apps/kit`.

Always import from the package root:

```ts
import { Button, Card, DetailSheet } from "@rukin/ui";
import { C, FS, FW, R, SP, FONT } from "@rukin/tokens";
```

## Tokens (the real keys - do not invent your own)

- **FS**: xs=12, sm=13, base=15, lg=17, xl=22, xxl=27, field=16
- **FW**: regular=400, medium=500, semibold=600, bold=700, heavy=800
- **R**: sm=10, md=16, lg=24, pill=999
- **SP**: 1=4, 2=8, 3=12, 4=16, 5=20, 6=24, 7=32, 8=48
- **SIZE**: field=48
- **FONT**: sans='Google Sans Flex', 'Golos Text', -apple…
- **MOTION**: duration={pop|fade|sheet|swipe}, easing={standard|ease}
- **STATUS**: inbox={label|dot}, progress={label|dot}, review={label|dot}, done={label|dot}
- **C** (colours) - only through `makeTheme(dark)`, not a separate export: ink, body, muted, faintLine, hairline, controlBorder, track, disabledFill, bg, card, canvas, hover, hoverSoft, hoverOverlay, appBg, accent, accentFill, focusRing, accentSoft, accentOnSoft, onAccent, shadow, shadowOverlay
- **PRIO**: high, med, low (each: label, fg, dot)
- `makeTheme(dark)` returns: C, AUTHORS, TAG_STYLE, PRIO, STATUS, SOLID, dark
- **SOLID** (a fill + the text on it, 4.5:1 contrast in both themes): neutral, success, warning, error (each: bg, fg)
- Theme flag: dark comes next to C, not inside it - `const { C, PRIO, STATUS, dark } = useTheme()`

## Components (65)

### Accordion  `Accordion.tsx`
Accordion - collapsible sections (spoilers).
```ts
items: AccordionItem[]
mode?: "single" | "multiple" = "single"   // "single" (default) closes others on open; "multiple" allows many open.
openIds?: string[]   // Controlled set of open ids.
onOpenChange?: (openIds: string[]) => void
defaultOpenIds?: string[] = []   // Uncontrolled initial open ids.
style?: CSSProperties
```
Variants: mode = single | multiple

### Alert  `Alert.tsx`
Alert / Infobox - a static in-flow notice (not an overlay).
```ts
tone?: FeedbackTone = "info"
title?: string   // Optional bold heading above the body.
children?: ReactNode
onClose?: () => void   // When set, shows a dismiss × that calls this.
style?: CSSProperties
```

### AppHeader  `AppHeader.tsx`
AppHeader - one header for all mini apps of the host app: it sticks to the top,
```ts
title: ReactNode
subtitle?: ReactNode   // The line under the title: section description, counter, update time.
overline?: ReactNode   // A small line ABOVE the title (one app puts the date there).
leading?: ReactNode   // To the left of the title: status dot, back button, avatar.
actions?: ReactNode   // Buttons on the right. Canonical order: own actions, theme, back to the host app.
below?: ReactNode   // Second row under the title: filter chips, search. Sticks along with the header.
bleed?: number   // Stretch the background past the parent's side padding (when the header sits
style?: CSSProperties
```

### AppIcon  `AppIcon.tsx`
AppIcon - the launcher tile icon of an app in the hub.
```ts
name: AppIconName
size?: number = 46   // Rendered size in px; the drawing stays on its 46 grid.
```

### Author  `Author.tsx`
Author - a person/agent byline with an optional timestamp.
_props are not declared as a separate type - see the source_

### Badge  `Badge.tsx`
Badge - a small count pill or status dot.
```ts
count?: number   // Number to show; omit for a dot or a wrapper-only badge.
dot?: boolean = false   // Bare indicator dot with no number.
tone?: BadgeTone = "default"
max?: number = 99   // Cap the number (e.g. max=99 -> "99+").
showZero?: boolean = false   // Render even when count is 0 (default hides at 0).
children?: ReactNode   // When set, the badge floats in this corner of the child.
placement?: BadgePlacement = "top-right"
style?: CSSProperties
```
Variants: tone = default | accent | success | warning | error; placement = top-right | top-left | bottom-right | bottom-left

### Banner  `Banner.tsx`
Banner - a full-width announcement strip.
```ts
tone?: FeedbackTone = "info"
children?: ReactNode
action?: ReactNode   // Inline action element (usually a Button/Link) shown before the ×.
onClose?: () => void   // When set, shows a dismiss × that calls this.
square?: boolean   // Square off the corners for a flush page-top strip. Default false (radius).
style?: CSSProperties
```

### Breadcrumbs  `Breadcrumbs.tsx`
Breadcrumbs - the trail of ancestor pages leading to the current one.
```ts
items: Crumb[]
maxItems?: number = 0   // Collapse the middle into "…" when there are more crumbs than this. Default 0 = never.
tailCount?: number = 1   // How many trailing crumbs to always keep visible when collapsed. Default 1.
style?: CSSProperties
```

### Button  `Button.tsx`
Button - unifies the canon's button shapes into one component.
```ts
children: ReactNode
variant?: ButtonVariant = "primary"
onClick?: () => void
fullWidth?: boolean   // primary / secondary: stretch to container width (canon footer CTA).
size?: number = 38   // icon: square size in px (canon header 38, sheet circle 40).
scale?: ButtonScale = "md"   // primary / secondary / tonal: text-button size scale (default md).
tone?: IconTone = "surface"   // icon: colour flavour.
toneColor?: string   // tonal: base colour of the tint (hex). Defaults to the theme accent.
leftIcon?: ReactNode   // primary / secondary: icon rendered before the label.
rightIcon?: ReactNode   // primary / secondary: icon rendered after the label.
title?: string
disabled?: boolean
style?: CSSProperties
```
Variants: variant = primary | secondary | tonal | icon | fab; scale = sm | md | lg; tone = surface | accent | accentSoft | muted | outline

### ButtonGroup  `ButtonGroup.tsx`
ButtonGroup - buttons joined edge-to-edge into one segmented control.
```ts
children?: ReactNode   // Wrapper mode: Button children to fuse.
items?: SegmentItem[]   // Segmented mode: single-choice options.
value?: string
onChange?: (value: string) => void
fill?: boolean = false   // Segmented mode: stretch to the container, segments share the width equally.
style?: CSSProperties
```

### Card  `Card.tsx`
Card - the surface container.
```ts
children: ReactNode
onClick?: () => void
glass?: GlassTier   // Opt-in glassmorphism tier (gym layer). Omit for the flat tasks canon look.
accentBar?: string   // Left priority bar colour; adds the canon 6px content inset when set.
style?: CSSProperties   // Escape hatch for per-instance overrides (e.g. drop the default margin).
```
Variants: glass = subtle | card | raised | overlay

### CardGrid  `CardGrid.tsx`
CardGrid - a responsive grid of face-cards.
```ts
children: ReactNode
minColWidth?: number = 240   // Minimum card width before wrapping to a new column.
style?: CSSProperties
```

### Carousel  `Carousel.tsx`
Carousel - a horizontal image/slide slider with swipe, arrows and dot dots.
```ts
items?: CarouselImage[]   // Image slides (convenience). Ignored when `slides` is provided.
slides?: ReactNode[]   // Arbitrary slides; takes precedence over `items`.
index?: number   // Controlled active index.
onIndexChange?: (index: number) => void
defaultIndex?: number = 0   // Uncontrolled initial index.
height?: number | string = 260   // Slide viewport height (default 260).
style?: CSSProperties
```

### Checkbox  `Checkbox.tsx`
Checkbox - a custom checkbox with an optional label.
```ts
checked?: boolean = false
indeterminate?: boolean = false   // Mixed/partial state: filled box with a dash. Ignored when `checked`.
onChange?: (checked: boolean) => void
label?: string
disabled?: boolean
id?: string
style?: CSSProperties
```

### Chip  `Chip.tsx`
Chip - a selectable filter chip.
```ts
label: string
active?: boolean = false
onClick?: () => void
variant?: ChipVariant = "filter"
count?: number   // Dimmed counter after the label (tab variant reads best with it).
icon?: ReactNode   // A small picture before the label (an item icon on a material filter).
```
Variants: variant = filter | tab

### Combobox  `Combobox.tsx`
Combobox (Autocomplete) - a text input with a filterable dropdown of options.
```ts
value?: string
onChange?: (value: string) => void
options: ComboboxOption[]
placeholder?: string
disabled?: boolean
emptyText?: string   // Text shown in the empty dropdown when nothing matches.
width?: number | string
id?: string
style?: CSSProperties
"aria-invalid"?: boolean
"aria-describedby"?: string
"aria-required"?: boolean
```

### ConfirmDialog  `Modal.tsx`
Modal (Dialog) - a centred overlay dialog, and ConfirmDialog, a thin wrapper
```ts
open: boolean
onClose: () => void
onConfirm: () => void
title: string
message?: ReactNode
confirmLabel?: string
cancelLabel?: string
danger?: boolean = false   // Red confirm button for destructive actions.
```

### DatePicker  `DatePicker.tsx`
DatePicker - a date field with a dropdown month calendar.
```ts
value?: Date | string
onChange?: (iso: string) => void
placeholder?: string
disabled?: boolean
width?: number | string
id?: string
style?: CSSProperties
"aria-invalid"?: boolean
"aria-describedby"?: string
"aria-required"?: boolean
```

### DetailSheet  `DetailSheet.tsx`
DetailSheet - a bottom-sheet with an internally scrolling body, swipe-down to
```ts
open: boolean
onClose: () => void
children: ReactNode
title?: ReactNode   // Sheet heading at the top of the body (FS.xl heavy), the same in every app
actions?: ReactNode   // Sticky footer content (usually Buttons). Omit for a footerless sheet.
maxHeight?: string = "88%"   // Canon default 88%.
grabberOverlay?: boolean = false   // Lay the grabber over the content instead of reserving a strip above it.
onEdgeBack?: () => void   // Swipe from the left screen edge = go back one step, the iOS system gesture.
```

### DialogClose  `DialogClose.tsx`
DialogClose - the close cross in the header of Modal and Drawer.
_props are not declared as a separate type - see the source_

### Divider  `Divider.tsx`
Divider - a hairline rule that separates content.
```ts
orientation?: "horizontal" | "vertical" = "horizontal"
label?: ReactNode   // Horizontal only: a centred label between two rule segments.
style?: CSSProperties
```
Variants: orientation = horizontal | vertical

### Drawer  `Drawer.tsx`
Drawer (side sheet) - a panel that slides in from an edge over a backdrop.
```ts
open: boolean
onClose: () => void
side?: DrawerSide = "right"
title?: string
children?: ReactNode
footer?: ReactNode   // Sticky footer content, usually Buttons.
closeOnOverlay?: boolean = true
closeOnEsc?: boolean = true
size?: number = 360   // Panel size along its axis in px (width for left/right, height for top/bottom). Default 360.
style?: CSSProperties
```
Variants: side = left | right | top | bottom

### EmptyState  `EmptyState.tsx`
EmptyState - a centred placeholder for "no data yet" screens.
```ts
title: string
description?: ReactNode
icon?: ReactNode   // Illustration or icon node; a placeholder is shown if omitted.
action?: ReactNode   // Optional call-to-action, usually a Button.
style?: CSSProperties
```

### FavStar  `FavStar.tsx`
FavStar - the favourite marker used across the host app and the card showcases.
```ts
size?: number = 22   // Pixel size of the square icon box.
filled?: boolean = true   // false - hollow outline (the "not a favourite" half of a toggle).
emptyColor?: string = "#fff"   // Outline colour while hollow; default white, for photos / accent fills.
onPhoto?: boolean = false   // Star sits over a photo - add the shadow that keeps it readable.
```

### FormField  `FormField.tsx`
FormField - a labelled wrapper that gives any control the same label /
```ts
label?: string
required?: boolean   // Marks the field required: appends a red * and sets aria-required on the control.
hint?: ReactNode   // Helper text under the control (hidden when `error` is set).
error?: ReactNode   // Error message under the control (red) + red control via aria-invalid.
children: ReactNode   // The control element (Input, Select, …). Cloned to receive id + aria wiring.
id?: string   // Override the generated control id.
style?: CSSProperties
```

### GlassLayer  `glass.tsx`
Glass - the translucent surface of everything that floats above the page:
_props are not declared as a separate type - see the source_

### Grid  `Grid.tsx`
Grid + Stack - lightweight layout primitives.
```ts
children: ReactNode
cols?: number = 2   // Fixed column count. Ignored when `minColWidth` is set (auto-fit wins).
minColWidth?: number   // Self-reflowing columns: each at least this many px, auto-fit to width.
gap?: SpKey = "4"   // Gap between cells, SP scale key (default "4").
as?: ElementType
style?: CSSProperties
```

### Icon  `Icon.tsx`
Icon - the kit's single outline-icon family.
```ts
name: IconName
size?: number = 20   // Box size in px (width = height). Default 20.
color?: string = "currentColor"   // Stroke colour. Default currentColor (inherits text colour).
strokeWidth?: number = 1.8   // Stroke width in the 24-grid. Default 1.8.
title?: string   // When set, the icon is a labelled image (role=img + <title>) instead of decorative.
style?: CSSProperties
```
Variants: name = check | check-circle | x | close | plus | minus | chevron-up | chevron-down | chevron-left | chevron-right | arrow-left | arrow-right | arrow-up | arrow-down | search | bell | info | alert-triangle | x-circle | trash | edit | pencil | menu | more-horizontal | more-vertical | calendar | clock | user | settings | filter | star | heart | eye | eye-off | download | upload | external-link | copy | home | folder | image | sun | moon | grid | sparkles | target | mail | lock | unlock | globe | refresh | log-out | log-in | link | zap | dumbbell | pull-bar | legs | list | tag | bookmark | share | play | pause | help-circle | message-circle | thumbs-up | send | save | chevrons-left | chevrons-right | paperclip | camera | book | cart | coffee | utensils | bus | gift | shirt | phone | film | plane | paw | shield | smile | pill | receipt | bar-chart | pie-chart

### Input  `Input.tsx`
Input - single-line text field with optional label and hint.
```ts
value?: string
onChange?: (value: string) => void
label?: string
hint?: string   // Helper text under the field. In the error state it turns red.
placeholder?: string
error?: boolean | string   // true = red border; string = red border + the string shown as hint.
disabled?: boolean
type?: string = "text"
id?: string
style?: CSSProperties
"aria-invalid"?: boolean
"aria-describedby"?: string
"aria-required"?: boolean
```

### LangProvider  `i18n.tsx`
i18n for the mini apps of the host app: Russian is the working language, English is
_props are not declared as a separate type - see the source_

### LangToggle  `LangToggle.tsx`
LangToggle - the RU/EN button next to the theme toggle. It shows the language a
```ts
lang: Lang
onToggle: () => void
title?: string
```

### Link  `Link.tsx`
Link - a text hyperlink in the accent colour.
```ts
children: ReactNode
href?: string   // Renders an <a href>. Omit + pass onClick for an action link (<button>).
onClick?: () => void
external?: boolean   // Opens in a new tab (target=_blank rel=noopener) + trailing external glyph.
disabled?: boolean
style?: CSSProperties
```

### List  `List.tsx`
List + ListRow - rows inside a Card: one spacing rule for every list in every app.
```ts
children: ReactNode
variant?: ListVariant = "divided"
label?: string   // Accessible name of the list, when the card has no heading of its own.
style?: CSSProperties
```
Variants: variant = divided | plain

### ListRow  `List.tsx`
List + ListRow - rows inside a Card: one spacing rule for every list in every app.
```ts
leading?: ReactNode   // Icon or tile on the left; its width sets the indent of `children`.
title: ReactNode
subtitle?: ReactNode
trailing?: ReactNode   // Right column, usually an amount.
children?: ReactNode   // Extra lines under the text column (sub-rows, notes).
onClick?: () => void
selected?: boolean   // plain lists: highlight the row as the current choice.
style?: CSSProperties
```

### Menu  `Menu.tsx`
Menu - a dropdown action menu anchored to a trigger, with optional submenus.
```ts
trigger: ReactNode
items: MenuItem[]
align?: "left" | "right" = "left"   // Which edge of the trigger the panel aligns to. Default "left".
style?: CSSProperties
```
Variants: align = left | right

### Modal  `Modal.tsx`
Modal (Dialog) - a centred overlay dialog, and ConfirmDialog, a thin wrapper
```ts
open: boolean
onClose: () => void
title?: string
children?: ReactNode
footer?: ReactNode   // Sticky footer content, usually Buttons.
closeOnOverlay?: boolean = true   // Close when the backdrop is clicked. Default true.
closeOnEsc?: boolean = true   // Close on Escape. Default true.
width?: number = 440   // Card max width in px. Default 440.
```

### Notification  `Notification.tsx`
Notification - a card-sized notice for a notifications list/stack (bigger than
```ts
title: string
children?: ReactNode
time?: string   // Relative time label, e.g. "5 min ago".
icon?: ReactNode   // Leading icon or avatar node.
read?: boolean = false   // false (default) = unread (accent dot + tint); true = read (plain).
actions?: ReactNode   // Footer actions, usually Buttons.
onClose?: () => void
style?: CSSProperties
```

### Orb  `Orb.tsx`
Orb - a decorative audio-reactive "conversation partner orb" for voice screens (the
```ts
level?: number = 0
state?: OrbState = "idle"
speaker?: OrbSpeaker = null
size?: number = 118
style?: CSSProperties
```
Variants: state = idle | active | ended; speaker = bot | me | null

### Pagination  `Pagination.tsx`
Pagination - page numbers with prev/next controls.
```ts
current: number   // 1-based current page.
total: number   // Total number of pages.
onChange: (page: number) => void
siblingCount?: number = 1   // Pages shown on each side of the current one (default 1).
compact?: boolean | "auto" = "auto"   // "‹ 4 / 20 ›" instead of the row of pages. "auto" (default) switches to it
style?: CSSProperties
```

### Pill  `Pill.tsx`
Pill - the base rounded label/chip primitive.
```ts
children: ReactNode
bg: string   // Resting background.
fg: string   // Resting text colour (also the active background).
onClick?: () => void
active?: boolean   // Active state inverts: fg becomes the background, the text takes whichever of surface and ink reads on it.
```

### Popover  `Popover.tsx`
Popover - a floating panel anchored to a trigger, richer than a Tooltip.
```ts
content: ReactNode
children: ReactNode
placement?: PopoverPlacement = "bottom"
trigger?: "click" | "hover" = "click"   // click (default) toggles + outside-close; hover shows while pointed at.
arrow?: boolean = true   // Draw a small arrow pointing at the trigger. Default true.
width?: number = 260   // Panel width in px. Default 260.
style?: CSSProperties
```
Variants: placement = top | bottom | left | right; trigger = click | hover

### PrioTag  `PrioTag.tsx`
PrioTag - priority label with a coloured dot. Colour = meaning (priority),
_props are not declared as a separate type - see the source_

### Progress  `Progress.tsx`
Progress - a linear determinate/indeterminate bar, plus a circular Spinner.
```ts
value?: number   // 0-100. Omit (or set indeterminate) for the looping sweep.
indeterminate?: boolean
height?: number = 8   // Bar thickness in px (default 8).
ariaLabel?: string   // Accessible label.
style?: CSSProperties
```

### Radio  `Radio.tsx`
Radio / RadioGroup - mutually exclusive choice.
```ts
checked?: boolean = false
onChange?: (checked: boolean) => void
label?: ReactNode
disabled?: boolean
name?: string   // Shared group name for native single-select behaviour.
value?: string
id?: string
style?: CSSProperties
```

### RadioGroup  `Radio.tsx`
Radio / RadioGroup - mutually exclusive choice.
```ts
value?: string
onChange?: (value: string) => void
options: RadioOption[]
name?: string   // Optional group name; auto-generated when omitted.
label?: string   // Visible group label (rendered as a legend for accessibility).
row?: boolean = false   // Lay the options out in a row instead of a column.
disabled?: boolean
style?: CSSProperties
```

### SearchInput  `SearchInput.tsx`
SearchInput - a text field tuned for search.
```ts
value?: string = ""
onChange?: (value: string) => void
onSearch?: (value: string) => void   // Fired on Enter or magnifier tap with the current value.
onClear?: () => void   // Fired when the clear × is tapped (after value is reset to "").
placeholder?: string
disabled?: boolean
id?: string
style?: CSSProperties
"aria-invalid"?: boolean
"aria-describedby"?: string
"aria-required"?: boolean
```

### Select  `Select.tsx`
Select - a dropdown choice list, single or multi.
_props are not declared as a separate type - see the source_

### Sheet  `Sheet.tsx`
Sheet - the bottom-sheet container (grabber + dimmed backdrop + slide-up).
```ts
open: boolean
onClose: () => void
children: ReactNode
maxHeight?: string = "88%"   // Canon default 88%; FilterSheet passes "82%".
```

### Skeleton  `Skeleton.tsx`
Skeleton - a loading placeholder with a shimmer sweep.
```ts
variant?: SkeletonVariant = "text"
width?: number | string
height?: number | string
lines?: number = 1   // text variant: number of stacked lines (last one shortened).
radius?: number   // rect variant border radius (default token md).
style?: CSSProperties
```
Variants: variant = text | circle | rect

### Slider  `Slider.tsx`
Slider - a range slider (track + fill + draggable knob), single or dual.
_props are not declared as a separate type - see the source_

### Spinner  `Progress.tsx`
Progress - a linear determinate/indeterminate bar, plus a circular Spinner.
```ts
size?: number = 24   // Diameter in px (default 24).
thickness?: number   // Ring thickness in px (default size/8).
color?: string   // Ring colour; defaults to the theme accent.
ariaLabel?: string
style?: CSSProperties
```

### Stack  `Grid.tsx`
Grid + Stack - lightweight layout primitives.
```ts
children: ReactNode
direction?: "vertical" | "horizontal" = "vertical"   // Main axis: vertical column (default) or horizontal row.
gap?: SpKey = "3"   // Gap between children, SP scale key (default "3").
align?: CSSProperties["alignItems"]
justify?: CSSProperties["justifyContent"]
wrap?: boolean
as?: ElementType
style?: CSSProperties
```
Variants: direction = vertical | horizontal

### Stepper  `Stepper.tsx`
Stepper - progress through an ordered sequence of steps.
```ts
steps: Step[]
current: number   // Zero-based index of the active step.
orientation?: "horizontal" | "vertical" = "horizontal"
style?: CSSProperties
```
Variants: orientation = horizontal | vertical

### Switch  `Switch.tsx`
Switch - an on/off toggle for a setting.
```ts
checked?: boolean = false
onChange?: (checked: boolean) => void
label?: string
disabled?: boolean
id?: string
style?: CSSProperties
```

### Table  `Table.tsx`
Table - a data table with a header, zebra/hairline body rows and row hover.
```ts
columns: TableColumn<T>[]
rows: T[]
rowKey?: (row: T, index: number) => string | number   // Stable row key; defaults to the row index.
sort?: TableSort | null   // Controlled sort state (pair with onSortChange).
onSortChange?: (sort: TableSort) => void
defaultSort?: TableSort | null = null   // Uncontrolled initial sort.
zebra?: boolean = true   // Zebra striping on body rows (default true).
style?: CSSProperties
```

### Tabs  `Tabs.tsx`
Tabs - a horizontal tab bar with an active underline indicator.
```ts
items: TabItem[]
value?: string   // Controlled active value.
defaultValue?: string   // Uncontrolled initial value.
onChange?: (value: string) => void
style?: CSSProperties
```

### Tag  `Tag.tsx`
Tag - a monochrome category label (e.g. "documents", "shopping").
```ts
name: string
onRemove?: () => void   // When set, renders a clickable × that calls this on click.
```

### Textarea  `Textarea.tsx`
Textarea - multi-line text field, the multi-row sibling of Input.
```ts
value?: string
onChange?: (value: string) => void
label?: string
hint?: string
placeholder?: string
error?: boolean | string   // true = red border; string = red border + the string shown as hint.
disabled?: boolean
rows?: number = 3   // Resting height in text rows. Default 3.
autoResize?: boolean = false   // Grow the box to fit content instead of scrolling.
maxLength?: number
showCount?: boolean = false   // Show a live character counter (n or n/max).
id?: string
style?: CSSProperties
"aria-invalid"?: boolean
"aria-describedby"?: string
"aria-required"?: boolean
```

### ThemeProvider  `theme.tsx`
Theme context for the UI kit.
_props are not declared as a separate type - see the source_

### ThemeToggle  `ThemeToggle.tsx`
ThemeToggle - the light/dark theme button. It had been copied into seven apps
```ts
dark: boolean
onToggle: () => void
title?: string
```

### Tile  `Tile.tsx`
Tile - a launcher tile for the host app: icon + name + description, with an
```ts
icon: ReactNode   // The app icon (usually a 46x46 SVG).
name: string
desc?: string
href?: string   // When set, the tile renders as an <a> for hub navigation.
onClick?: () => void
state?: TileState = "default"   // soon = muted content + badge, default = plain.
soonLabel?: string   // Badge text for the soon state.
starred?: boolean = false   // Favourite marker - an amber star in the top-right corner.
style?: CSSProperties
```
Variants: state = soon | default

### Toast  `Toast.tsx`
Toast (Snackbar) - a transient "action done" message that slides up from the
```ts
open: boolean
message: ReactNode
onClose: () => void
tone?: ToastTone = "default"
actionLabel?: string
onAction?: () => void
```
Variants: tone = default | success | error

### ToastProvider  `Toast.tsx`
Toast (Snackbar) - a transient "action done" message that slides up from the
_props are not declared as a separate type - see the source_

### ToneIcon  `feedback.tsx`
Shared feedback-tone helpers used by Alert / Toast / Notification.
_props are not declared as a separate type - see the source_

### Tooltip  `Tooltip.tsx`
Tooltip - a small hint shown next to a trigger on hover / focus.
```ts
content: ReactNode
children: ReactNode
placement?: TooltipPlacement = "top"
delay?: number = 300   // ms before it appears; default 300.
style?: CSSProperties
```
Variants: placement = top | bottom | left | right
