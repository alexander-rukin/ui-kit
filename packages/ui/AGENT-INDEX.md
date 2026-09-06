# UI kit: reference for a coding agent

Generated from the sources: `node packages/ui/scripts/gen-agent-index.mjs`.
Do not edit by hand - it will be overwritten. The human version is the showcase.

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
- **FONT**: sans=-apple-system, BlinkMacSystemFont, 'SF P…
- **MOTION**: duration={pop|fade|sheet|swipe}, easing={standard|ease}
- **STATUS**: inbox={label|dot}, progress={label|dot}, review={label|dot}, done={label|dot}
- **C** (colours) - only through `makeTheme(dark)`, not a separate export: ink, body, muted, faintLine, hairline, bg, card, canvas, appBg, accent, accentSoft, shadow
- **PRIO**: high, med, low (each: label, fg, dot)
- `makeTheme(dark)` returns: C, AUTHORS, TAG_STYLE, PRIO, STATUS, dark

## Components (58)

### Accordion  `Accordion.tsx`
```ts
items: AccordionItem[]
mode?: "single" | "multiple"
openIds?: string[]
onOpenChange?: (openIds: string[]) => void
defaultOpenIds?: string[]
style?: CSSProperties
```

### Alert  `Alert.tsx`
```ts
tone?: FeedbackTone
title?: string
children?: ReactNode
onClose?: () => void
style?: CSSProperties
```

### AppHeader  `AppHeader.tsx`
```ts
title: ReactNode
subtitle?: ReactNode
overline?: ReactNode
leading?: ReactNode
actions?: ReactNode
below?: ReactNode
bleed?: number
style?: CSSProperties
```

### Author  `Author.tsx`
_props are not declared as a separate type - read the source_

### Badge  `Badge.tsx`
```ts
count?: number
dot?: boolean
tone?: BadgeTone
max?: number
showZero?: boolean
children?: ReactNode
placement?: BadgePlacement
style?: CSSProperties
```

### Banner  `Banner.tsx`
```ts
tone?: FeedbackTone
children?: ReactNode
action?: ReactNode
onClose?: () => void
square?: boolean
style?: CSSProperties
```

### Breadcrumbs  `Breadcrumbs.tsx`
```ts
items: Crumb[]
maxItems?: number
tailCount?: number
style?: CSSProperties
```

### Button  `Button.tsx`
```ts
children: ReactNode
variant?: ButtonVariant
onClick?: () => void
fullWidth?: boolean
size?: number
scale?: ButtonScale
tone?: IconTone
toneColor?: string
leftIcon?: ReactNode
rightIcon?: ReactNode
title?: string
disabled?: boolean
style?: CSSProperties
```

### ButtonGroup  `ButtonGroup.tsx`
```ts
children?: ReactNode
items?: SegmentItem[]
value?: string
onChange?: (value: string) => void
style?: CSSProperties
```

### Card  `Card.tsx`
```ts
children: ReactNode
onClick?: () => void
glass?: GlassTier
accentBar?: string
style?: CSSProperties
```

### CardGrid  `CardGrid.tsx`
```ts
children: ReactNode
minColWidth?: number
style?: CSSProperties
```

### Carousel  `Carousel.tsx`
```ts
items?: CarouselImage[]
slides?: ReactNode[]
index?: number
onIndexChange?: (index: number) => void
defaultIndex?: number
height?: number | string
style?: CSSProperties
```

### Checkbox  `Checkbox.tsx`
```ts
checked?: boolean
indeterminate?: boolean
onChange?: (checked: boolean) => void
label?: string
disabled?: boolean
id?: string
style?: CSSProperties
```

### Chip  `Chip.tsx`
```ts
label: string
active?: boolean
onClick?: () => void
variant?: ChipVariant
count?: number
```

### Combobox  `Combobox.tsx`
```ts
value?: string
onChange?: (value: string) => void
options: ComboboxOption[]
placeholder?: string
disabled?: boolean
emptyText?: string
width?: number | string
id?: string
style?: CSSProperties
```

### ConfirmDialog  `Modal.tsx`
```ts
open: boolean
onClose: () => void
onConfirm: () => void
title: string
message?: ReactNode
confirmLabel?: string
cancelLabel?: string
danger?: boolean
```

### DatePicker  `DatePicker.tsx`
```ts
value?: Date | string
onChange?: (iso: string) => void
placeholder?: string
disabled?: boolean
width?: number | string
id?: string
style?: CSSProperties
```

### DetailSheet  `DetailSheet.tsx`
```ts
open: boolean
onClose: () => void
children: ReactNode
actions?: ReactNode
maxHeight?: string
grabberOverlay?: boolean
onEdgeBack?: () => void
```

### Divider  `Divider.tsx`
```ts
orientation?: "horizontal" | "vertical"
label?: ReactNode
style?: CSSProperties
```

### Drawer  `Drawer.tsx`
```ts
open: boolean
onClose: () => void
side?: DrawerSide
title?: string
children?: ReactNode
footer?: ReactNode
closeOnOverlay?: boolean
closeOnEsc?: boolean
size?: number
style?: CSSProperties
```

### EmptyState  `EmptyState.tsx`
```ts
title: string
description?: ReactNode
icon?: ReactNode
action?: ReactNode
style?: CSSProperties
```

### FavStar  `FavStar.tsx`
```ts
size?: number
filled?: boolean
emptyColor?: string
onPhoto?: boolean
```

### FormField  `FormField.tsx`
```ts
label?: string
required?: boolean
hint?: ReactNode
error?: ReactNode
children: ReactNode
id?: string
style?: CSSProperties
```

### Grid  `Grid.tsx`
```ts
children: ReactNode
cols?: number
minColWidth?: number
gap?: SpKey
as?: ElementType
style?: CSSProperties
```

### Icon  `Icon.tsx`
```ts
name: IconName
size?: number
color?: string
strokeWidth?: number
title?: string
style?: CSSProperties
```

### Input  `Input.tsx`
```ts
value?: string
onChange?: (value: string) => void
label?: string
hint?: string
placeholder?: string
error?: boolean | string
disabled?: boolean
type?: string
id?: string
style?: CSSProperties
```

### Link  `Link.tsx`
```ts
children: ReactNode
href?: string
onClick?: () => void
external?: boolean
disabled?: boolean
style?: CSSProperties
```

### Menu  `Menu.tsx`
```ts
trigger: ReactNode
items: MenuItem[]
align?: "left" | "right"
style?: CSSProperties
```

### Modal  `Modal.tsx`
```ts
open: boolean
onClose: () => void
title?: string
children?: ReactNode
footer?: ReactNode
closeOnOverlay?: boolean
closeOnEsc?: boolean
width?: number
```

### Notification  `Notification.tsx`
```ts
title: string
children?: ReactNode
time?: string
icon?: ReactNode
read?: boolean
actions?: ReactNode
onClose?: () => void
style?: CSSProperties
```

### Orb  `Orb.tsx`
```ts
level?: number
state?: OrbState
speaker?: OrbSpeaker
size?: number
style?: CSSProperties
```

### Pagination  `Pagination.tsx`
```ts
current: number
total: number
onChange: (page: number) => void
siblingCount?: number
style?: CSSProperties
```

### Pill  `Pill.tsx`
```ts
children: ReactNode
bg: string
fg: string
onClick?: () => void
active?: boolean
```

### Popover  `Popover.tsx`
```ts
content: ReactNode
children: ReactNode
placement?: PopoverPlacement
trigger?: "click" | "hover"
arrow?: boolean
width?: number
style?: CSSProperties
```

### PrioTag  `PrioTag.tsx`
_props are not declared as a separate type - read the source_

### Progress  `Progress.tsx`
```ts
value?: number
indeterminate?: boolean
height?: number
ariaLabel?: string
style?: CSSProperties
```

### Radio  `Radio.tsx`
```ts
checked?: boolean
onChange?: (checked: boolean) => void
label?: ReactNode
disabled?: boolean
name?: string
value?: string
id?: string
style?: CSSProperties
```

### RadioGroup  `Radio.tsx`
```ts
value?: string
onChange?: (value: string) => void
options: RadioOption[]
name?: string
label?: string
row?: boolean
disabled?: boolean
style?: CSSProperties
```

### SearchInput  `SearchInput.tsx`
```ts
value?: string
onChange?: (value: string) => void
onSearch?: (value: string) => void
onClear?: () => void
placeholder?: string
disabled?: boolean
id?: string
style?: CSSProperties
```

### Select  `Select.tsx`
```ts
// union type - read the source
```

### Sheet  `Sheet.tsx`
```ts
open: boolean
onClose: () => void
children: ReactNode
maxHeight?: string
```

### Skeleton  `Skeleton.tsx`
```ts
variant?: SkeletonVariant
width?: number | string
height?: number | string
lines?: number
radius?: number
style?: CSSProperties
```

### Slider  `Slider.tsx`
```ts
// union type - read the source
```

### Spinner  `Progress.tsx`
```ts
size?: number
thickness?: number
color?: string
ariaLabel?: string
style?: CSSProperties
```

### Stack  `Grid.tsx`
```ts
children: ReactNode
direction?: "vertical" | "horizontal"
gap?: SpKey
align?: CSSProperties["alignItems"]
justify?: CSSProperties["justifyContent"]
wrap?: boolean
as?: ElementType
style?: CSSProperties
```

### Stepper  `Stepper.tsx`
```ts
steps: Step[]
current: number
orientation?: "horizontal" | "vertical"
style?: CSSProperties
```

### Switch  `Switch.tsx`
```ts
checked?: boolean
onChange?: (checked: boolean) => void
label?: string
disabled?: boolean
id?: string
style?: CSSProperties
```

### Table  `Table.tsx`
```ts
columns: TableColumn<T>[]
rows: T[]
rowKey?: (row: T, index: number) => string | number
sort?: TableSort | null
onSortChange?: (sort: TableSort) => void
defaultSort?: TableSort | null
zebra?: boolean
style?: CSSProperties
```

### Tabs  `Tabs.tsx`
```ts
items: TabItem[]
value?: string
defaultValue?: string
onChange?: (value: string) => void
style?: CSSProperties
```

### Tag  `Tag.tsx`
```ts
name: string
onRemove?: () => void
```

### Textarea  `Textarea.tsx`
```ts
value?: string
onChange?: (value: string) => void
label?: string
hint?: string
placeholder?: string
error?: boolean | string
disabled?: boolean
rows?: number
autoResize?: boolean
maxLength?: number
showCount?: boolean
id?: string
style?: CSSProperties
```

### ThemeProvider  `theme.tsx`
_props are not declared as a separate type - read the source_

### ThemeToggle  `ThemeToggle.tsx`
```ts
dark: boolean
onToggle: () => void
title?: string
```

### Tile  `Tile.tsx`
```ts
icon: ReactNode
name: string
desc?: string
href?: string
onClick?: () => void
state?: TileState
soonLabel?: string
starred?: boolean
style?: CSSProperties
```

### Toast  `Toast.tsx`
```ts
open: boolean
message: ReactNode
onClose: () => void
tone?: ToastTone
actionLabel?: string
onAction?: () => void
```

### ToastProvider  `Toast.tsx`
_props are not declared as a separate type - read the source_

### ToneIcon  `feedback.tsx`
_props are not declared as a separate type - read the source_

### Tooltip  `Tooltip.tsx`
```ts
content: ReactNode
children: ReactNode
placement?: TooltipPlacement
delay?: number
style?: CSSProperties
```
