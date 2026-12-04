/**
 * Section registry for the showcase. Every section renders the REAL components
 * from @rukin/ui - change a component in packages/ui and it changes here.
 * That live coupling is the whole point (proof of centralisation).
 */
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import {
  Accordion,
  AppHeader,
  Alert,
  Author,
  Badge,
  Banner,
  Breadcrumbs,
  Button,
  ButtonGroup,
  Card,
  CardGrid,
  Carousel,
  Checkbox,
  Chip,
  Combobox,
  ConfirmDialog,
  DatePicker,
  DetailSheet,
  Divider,
  Drawer,
  EmptyState,
  FormField,
  Grid,
  Icon,
  Input,
  Link,
  List,
  ListRow,
  Menu,
  Modal,
  Notification,
  Pagination,
  Pill,
  Popover,
  PrioTag,
  Progress,
  RadioGroup,
  SearchInput,
  Select,
  Skeleton,
  Slider,
  Spinner,
  Stack,
  Stepper,
  Switch,
  Table,
  Tabs,
  Tag,
  Textarea,
  Tile,
  ThemeToggle,
  Tooltip,
  toneColors,
  useTheme,
  useToast,
  FS,
  FW,
  R,
  SP,
  STATUS,
} from "@rukin/ui";
import type { IconName, FeedbackTone } from "@rukin/ui";
import { Section, Stage } from "./ui-bits";
import { perLang, tr, trf } from "./i18n";
import { HealthInsightsScreen } from "./screens";

/* ------------------------------------------------------------------ Tokens */

type Pair = [string, string | undefined];

function TokensSection() {
  const { C, PRIO } = useTheme();

  const semantic: Pair[] = [
    ["ink", C.ink],
    ["body", C.body],
    ["muted", C.muted],
    ["accent", C.accent],
    ["accentSoft", C.accentSoft],
    ["accentFill", C.accentFill],
    ["card", C.card],
    ["canvas", C.canvas],
    ["hover", C.hover],
    ["hoverSoft", C.hoverSoft],
    ["hairline", C.hairline],
    ["faintLine", C.faintLine],
    ["track", C.track],
    ["controlBorder", C.controlBorder],
  ];
  const meaning: Pair[] = [
    ["prio high", PRIO.high.dot],
    ["prio med", PRIO.med.dot],
    ["prio low", PRIO.low.dot],
    ["status done", STATUS.done.dot],
    ["status progress", STATUS.progress.dot],
    ["status review", STATUS.review.dot],
  ];

  const Swatch = ({ name, hex }: { name: string; hex: string | undefined }) => (
    <div style={{ display: "flex", flexDirection: "column", gap: SP[2] }}>
      <div
        style={{
          width: 92,
          height: 56,
          borderRadius: R.md,
          background: hex,
          border: `1px solid ${C.faintLine}`,
        }}
      />
      <div style={{ display: "flex", flexDirection: "column", gap: 4, width: 92 }}>
        <span style={{ fontSize: FS.xs, fontWeight: FW.semibold, color: C.body }}>{name}</span>
        <span style={{ fontSize: FS.xs, color: C.muted, fontVariantNumeric: "tabular-nums" }}>
          {hex}
        </span>
      </div>
    </div>
  );

  const fontSizes: [string, number][] = Object.entries(FS) as [string, number][];
  const spaces: [string, number][] = Object.entries(SP) as [string, number][];

  return (
    <Section
      title="Tokens"
      what={tr("A single DTCG source (packages/tokens) compiles into CSS variables and a TS object. Every component takes its colour, size, radius and timing from here and nowhere else - nothing is hard-coded. The light/dark theme is switched by swapping this same set.")}
      when={tr("Always, as the foundation. A new component reads its values from tokens through useTheme() and the FS/FW/R/SP imports instead of writing hex/px by hand.")}
      code={tr(`import { useTheme, FS, FW, R, SP } from '@rukin/ui';

function Example() {
  const { C, PRIO } = useTheme();       // colours of the current theme
  return <div style={{ color: C.ink, fontSize: FS.base, borderRadius: R.md }} />;
}`)}
    >
      <Stage label={tr("Semantic colours")}>
        {semantic.map(([n, h]) => (
          <Swatch key={n} name={n} hex={h} />
        ))}
      </Stage>
      <Stage label={tr("Colour = meaning (priority / status)")}>
        {meaning.map(([n, h]) => (
          <Swatch key={n} name={n} hex={h} />
        ))}
      </Stage>
      <Stage label={tr("Type scale (FS)")} align="baseline">
        {fontSizes.map(([k, v]) => (
          <div key={k} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span style={{ fontSize: v, fontWeight: FW.bold, color: C.ink }}>Aa</span>
            <span style={{ fontSize: FS.xs, color: C.muted }}>
              {k} · {v}px
            </span>
          </div>
        ))}
      </Stage>
      <Stage label={tr("Spacing scale (SP)")} align="flex-end">
        {spaces.map(([k, v]) => (
          <div key={k} style={{ display: "flex", flexDirection: "column", gap: 6, alignItems: "center" }}>
            <div style={{ width: v, height: v, background: C.accent, borderRadius: 3 }} />
            <span style={{ fontSize: FS.xs, color: C.muted }}>
              {k} · {v}
            </span>
          </div>
        ))}
      </Stage>
    </Section>
  );
}

/* ---------------------------------------------------------------- Buttons */

/** Tiny inline glyphs for the icon+text demo (kit ships no icon set yet - W4). */
const PlusIcon = () => (
  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M8 3.5 V12.5 M3.5 8 H12.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);
const ArrowIcon = () => (
  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M3.5 8 H12.5 M8.5 4 L12.5 8 L8.5 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

function ButtonsSection() {
  const { PRIO } = useTheme();
  return (
    <Section
      title="Button"
      what={tr("One Button covers every button shape in the canon: primary (accent CTA), secondary (neutral and raised: gradient, light along the edge, soft shadow), tonal (soft tinted fill + text in the same tone, lighter than primary), icon (round icon button, tone surface/accent/accentSoft/muted/outline) and fab (floating +). Text buttons have a size scale, scale sm/md/lg (md by default); their corners are not a pill - sm is rounded to R.sm, md and lg to R.md. Hover and press: a neutral button darkens by one gradient step, a coloured one changes brightness, and press also shrinks the button slightly and removes the shadow under it (the effects run on pointer events, so they work on touch too).")}
      when={tr("primary - the main action on a screen; secondary - a secondary action next to it; tonal - a soft accent (for example an action in a banner; toneColor tints it to fit the context); icon - actions in a header or a row; fab - a floating add action. scale sets the size of a text button; leftIcon/rightIcon add an icon next to the text.")}
      code={tr(`import { Button } from '@rukin/ui';

<Button variant="primary" onClick={save}>Show</Button>
<Button variant="secondary">Cancel</Button>
<Button variant="tonal">Soft</Button>
<Button variant="tonal" scale="sm" toneColor="#E5484D">Renew</Button>
<Button variant="primary" scale="sm">Small</Button>
<Button variant="primary" scale="lg">Large</Button>
<Button variant="primary" leftIcon={<PlusIcon />}>Add</Button>
<Button variant="icon" tone="accent" title="Send"><Icon name="arrow-up" size={18} strokeWidth={2.4} /></Button>
<Button variant="fab"><Icon name="plus" size={24} /></Button>`)}
    >
      <Stage label={tr("Variants (hover / press)")} align="center">
        <Button variant="primary">{tr("Show")}</Button>
        <Button variant="secondary">{tr("Cancel")}</Button>
        <Button variant="tonal">{tr("Soft")}</Button>
        <Button variant="fab"><Icon name="plus" size={24} /></Button>
      </Stage>
      <Stage label={tr("Text button sizes (scale)")} align="center">
        <Button variant="primary" scale="sm">sm</Button>
        <Button variant="primary" scale="md">md</Button>
        <Button variant="primary" scale="lg">lg</Button>
      </Stage>
      <Stage label={tr("Tonal - accent and custom tone")} align="center">
        <Button variant="tonal">{tr("Accent")}</Button>
        <Button variant="tonal" scale="sm" toneColor={PRIO.high.dot}>
          {tr("Renew")}
        </Button>
        <Button variant="tonal" scale="sm" toneColor={STATUS.done.dot}>
          {tr("Done")}
        </Button>
      </Stage>
      <Stage label={tr("Icon + text (leftIcon / rightIcon)")} align="center">
        <Button variant="primary" leftIcon={<PlusIcon />}>{tr("Add")}</Button>
        <Button variant="secondary" rightIcon={<ArrowIcon />}>{tr("Next")}</Button>
        <Button variant="secondary" leftIcon={<ArrowIcon />} disabled>
          Disabled
        </Button>
      </Stage>
      <Stage label={tr("Icon - tones")} align="center">
        <Button variant="icon" tone="surface" title="surface"><Icon name="menu" size={18} /></Button>
        <Button variant="icon" tone="accent" title="accent"><Icon name="arrow-up" size={18} strokeWidth={2.4} /></Button>
        <Button variant="icon" tone="accentSoft" title="accentSoft"><Icon name="send" size={18} /></Button>
        <Button variant="icon" tone="muted" title="muted"><Icon name="more-horizontal" size={18} /></Button>
      </Stage>
      <Stage label={tr("States")}>
        <Button variant="primary">{tr("Active")}</Button>
        <Button variant="primary" disabled>
          Disabled
        </Button>
        <div style={{ flex: "1 1 100%" }}>
          <Button variant="primary" fullWidth>
            fullWidth
          </Button>
        </div>
      </Stage>
    </Section>
  );
}

/* ----------------------------------------------------------------- Inputs */

function InputsSection() {
  const [v, setV] = useState(tr("Buy a present for Misha"));
  return (
    <Section
      title="Input"
      what={tr("A single-line text field with an optional label and hint. States: default, focus (accent border + soft ring), disabled, error (red border from the priority token).")}
      when={tr("Any typed text input: a task title, search, a setting value. For validation errors, pass error='error text'.")}
      code={tr(`import { Input } from '@rukin/ui';

const [v, setV] = useState('');

<Input label="Title" value={v} onChange={setV}
       hint="Short and to the point" placeholder="What needs to be done?" />

<Input label="Due date" error="Date is in the past" value="01.01.2020" />`)}
    >
      <Stage label={tr("Live input")}>
        <div style={{ flex: "1 1 320px", maxWidth: 380 }}>
          <Input label={tr("Task title")} value={v} onChange={setV} hint={tr("Short and to the point")} />
        </div>
      </Stage>
      <Stage label={tr("States")} align="flex-start">
        <div style={{ flex: "1 1 240px", maxWidth: 300 }}>
          <Input label="Default" placeholder={tr("What needs to be done?")} />
        </div>
        <div style={{ flex: "1 1 240px", maxWidth: 300 }}>
          <Input label="Error" value="01.01.2020" error={tr("Date is in the past")} />
        </div>
        <div style={{ flex: "1 1 240px", maxWidth: 300 }}>
          <Input label="Disabled" value={tr("Cannot be changed")} disabled />
        </div>
      </Stage>
    </Section>
  );
}

/* ------------------------------------------------------------- Checkboxes */

function CheckboxesSection() {
  const [a, setA] = useState(true);
  const [b, setB] = useState(false);
  // parent/children set to demo the indeterminate (mixed) state
  const [kids, setKids] = useState([true, false, false]);
  const allOn = kids.every(Boolean);
  const someOn = kids.some(Boolean);
  return (
    <Section
      title="Checkbox"
      what={tr("A custom checkbox with an optional label. States: unchecked (a box with the control border), checked (accent fill + tick), indeterminate (accent fill + dash - a partially selected set), disabled. Under the hood it is a real input type=checkbox - accessible by keyboard and screen reader (indeterminate is set on the native input).")}
      when={tr("A boolean choice: tick an item, turn on a filter, agree to an option. indeterminate - for a parent checkbox when some of its children are ticked. For a mutually exclusive choice use Radio; for an on/off setting - Switch.")}
      code={tr(`import { Checkbox } from '@rukin/ui';

const [done, setDone] = useState(false);

<Checkbox label="Done" checked={done} onChange={setDone} />
<Checkbox label="Select all" checked={allOn}
          indeterminate={someOn && !allOn} onChange={toggleAll} />
<Checkbox label="Unavailable" disabled />`)}
    >
      <Stage label={tr("Live selection")} align="center">
        <Checkbox label={tr("Buy milk")} checked={a} onChange={setA} />
        <Checkbox label={tr("Pick up the parcel from the post office")} checked={b} onChange={setB} />
      </Stage>
      <Stage label={tr("Indeterminate - parent of a partially selected set")} align="flex-start">
        <div style={{ display: "flex", flexDirection: "column", gap: SP[2] }}>
          <Checkbox
            label={tr("Select all")}
            checked={allOn}
            indeterminate={someOn && !allOn}
            onChange={(v) => setKids([v, v, v])}
          />
          <div style={{ display: "flex", flexDirection: "column", gap: SP[2], paddingLeft: SP[5] }}>
            {[tr("Documents"), tr("Shopping"), tr("Calls")].map((lbl, i) => (
              <Checkbox
                key={lbl}
                label={lbl}
                checked={kids[i]}
                onChange={(v) => setKids((k) => k.map((x, j) => (j === i ? v : x)))}
              />
            ))}
          </div>
        </div>
      </Stage>
      <Stage label={tr("States")} align="center">
        <Checkbox label="Unchecked" checked={false} />
        <Checkbox label="Checked" checked />
        <Checkbox label="Indeterminate" indeterminate />
        <Checkbox label="Disabled off" disabled />
        <Checkbox label="Disabled on" checked disabled />
      </Stage>
    </Section>
  );
}

/* --------------------------------------------------------- Card + Sheet */

type DemoTask = {
  id: number;
  title: string;
  prio: "high" | "med" | "low";
  tag: string;
  author: string;
  status: keyof typeof STATUS;
  body: string;
};

const DEMO_TASKS = perLang((): DemoTask[] => [
  {
    id: 1,
    title: tr("Renew the flat lease"),
    prio: "high",
    tag: tr("documents"),
    author: tr("Agent"),
    status: "progress",
    body: tr("The lease expires on 15.09. Gather up-to-date documents, print the lease, bring the originals. 450 deposit for the garage + proof of payment for August."),
  },
  {
    id: 2,
    title: tr("Invite guests to the cottage"),
    prio: "med",
    tag: tr("family"),
    author: tr("Anya"),
    status: "inbox",
    body: tr("A couple of hours on Saturday, towards the evening, about eight people, at our cottage. Post the invitation in the group chat and put together a shopping list."),
  },
  {
    id: 3,
    title: tr("Buy a birthday present"),
    prio: "low",
    tag: tr("shopping"),
    author: tr("Misha"),
    status: "done",
    body: tr("Already bought and wrapped. Only the card is left to sign."),
  },
  {
    id: 4,
    title: tr("Go through the post from the provider"),
    prio: "med",
    tag: tr("documents"),
    author: tr("Agent"),
    status: "review",
    body: tr("A letter arrived about a tariff change. Check the dates and decide - stay or switch."),
  },
]);

function CardSheetSection() {
  const { C, PRIO } = useTheme();
  const [openId, setOpenId] = useState<number | null>(null);
  const active = DEMO_TASKS().find((t) => t.id === openId) ?? null;

  return (
    <Section
      title="Card + Sheet"
      what={tr("The canonical task-screen pattern: a grid of summary cards (CardGrid + Card) and a bottom sheet with the details (DetailSheet). The sheet has its own inner scroll, swipe-down-to-close (it drags only when scrolled to the top, threshold 90px) and a sticky footer for buttons. On desktop, a click on the backdrop or a button replaces the swipe.")}
      when={tr("CardGrid+Card - any list of entities. DetailSheet - opening a single entity over the list when there is more detail than fits on a card.")}
      code={tr(`import { CardGrid, Card, DetailSheet, Button, PrioTag, Tag, Author } from '@rukin/ui';

const [open, setOpen] = useState<number | null>(null);

<CardGrid>
  {tasks.map((t) => (
    <Card key={t.id} accentBar={PRIO[t.prio].dot} onClick={() => setOpen(t.id)}
          style={{ marginBottom: 0 }}>
      <b>{t.title}</b>
      <PrioTag p={t.prio} /> <Tag name={t.tag} />
    </Card>
  ))}
</CardGrid>

<DetailSheet open={open !== null} onClose={() => setOpen(null)}
  actions={<Button variant="primary" fullWidth>Done</Button>}>
  {/* task content */}
</DetailSheet>`)}
    >
      <Stage label={tr("Tap a card -> sheet (swipe down / backdrop / button close it)")} padded={false} surface="canvas">
        {/* The scene is the Stage itself: no border of its own (it doubled the
            Stage's), and a minimum height instead of a fixed one - room for the
            sheet on a wide screen, the full list of cards on a narrow one. */}
        <div
          style={{
            position: "relative",
            overflow: "hidden",
            width: "100%",
            minHeight: 440,
            borderRadius: R.md,
            padding: SP[4],
            boxSizing: "border-box",
          }}
        >
          <div style={{ fontSize: FS.lg, fontWeight: FW.heavy, color: C.ink, marginBottom: SP[4] }}>
            {tr("Tasks")}
          </div>
          <CardGrid minColWidth={200}>
            {DEMO_TASKS().map((t) => (
              <Card
                key={t.id}
                accentBar={PRIO[t.prio].dot}
                onClick={() => setOpenId(t.id)}
                style={{ marginBottom: 0 }}
              >
                <div style={{ fontSize: FS.base, fontWeight: FW.bold, color: C.ink, marginBottom: SP[2] }}>
                  {t.title}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: SP[2], flexWrap: "wrap", marginBottom: SP[2] }}>
                  <PrioTag p={t.prio} />
                  <Tag name={t.tag} />
                </div>
                <Author name={t.author} kind={t.author === tr("Agent") ? "agent" : "person"} when={tr(STATUS[t.status].label)} />
              </Card>
            ))}
          </CardGrid>

          <DetailSheet
            open={active !== null}
            onClose={() => setOpenId(null)}
            actions={
              <>
                <Button variant="secondary" fullWidth onClick={() => setOpenId(null)}>
                  {tr("Close")}
                </Button>
                <Button variant="primary" fullWidth onClick={() => setOpenId(null)}>
                  {tr("Done")}
                </Button>
              </>
            }
          >
            {active && (
              <>
                <div style={{ display: "flex", alignItems: "center", gap: SP[2], marginBottom: SP[3] }}>
                  <PrioTag p={active.prio} />
                  <Tag name={active.tag} />
                  <Pill bg={C.hover ?? ""} fg={C.body ?? ""}>
                    <span style={{ width: 6, height: 6, borderRadius: 999, background: STATUS[active.status].dot }} />
                    {tr(STATUS[active.status].label)}
                  </Pill>
                </div>
                <h2 style={{ fontSize: FS.xl, fontWeight: FW.heavy, color: C.ink, margin: `0 0 ${SP[2]}px` }}>
                  {active.title}
                </h2>
                <div style={{ marginBottom: SP[4] }}>
                  <Author name={active.author} kind={active.author === tr("Agent") ? "agent" : "person"} when={tr("today")} />
                </div>
                <p style={{ fontSize: FS.base, color: C.body, lineHeight: 1.6, margin: 0 }}>
                  {active.body}
                </p>
                {/* extra content to show the inner scroll */}
                <p style={{ fontSize: FS.base, color: C.body, lineHeight: 1.6, marginTop: SP[4] }}>
                  {active.body} {active.body}
                </p>
              </>
            )}
          </DetailSheet>
        </div>
      </Stage>
    </Section>
  );
}

/* ---------------------------------------------------- Other components */

function ChipSection() {
  const [active, setActive] = useState(tr("Mine"));
  const chips = [tr("All"), tr("Mine"), tr("Important"), tr("Completed")];
  const [tab, setTab] = useState(tr("All"));
  const tabs: [string, number][] = [[tr("All"), 24], [tr("Favourites"), 6], [tr("Breakfasts"), 8], [tr("Dinners"), 10]];
  return (
    <Section
      title="Chip"
      what={tr("A rectangular selectable filter (not a pill). Active - accent border + accentSoft fill + accent text; inactive - a hairline border on a card background. variant=tab - a row of pill tabs for a strip of sections: the selected one is filled with the accent colour and a sheen, count adds a muted number.")}
      when={tr("Sets of filters or toggles in a list header or in FilterSheet. For a boolean item use Checkbox.")}
      code={tr(`import { Chip } from '@rukin/ui';

const [active, setActive] = useState('Mine');

{chips.map((c) => (
  <Chip key={c} label={c} active={c === active} onClick={() => setActive(c)} />
))}

// tab row: pills, the selected one is filled with the accent colour
<Chip variant="tab" label="All" count={24} active onClick={...} />`)}
    >
      <Stage label={tr("Single selection")} align="center">
        {chips.map((c) => (
          <Chip key={c} label={c} active={c === active} onClick={() => setActive(c)} />
        ))}
      </Stage>
      <Stage label={tr("Tab row (variant=tab)")} align="center">
        {tabs.map(([t, n]) => (
          <Chip key={t} variant="tab" label={t} count={n} active={t === tab} onClick={() => setTab(t)} />
        ))}
      </Stage>
    </Section>
  );
}

function PillSection() {
  const { C } = useTheme();
  return (
    <Section
      title="Pill"
      what={tr("The basic rounded label - the primitive that Tag and Chip are built on. Accepts any bg/fg; active inverts it to an fg background + white text.")}
      when={tr("A low-level building block for your own labels and statuses. For ready-made roles use Tag (category) or PrioTag (priority).")}
      code={tr(`import { Pill } from '@rukin/ui';

<Pill bg={C.accentSoft} fg={C.accentOnSoft}>draft</Pill>
<Pill bg={C.hover} fg={C.body}>note</Pill>
<Pill bg={C.hover} fg={C.body} active>selected</Pill>`)}
    >
      <Stage label={tr("Examples")} align="center">
        <Pill bg={C.accentSoft ?? ""} fg={C.accentOnSoft ?? ""}>{tr("draft")}</Pill>
        <Pill bg={C.hover ?? ""} fg={C.body ?? ""}>{tr("note")}</Pill>
        <Pill bg={C.hover ?? ""} fg={C.body ?? ""} active>
          {tr("selected")}
        </Pill>
      </Stage>
    </Section>
  );
}

function TileSection() {
  const { C } = useTheme();
  const demoIcon = (name: IconName) => (
    <div
      style={{
        width: 46,
        height: 46,
        borderRadius: R.md,
        background: C.accentSoft ?? "",
        display: "grid",
        placeItems: "center",
      }}
    >
      <Icon name={name} size={24} color={C.accent ?? ""} />
    </div>
  );
  return (
    <Section
      title="Tile"
      what={tr("A launcher tile for the app hub: icon + name + description, a soon state (muted content + a badge, the tile surface stays as is) and a favourite star in the top right corner. With href it renders as <a> (hub navigation), otherwise as <div> with onClick. Values come from tokens; the amber of the star is deliberately the same in both themes.")}
      when={tr("The app hub (a grid of entry points), any grid of link tiles. soon - the section is not ready yet, default - a regular tile; starred - marked as a favourite (show it in ALL lists, not only outside the favourites tab).")}
      code={tr(`import { Tile } from '@rukin/ui';

<Tile icon={<AppIcon/>} name="Tasks" desc="family list" href="/tasks" starred />
<Tile icon={<AppIcon/>} name="Gym" desc="workouts" state="soon" />`)}
    >
      <Stage label={tr("States")} align="stretch" surface="canvas">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
            gap: SP[3],
            width: "100%",
          }}
        >
          <Tile icon={demoIcon("check")} name={tr("Tasks")} desc={tr("list")} href="#" starred />
          <Tile icon={demoIcon("calendar")} name={tr("Calendar")} desc={tr("events")} href="#" />
          <Tile icon={demoIcon("zap")} name="Gym" desc={tr("workouts")} state="soon" />
          <Tile icon={demoIcon("star")} name={tr("Digest")} desc={tr("ideas")} state="default" />
        </div>
      </Stage>
    </Section>
  );
}

function AppHeaderSection() {
  // Local state: in the demo the button is live (the icon switches), but it does not
  // touch the showcase's own theme - otherwise the section would control the whole page.
  // It starts from the real theme and follows it: with a hard false the demo in the
  // dark theme showed a moon while the showcase toggle next to it showed a sun.
  const { dark: themeDark } = useTheme();
  const [dark, setDark] = useState(themeDark);
  useEffect(() => setDark(themeDark), [themeDark]);
  const toggle = () => setDark((v) => !v);
  return (
    <Section
      title="AppHeader"
      what={tr("The one and only header for mini apps: it sticks to the top, with the title and subtitle on the left, actions on the right, an optional second row (chips, search) and an overline (the date in Tasks). Invariant: the sticky block has NO outer margins - all spacing comes from its own padding, otherwise a transparent gap is left under the header and content scrolls through it. bleed stretches the background over the parent's side padding (value = the parent's padding) without doubling the content inset.")}
      when={tr("Any mini app in the hub. The theme button is ALWAYS the rightmost one; do not add your own “back” button - in a mini app, back is handled by the system.")}
      code={tr(`import { AppHeader, ThemeToggle } from '@rukin/ui';

<AppHeader
  title="Energy"
  subtitle="A course of twelve lessons"
  actions={<ThemeToggle dark={dark} onToggle={toggle} />}
/>

// inside a container with 16 side padding:
<AppHeader bleed={16} title="Gallery" below={<FilterChips />} />`)}
    >
      <Stage label={tr("Title + subtitle + theme")} align="stretch" surface="canvas">
        <div style={{ width: "100%" }}>
          <AppHeader
            title={tr("Energy")}
            subtitle={tr("A course of twelve lessons - 4 weeks")}
            actions={<ThemeToggle dark={dark} onToggle={toggle} />}
          />
        </div>
      </Stage>
      <Stage label={tr("Overline + several actions")} align="stretch" surface="canvas">
        <div style={{ width: "100%" }}>
          <AppHeader
            overline={tr("Tuesday, 28 July")}
            title={tr("Tasks")}
            actions={
              <>
                <Button variant="icon" tone="surface" title={tr("Filter")}>
                  <Icon name="filter" size={18} />
                </Button>
                <ThemeToggle dark={dark} onToggle={toggle} />
              </>
            }
          />
        </div>
      </Stage>
      <Stage label={tr("Second row (filter chips)")} align="stretch" surface="canvas">
        <div style={{ width: "100%" }}>
          <AppHeader
            title={tr("Gallery")}
            actions={<ThemeToggle dark={dark} onToggle={toggle} />}
            below={
              <div style={{ display: "flex", gap: SP[2], overflowX: "auto", padding: 4, margin: -4 }}>
                <Chip label={tr("All")} active onClick={() => {}} />
                <Chip label={tr("Portrait")} onClick={() => {}} />
                <Chip label={tr("Video")} onClick={() => {}} />
              </div>
            }
          />
        </div>
      </Stage>
    </Section>
  );
}

function TagSection() {
  const [tags, setTags] = useState([tr("documents"), tr("shopping"), tr("family")]);
  return (
    <Section
      title="Tag"
      what={tr("A monochrome category label (a Pill styled with the TAG_STYLE theme). Always neutral in colour - a category must not compete with priority for attention. With onRemove it becomes a dismissible label: a clickable × (SVG) with a hover highlight appears on the right.")}
      when={tr("A task's category or project: documents, shopping, family. onRemove - when the label can be removed (selected filters, tags in a form). Leave colour-as-meaning to PrioTag and statuses.")}
      code={tr(`import { Tag } from '@rukin/ui';

<Tag name="documents" />
<Tag name="shopping" onRemove={() => removeTag('shopping')} />`)}
    >
      <Stage label={tr("Static categories")} align="center">
        <Tag name={tr("documents")} />
        <Tag name={tr("shopping")} />
        <Tag name={tr("family")} />
        <Tag name={tr("sport")} />
      </Stage>
      <Stage label={tr("Removable (× removes it)")} align="center">
        {tags.length === 0 ? (
          <ResetTags onReset={() => setTags([tr("documents"), tr("shopping"), tr("family")])} />
        ) : (
          tags.map((t) => (
            <Tag key={t} name={t} onRemove={() => setTags((xs) => xs.filter((x) => x !== t))} />
          ))
        )}
      </Stage>
    </Section>
  );
}

function ResetTags({ onReset }: { onReset: () => void }) {
  const { C } = useTheme();
  return (
    <button
      onClick={onReset}
      style={{
        border: `1.5px solid ${C.controlBorder}`,
        borderRadius: R.sm,
        background: C.card,
        color: C.body,
        fontSize: FS.sm,
        fontWeight: FW.semibold,
        fontFamily: "inherit",
        padding: "6px 12px",
        cursor: "pointer",
      }}
    >
      {tr("All removed - restore")}
    </button>
  );
}

function PrioTagSection() {
  return (
    <Section
      title="PrioTag"
      what={tr("A priority label with a coloured dot. Colour = meaning (high red, med amber, low grey), taken from the theme's PRIO map.")}
      when={tr("Show a task's priority on a card and in the sheet. The only place where colour carries the meaning of priority.")}
      code={`import { PrioTag } from '@rukin/ui';

<PrioTag p="high" />
<PrioTag p="med" />
<PrioTag p="low" />`}
    >
      <Stage label={tr("Priorities")} align="center">
        <PrioTag p="high" />
        <PrioTag p="med" />
        <PrioTag p="low" />
      </Stage>
    </Section>
  );
}

function AuthorSection() {
  return (
    <Section
      title="Author"
      what={tr("An author byline with an optional time. People are monochrome; the only coloured exception is an agent (purple + a ◆ marker), set with kind=\"agent\". This is the kit's agent tag.")}
      when={tr("Who created or changed a task, and when. In the activity feed, on a card, in the details.")}
      code={tr(`import { Author } from '@rukin/ui';

<Author name="Anya" when="2 h ago" />
<Author name="Agent" kind="agent" when="just now" />`)}
    >
      <Stage label={tr("Authors")} align="center">
        <Author name={tr("Anya")} when={tr("2 h ago")} />
        <Author name={tr("Misha")} when={tr("yesterday")} />
        <Author name={tr("Agent")} kind="agent" when={tr("just now")} />
        <Author name={tr("system")} kind="system" when="09:30" />
      </Stage>
    </Section>
  );
}

function CardSection() {
  const { C } = useTheme();
  return (
    <Section
      title="Card"
      what={tr("A container surface. By default it is the tasks canon (card background, md radius, soft shadow / hairline in the dark theme). Two opt-in layers: accentBar (a priority bar on the left) and glass (the gym glassmorphism layer from the optional token set).")}
      when={tr("A wrapper for any entity card. accentBar - when you need a visual priority accent on the left. glass - the gym aesthetic only; the tasks canon does without it.")}
      code={tr(`import { Card } from '@rukin/ui';

<Card>Plain card</Card>
<Card accentBar={C.accent}>With a priority bar</Card>
<Card glass="card">The gym glass layer</Card>`)}
    >
      <Stage label={tr("Layers")} align="stretch" surface="canvas">
        <div style={{ flex: "1 1 220px" }}>
          <Card style={{ marginBottom: 0 }}>
            <b style={{ color: C.ink }}>{tr("Plain")}</b>
            <div style={{ color: C.body, fontSize: FS.sm, marginTop: 4 }}>{tr("canonical surface")}</div>
          </Card>
        </div>
        <div style={{ flex: "1 1 220px" }}>
          <Card accentBar={C.accent} style={{ marginBottom: 0 }}>
            <b style={{ color: C.ink }}>accentBar</b>
            <div style={{ color: C.body, fontSize: FS.sm, marginTop: 4 }}>{tr("priority bar on the left")}</div>
          </Card>
        </div>
        <div style={{ flex: "1 1 220px" }}>
          <Card glass="card" style={{ marginBottom: 0, background: C.accentSoft }}>
            <b style={{ color: C.ink }}>glass="card"</b>
            <div style={{ color: C.body, fontSize: FS.sm, marginTop: 4 }}>{tr("optional gym layer")}</div>
          </Card>
        </div>
      </Stage>
    </Section>
  );
}

/* ------------------------------------------------------------------ Radio */

function RadioSection() {
  const [val, setVal] = useState("med");
  return (
    <Section
      title="Radio"
      what={tr("A mutually exclusive choice: real input type=radio elements behind a custom circle with a dot. RadioGroup ties the set together with one name (native arrow-key navigation + screen reader), Radio is a single option. States: unchecked / checked / disabled. Works in both themes.")}
      when={tr("Exactly one option from a set: priority, type, mode. For multiple selection - Checkbox; for an on/off setting - Switch.")}
      code={tr(`import { RadioGroup } from '@rukin/ui';

const [val, setVal] = useState('med');

<RadioGroup label="Priority" value={val} onChange={setVal}
  options={[
    { value: 'high', label: 'High' },
    { value: 'med',  label: 'Medium' },
    { value: 'low',  label: 'Low' },
  ]} />`)}
    >
      <Stage label={tr("Live selection (arrow keys work)")} align="flex-start">
        <RadioGroup
          label={tr("Priority")}
          value={val}
          onChange={setVal}
          options={[
            { value: "high", label: tr("High") },
            { value: "med", label: tr("Medium") },
            { value: "low", label: tr("Low") },
          ]}
        />
      </Stage>
      <Stage label={tr("In a row + a disabled option")} align="center">
        <RadioGroup
          row
          value={val}
          onChange={setVal}
          options={[
            { value: "high", label: tr("High") },
            { value: "med", label: tr("Medium") },
            { value: "low", label: tr("Low"), disabled: true },
          ]}
        />
      </Stage>
    </Section>
  );
}

/* ----------------------------------------------------------------- Switch */

function SwitchSection() {
  const [push, setPush] = useState(true);
  const [digest, setDigest] = useState(false);
  return (
    <Section
      title="Switch"
      what={tr("An on/off setting toggle: a pill track + an animated sliding thumb. Semantics - a setting that takes effect immediately, not ticking an item. Under the hood it is an input type=checkbox role=switch (keyboard + screen reader). States: on / off / disabled, in both themes.")}
      when={tr("Toggle a setting: notifications, dark theme, autosave. For ticking a task or choosing from a set - Checkbox.")}
      code={tr(`import { Switch } from '@rukin/ui';

const [on, setOn] = useState(true);

<Switch label="Push notifications" checked={on} onChange={setOn} />`)}
    >
      <Stage label={tr("Live settings")} align="flex-start">
        <div style={{ display: "flex", flexDirection: "column", gap: SP[3] }}>
          <Switch label={tr("Push notifications")} checked={push} onChange={setPush} />
          <Switch label={tr("Morning digest")} checked={digest} onChange={setDigest} />
        </div>
      </Stage>
      <Stage label={tr("States")} align="center">
        <Switch label="On" checked />
        <Switch label="Off" checked={false} />
        <Switch label="Disabled on" checked disabled />
        <Switch label="Disabled off" disabled />
      </Stage>
    </Section>
  );
}

/* ----------------------------------------------------------------- Select */

function SelectSection() {
  const [author, setAuthor] = useState("");
  const [tag, setTag] = useState("docs");
  const [cats, setCats] = useState<string[]>(["docs", "family"]);
  return (
    <Section
      title="Select"
      what={tr("A dropdown select: a trigger button + a floating list of options. Keyboard (arrow keys/Enter/Escape), close on outside click, hover highlight. Options are an array of { value, label }. The multiple prop turns on multi-select: value is an array, a click toggles an item (the list stays open), and the selected items get a tick and show as tags in the trigger. States: closed / open / disabled. Works in both themes.")}
      when={tr("Picking one of many when there are more options than is comfortable to show as Radio/Chip: author, category, status, city. Multi-select - for a set of values: tags, participants, filters.")}
      code={tr(`import { Select } from '@rukin/ui';

const [tag, setTag] = useState('docs');

<Select value={tag} onChange={setTag}
  options={[
    { value: 'docs',   label: 'Documents' },
    { value: 'buy',    label: 'Shopping' },
    { value: 'family', label: 'Family' },
  ]} />

// multi-select:
const [cats, setCats] = useState(['docs', 'family']);
<Select multiple value={cats} onChange={setCats} options={...} />`)}
    >
      <Stage label={tr("Live selection")} align="flex-start">
        <div style={{ display: "flex", gap: SP[4], flexWrap: "wrap" }}>
          <div style={{ width: 220 }}>
            <Select
              value={tag}
              onChange={setTag}
              options={[
                { value: "docs", label: tr("Documents") },
                { value: "buy", label: tr("Shopping") },
                { value: "family", label: tr("Family") },
                { value: "sport", label: tr("Sport") },
              ]}
            />
          </div>
          <div style={{ width: 220 }}>
            <Select
              value={author}
              onChange={setAuthor}
              placeholder={tr("Who is the assignee?")}
              options={[
                { value: "anya", label: tr("Anya") },
                { value: "misha", label: tr("Misha") },
                { value: "agent", label: tr("Agent") },
              ]}
            />
          </div>
        </div>
      </Stage>
      <Stage label={tr("Multi-select (multiple)")} align="flex-start">
        <div style={{ width: 300 }}>
          <Select
            multiple
            value={cats}
            onChange={setCats}
            placeholder={tr("Choose categories…")}
            options={[
              { value: "docs", label: tr("Documents") },
              { value: "buy", label: tr("Shopping") },
              { value: "family", label: tr("Family") },
              { value: "sport", label: tr("Sport") },
              { value: "work", label: tr("Work") },
            ]}
          />
        </div>
      </Stage>
      <Stage label="Disabled" align="flex-start">
        <div style={{ width: 220 }}>
          <Select value="docs" disabled options={[{ value: "docs", label: tr("Documents") }]} />
        </div>
      </Stage>
    </Section>
  );
}

/* ------------------------------------------------------------------- Tabs */

function TabsSection() {
  const { C } = useTheme();
  const [tab, setTab] = useState("open");
  return (
    <Section
      title="Tabs"
      what={tr("A tab switcher: a tab bar with an accent underline indicator on the active tab. Controlled (value + onChange) or uncontrolled (defaultValue). Tabs are real buttons with role=tab, navigated with the arrow keys. Works in both themes.")}
      when={tr("Sections of one screen: Open/Completed, New/Postponed, settings tabs. For a set of filters - Chip.")}
      code={tr(`import { Tabs } from '@rukin/ui';

const [tab, setTab] = useState('open');

<Tabs value={tab} onChange={setTab}
  items={[
    { value: 'open', label: 'Open' },
    { value: 'done', label: 'Completed' },
    { value: 'all',  label: 'All' },
  ]} />`)}
    >
      <Stage label={tr("Controlled (arrow keys work)")} align="stretch" padded={false}>
        <div style={{ width: "100%", padding: SP[4], boxSizing: "border-box" }}>
          <Tabs
            value={tab}
            onChange={setTab}
            items={[
              { value: "open", label: tr("Open items") },
              { value: "done", label: tr("Completed") },
              { value: "all", label: tr("All") },
              { value: "arch", label: tr("Archive"), disabled: true },
            ]}
          />
          <div style={{ padding: SP[4], fontSize: FS.base, color: C.body }}>
            {tr("Active tab:")} <b style={{ color: C.ink }}>{tab}</b>
          </div>
        </div>
      </Stage>
    </Section>
  );
}

/* ------------------------------------------------------ Feedback: Toast */

function ToastSection() {
  const { show } = useToast();
  return (
    <Section
      title="Toast"
      what={tr("An “action done” snackbar pop-up: it appears at the bottom, stays for a few seconds and slides away by itself. An optional action button (for example “Undo”) cancels the timer. It is shown through a provider: wrap the app in <ToastProvider> once and call useToast().show(...) from anywhere. Tones: default / success / error - the colour comes from the theme tokens.")}
      when={tr("Confirm a destructive but undoable action (deleted/moved/archived) with a chance to undo it. For a persistent notification in a list - Notification; for an important block in the page flow - Alert.")}
      code={tr(`import { ToastProvider, useToast } from '@rukin/ui';

// once, around the app:
<ToastProvider>{app}</ToastProvider>

// anywhere inside:
const { show } = useToast();
show('Task deleted.', { actionLabel: 'Undo', onAction: undo });
show('Saved.', { tone: 'success' });`)}
    >
      <Stage label={tr("Press - the toast slides in from the bottom")} align="center">
        <Button variant="secondary" onClick={() => show(tr("Action done."))}>
          {tr("Show toast")}
        </Button>
        <Button
          variant="secondary"
          onClick={() =>
            show(tr("Task deleted."), {
              actionLabel: tr("Undo"),
              onAction: () => show(tr("Restored."), { tone: "success" }),
            })
          }
        >
          {tr("With an Undo button")}
        </Button>
      </Stage>
      <Stage label={tr("Tones")} align="center">
        <Button variant="secondary" onClick={() => show(tr("Done."), { tone: "success" })}>
          success
        </Button>
        <Button variant="secondary" onClick={() => show(tr("Couldn't save."), { tone: "error" })}>
          error
        </Button>
      </Stage>
    </Section>
  );
}

/* ---------------------------------------------------------- Feedback: Alert */

function AlertSection() {
  const [open, setOpen] = useState(true);
  return (
    <Section
      title="Alert / Infobox"
      what={tr("A static notice block in the page flow (not an overlay). Four tones: info (accent), success (green), warning (amber), error (red) - all colours come from tokens, with a soft fill, a thin border in the same tone and an icon on the left of the first line (there is no coloured stripe on the left: on a rounded block it read as a heavy arc). An optional × button dismisses it.")}
      when={tr("Show status or context right where it applies: a hint on a form, the result of an operation, a deadline warning, a block-level validation error. For a brief pop-up message use Toast; for a modal decision use Modal.")}
      code={tr(`import { Alert } from '@rukin/ui';

<Alert tone="info" title="Heads up">The meeting has moved to 15.09.</Alert>
<Alert tone="success">Documents sent.</Alert>
<Alert tone="warning" title="Deadline approaching">2 days left.</Alert>
<Alert tone="error" title="Error" onClose={dismiss}>The date is in the past.</Alert>`)}
    >
      <Stage label={tr("Tones")} align="stretch">
        <div style={{ display: "flex", flexDirection: "column", gap: SP[3], width: "100%" }}>
          <Alert tone="info" title={tr("Heads up")}>
            {tr("The meeting with the contractor is set for 15.09 at 10:00.")}
          </Alert>
          <Alert tone="success" title={tr("Sent")}>
            {tr("Documents sent, awaiting confirmation.")}
          </Alert>
          <Alert tone="warning" title={tr("Deadline approaching")}>
            {tr("2 days left to submit.")}
          </Alert>
          <Alert tone="error" title={tr("Validation error")}>
            {tr("The date cannot be in the past.")}
          </Alert>
        </div>
      </Stage>
      <Stage label={tr("With a close button")} align="stretch">
        <div style={{ width: "100%" }}>
          {open ? (
            <Alert tone="info" title={tr("Dismissible")} onClose={() => setOpen(false)}>
              {tr("Press × on the right to dismiss this block.")}
            </Alert>
          ) : (
            <Button variant="secondary" onClick={() => setOpen(true)}>
              {tr("Restore block")}
            </Button>
          )}
        </div>
      </Stage>
    </Section>
  );
}

/* -------------------------------------------------------- Feedback: Tooltip */

function TooltipSection() {
  return (
    <Section
      title="Tooltip"
      what={tr("A short hint next to its trigger, shown on hover or focus. The placement prop sets the side (top / bottom / left / right); it appears after a delay and hides on pointer leave / blur / Escape. The trigger gets aria-describedby. On touch devices (no hover) it appears on focus - a tap on a focusable element.")}
      when={tr("Explain an icon button or truncated text with a short phrase. For rich or important content use Popover - a tooltip is only for short labels.")}
      code={tr(`import { Button, Icon, Tooltip } from '@rukin/ui';

<Tooltip content="Move to archive" placement="top">
  <Button variant="icon" tone="muted" title="Archive"><Icon name="download" size={18} /></Button>
</Tooltip>`)}
    >
      <Stage label={tr("Hover / focus (Tab)")} align="center">
        <Tooltip content={tr("Above")} placement="top">
          <Button variant="secondary">top</Button>
        </Tooltip>
        <Tooltip content={tr("Below")} placement="bottom">
          <Button variant="secondary">bottom</Button>
        </Tooltip>
        <Tooltip content={tr("On the left")} placement="left">
          <Button variant="secondary">left</Button>
        </Tooltip>
        <Tooltip content={tr("On the right")} placement="right">
          <Button variant="secondary">right</Button>
        </Tooltip>
      </Stage>
      <Stage label={tr("On an icon")} align="center">
        <Tooltip content={tr("Move to archive")} placement="top">
          <Button variant="icon" tone="muted" title={tr("To archive")}>
            <Icon name="download" size={18} />
          </Button>
        </Tooltip>
      </Stage>
    </Section>
  );
}

/* --------------------------------------------------- Feedback: Notification */

const BellIcon = () => (
  <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path
      d="M10 3 C7.5 3 6 5 6 7.5 C6 11 4.5 12 4.5 13 H15.5 C15.5 12 14 11 14 7.5 C14 5 12.5 3 10 3 Z M8.5 15 C8.7 16 9.3 16.5 10 16.5 C10.7 16.5 11.3 16 11.5 15"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

function NotificationSection() {
  const [items, setItems] = useState([1, 2]);
  return (
    <Section
      title="Notification"
      what={tr("A notification card for lists (larger than a toast, persistent). Slots: icon/avatar, title, text, time, actions and × to dismiss. read=false (unread, the default) - an accent dot + a soft fill; read - a regular surface. A stack is a column with a gap.")}
      when={tr("A feed of notifications or events: a new message, an assigned task, a reminder. For a brief “done” use Toast; for a static context block use Alert.")}
      code={tr(`import { Notification, Button } from '@rukin/ui';

<Notification title="Task assigned" time="5 min ago" icon={<Bell/>}
  actions={<Button variant="secondary" onClick={open}>Open</Button>}
  onClose={dismiss}>
  Renew the lease - this one is yours.
</Notification>

<Notification title="Already read" time="yesterday" read>All good.</Notification>`)}
    >
      <Stage label={tr("Stack (unread / read)")} align="stretch" surface="canvas">
        <div style={{ display: "flex", flexDirection: "column", gap: SP[3], width: "100%", maxWidth: 460 }}>
          {items.includes(1) && (
            <Notification
              title={tr("Task assigned")}
              time={tr("5 min ago")}
              icon={<BellIcon />}
              onClose={() => setItems((xs) => xs.filter((x) => x !== 1))}
              actions={
                <Button variant="secondary" onClick={() => undefined}>
                  {tr("Open")}
                </Button>
              }
            >
              {tr("“Renew the flat lease” is now assigned to you.")}
            </Notification>
          )}
          {items.includes(2) && (
            <Notification
              title={tr("Reminder")}
              time={tr("1 h ago")}
              icon={<BellIcon />}
              onClose={() => setItems((xs) => xs.filter((x) => x !== 2))}
            >
              {tr("Team call tomorrow at 9:30.")}
            </Notification>
          )}
          <Notification title={tr("Digest sent")} time={tr("yesterday")} read icon={<BellIcon />}>
            {tr("Three ideas for the weekend - take a look when you have a minute.")}
          </Notification>
          {items.length === 0 && (
            <Button variant="secondary" onClick={() => setItems([1, 2])}>
              {tr("Restore notifications")}
            </Button>
          )}
        </div>
      </Stage>
    </Section>
  );
}

/* ---------------------------------------------------- Feedback: EmptyState */

function EmptyStateSection() {
  const { show } = useToast();
  return (
    <Section
      title="EmptyState"
      what={tr("A centred placeholder for “nothing here yet” screens: an illustration/icon slot (with a built-in fallback), a title, a description and an optional action button. Supporting text is muted.")}
      when={tr("A list with no data: no tasks, an empty search, a clear inbox. It shows what to do next instead of a bare screen.")}
      code={tr(`import { EmptyState, Button } from '@rukin/ui';

<EmptyState
  title="No tasks yet"
  description="Add your first one and it will show up here."
  action={<Button variant="primary" onClick={add}>Add task</Button>}
/>`)}
    >
      <Stage label={tr("Empty list")} align="stretch">
        <div style={{ width: "100%" }}>
          <EmptyState
            title={tr("No tasks yet")}
            description={tr("Add your first task and it will show up in this list.")}
            action={
              <Button variant="primary" onClick={() => show(tr("Added."), { tone: "success" })}>
                {tr("Add task")}
              </Button>
            }
          />
        </div>
      </Stage>
    </Section>
  );
}

/* ----------------------------------------------------- Feedback: Modal */

function ModalSection() {
  const [open, setOpen] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [danger, setDanger] = useState(false);
  const { show } = useToast();
  return (
    <Section
      title="Modal / Confirm"
      what={tr("A centred modal with a backdrop: title, content, a footer with buttons, a close button. Closes on Esc, a backdrop click and ×. While open it locks page scroll and traps focus inside (Tab cycles), and on close it returns focus to the trigger. ConfirmDialog is a thin wrapper: title + message + Cancel/Confirm; the danger variant colours the button red from the priority token.")}
      when={tr("When a decision or input is worth interrupting the flow for: confirming a deletion, a form in an overlay, an important message. For a non-blocking notice use Alert/Toast; for entity details in a bottom sheet use DetailSheet.")}
      code={tr(`import { Modal, ConfirmDialog, Button } from '@rukin/ui';

<Modal open={open} onClose={close} title="Title"
  footer={<Button variant="primary" fullWidth onClick={close}>OK</Button>}>
  Modal content.
</Modal>

<ConfirmDialog open={ask} onClose={close} onConfirm={remove}
  title="Delete task?" message="This cannot be undone."
  confirmLabel="Delete" danger />`)}
    >
      <Stage label={tr("Open it")} align="center">
        <Button variant="secondary" onClick={() => setOpen(true)}>
          {tr("Open modal")}
        </Button>
        <Button variant="secondary" onClick={() => setConfirm(true)}>
          {tr("Confirmation")}
        </Button>
        <Button variant="secondary" onClick={() => setDanger(true)}>
          {tr("Destructive action")}
        </Button>
      </Stage>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={tr("Task details")}
        footer={
          <>
            <Button variant="secondary" fullWidth onClick={() => setOpen(false)}>
              {tr("Close")}
            </Button>
            <Button variant="primary" fullWidth onClick={() => setOpen(false)}>
              {tr("Save")}
            </Button>
          </>
        }
      >
        {tr("Any content can go here - a form, text, nested components. Esc, a backdrop click or × closes it. Focus is trapped inside: Tab through the buttons.")}
      </Modal>

      <ConfirmDialog
        open={confirm}
        onClose={() => setConfirm(false)}
        onConfirm={() => show(tr("Confirmed."), { tone: "success" })}
        title={tr("Mark as done?")}
        message={tr("The task will move to the “Done” section.")}
        confirmLabel={tr("Mark")}
      />

      <ConfirmDialog
        open={danger}
        onClose={() => setDanger(false)}
        onConfirm={() => show(tr("Task deleted."), { tone: "error" })}
        title={tr("Delete task?")}
        message={tr("This cannot be undone - there is no way to restore the task.")}
        confirmLabel={tr("Delete")}
        danger
      />
    </Section>
  );
}

/* --------------------------------------------------------- Data: Table */

type Row = { name: string; author: string; prio: number; done: number };
const TABLE_ROWS = perLang((): Row[] => [
  { name: tr("Build the UI-Kit"), author: tr("Agent"), prio: 1, done: 8 },
  { name: tr("Renew the lease"), author: tr("Anya"), prio: 1, done: 3 },
  { name: tr("Invite guests"), author: tr("Misha"), prio: 2, done: 1 },
  { name: tr("English B2"), author: tr("Anya"), prio: 3, done: 12 },
]);

function TableSection() {
  const { C } = useTheme();
  return (
    <Section
      title="Table"
      what={tr("A data table: columns are defined by an array of { key, title, align, render }, rows are objects. Header, zebra stripes, hairline dividers, row hover, per-column alignment. Sorting on header click (internal - the table reorders the rows itself, or external via sort + onSortChange). On a narrow screen the container scrolls horizontally.")}
      when={tr("A list of records with several fields that people need to compare column by column. For standalone entity cards use Card/CardGrid.")}
      code={tr(`import { Table } from '@rukin/ui';

<Table
  rows={rows}
  columns={[
    { key: 'name', title: 'Task', sortable: true },
    { key: 'author', title: 'Author' },
    { key: 'done', title: 'Done', align: 'right', sortable: true,
      render: (r) => \`\${r.done}%\` },
  ]}
/>`)}
    >
      <Stage label={tr("Sortable (click “Task” / “Done”)")} align="stretch" padded={false}>
        <div style={{ width: "100%", padding: SP[4], boxSizing: "border-box" }}>
          <Table<Row>
            rows={TABLE_ROWS()}
            defaultSort={{ key: "done", dir: "desc" }}
            columns={[
              { key: "name", title: tr("Task"), sortable: true },
              {
                key: "author",
                title: tr("Author"),
                render: (r) => <Author name={r.author} kind={r.author === tr("Agent") ? "agent" : "person"} />,
              },
              {
                key: "prio",
                title: tr("Priority"),
                align: "center",
                render: (r) => (
                  <PrioTag p={(["low", "high", "med", "low"][r.prio] ?? "low") as "high" | "med" | "low"} />
                ),
              },
              {
                key: "done",
                title: tr("Done"),
                align: "right",
                sortable: true,
                render: (r) => (
                  <span style={{ color: C.ink, fontWeight: FW.semibold }}>{r.done}%</span>
                ),
              },
            ]}
          />
        </div>
      </Stage>
    </Section>
  );
}

/* ---------------------------------------------------- Data: Pagination */

function PaginationSection() {
  const { C } = useTheme();
  const [page, setPage] = useState(4);
  const [small, setSmall] = useState(2);
  return (
    <Section
      title="Pagination"
      what={tr("Pagination: page numbers + previous/next buttons, an ellipsis for long ranges, the active page in the accent colour, prev/next dimmed at the ends. Controlled: current (from 1) + total (number of pages) + onChange. When the numbers do not fit the width, the row collapses on its own into “previous, 4 / 20, next” (compact=\"auto\" by default); compact always uses the short view, compact={false} turns it off.")}
      when={tr("A list or table split into pages, when infinite scroll doesn't fit. For “N more” without page numbers use a plain “Load more” button.")}
      code={tr(`import { Pagination } from '@rukin/ui';

const [page, setPage] = useState(1);

<Pagination current={page} total={20} onChange={setPage} />

// a narrow row collapses into “‹ 4 / 20 ›” on its own; compact always turns this on
<Pagination current={page} total={20} onChange={setPage} compact />`)}
    >
      <Stage label={tr("Long range (20 pages)")} align="center">
        <div style={{ width: "100%" }}>
          <Pagination current={page} total={20} onChange={setPage} />
          <div style={{ marginTop: SP[3], fontSize: FS.base, color: C.body }}>
            {tr("Page")} {page} {tr("of 20")}
          </div>
        </div>
      </Stage>
      <Stage label={tr("Short (no ellipsis)")} align="center">
        <Pagination current={small} total={5} onChange={setSmall} />
      </Stage>
      <Stage label={tr("Compact (compact prop)")} align="center">
        <Pagination current={page} total={20} onChange={setPage} compact />
      </Stage>
    </Section>
  );
}

/* ------------------------------------------------------ Data: Carousel */

const CAROUSEL_SLIDES = perLang(() => [
  { bg: "#2F6FE0", label: tr("Slide 1") },
  { bg: "#7A5FC0", label: tr("Slide 2") },
  { bg: "#2FA855", label: tr("Slide 3") },
  { bg: "#FF9F0A", label: tr("Slide 4") },
]);

function CarouselSection() {
  return (
    <Section
      title="Carousel"
      what={tr("An image carousel: a horizontal slider showing one slide at a time, swipe with a finger or mouse (pointer events, imperative transform as in DetailSheet), previous/next arrows, indicator dots at the bottom, snapping to slides. When focused - keyboard arrow keys. Slides come from items (images {src, alt}) or slides (any ReactNode[]).")}
      when={tr("An image gallery, onboarding steps, a preview in a detail card. For a long feed-like list use plain horizontal scroll.")}
      code={tr(`import { Carousel } from '@rukin/ui';

<Carousel items={[
  { src: '/a.jpg', alt: 'A' },
  { src: '/b.jpg', alt: 'B' },
]} />

// or custom slides:
<Carousel slides={[<Slide1/>, <Slide2/>]} height={260} />`)}
    >
      <Stage label={tr("Swipe / arrows / dots (focus + ← →)")} align="stretch" padded={false}>
        <div style={{ width: "100%", maxWidth: 460, padding: SP[4], boxSizing: "border-box" }}>
          <Carousel
            height={240}
            slides={CAROUSEL_SLIDES().map((s) => (
              <div
                key={s.label}
                style={{
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: s.bg,
                  color: "#fff",
                  fontSize: FS.xl,
                  fontWeight: FW.heavy,
                }}
              >
                {s.label}
              </div>
            ))}
          />
        </div>
      </Stage>
    </Section>
  );
}

/* ----------------------------------------------------- Data: Accordion */

function AccordionSection() {
  return (
    <Section
      title="Accordion"
      what={tr("Collapsible sections (disclosures): a header trigger reveals the content, the chevron rotates and the height animates (grid-rows 0fr->1fr, no measuring). Mode single (one open at a time, the default) or multiple (several at once). Controlled via openIds + onOpenChange.")}
      when={tr("FAQs, long text with sections, details on demand. For navigation between peer screens use Tabs.")}
      code={tr(`import { Accordion } from '@rukin/ui';

<Accordion
  mode="single"
  items={[
    { id: 'a', title: 'Question 1', content: 'Answer 1' },
    { id: 'b', title: 'Question 2', content: 'Answer 2' },
  ]}
/>`)}
    >
      <Stage label={tr("Single (one open)")} align="stretch" padded={false} surface="canvas">
        <div style={{ width: "100%", maxWidth: 520, padding: SP[4], boxSizing: "border-box" }}>
          <Accordion
            defaultOpenIds={["what"]}
            items={[
              {
                id: "what",
                title: tr("What is the UI-Kit?"),
                content: tr("A single source of tokens and components: change it in one place and it changes everywhere."),
              },
              {
                id: "why",
                title: tr("Why centralise?"),
                content: tr("So that pages don't reinvent the button and the card every time."),
              },
              {
                id: "off",
                title: tr("Disabled section"),
                content: tr("You can't get in here."),
                disabled: true,
              },
            ]}
          />
        </div>
      </Stage>
      <Stage label={tr("Multiple (several at once)")} align="stretch" padded={false} surface="canvas">
        <div style={{ width: "100%", maxWidth: 520, padding: SP[4], boxSizing: "border-box" }}>
          <Accordion
            mode="multiple"
            defaultOpenIds={["one", "two"]}
            items={[
              { id: "one", title: tr("First"), content: tr("Expanded.") },
              { id: "two", title: tr("Second"), content: tr("Also expanded.") },
              { id: "three", title: tr("Third"), content: tr("Collapsed.") },
            ]}
          />
        </div>
      </Stage>
    </Section>
  );
}

/* -------------------------------------------------------- Data: Slider */

function SliderSection() {
  const { C } = useTheme();
  const [vol, setVol] = useState(40);
  const [price, setPrice] = useState<[number, number]>([200, 700]);
  return (
    <Section
      title="Slider"
      what={tr("A range slider: track + fill + thumb. Drag (pointer, touch), click on the track, keyboard (← → one step, PageUp/Down x10, Home/End to the ends). min/max/step, an optional value label, disabled. The range prop gives two thumbs (min and max) with the fill between them - each drags independently and can't pass the other, and value is a [min, max] pair. role=slider + aria-value* for screen readers.")}
      when={tr("Picking a value from a continuous or stepped range: volume, brightness. range is for “from-to” values: price, date or weight in a filter. For discrete options use Radio/Select.")}
      code={tr(`import { Slider } from '@rukin/ui';

const [v, setV] = useState(40);
<Slider value={v} onChange={setV} min={0} max={100} step={5} showValue />

// range (two thumbs):
const [price, setPrice] = useState([200, 700]);
<Slider range value={price} onChange={setPrice} min={0} max={1000} step={50} showValue />`)}
    >
      <Stage label={tr("With a value label")} align="center">
        <div style={{ width: "100%", maxWidth: 360 }}>
          <Slider value={vol} onChange={setVol} min={0} max={100} step={5} showValue ariaLabel={tr("Volume")} />
          <div style={{ marginTop: SP[3], fontSize: FS.base, color: C.body }}>
            {tr("Value:")} <b style={{ color: C.ink }}>{vol}</b>
          </div>
        </div>
      </Stage>
      <Stage label={tr("Range (range prop, two thumbs)")} align="center">
        <div style={{ width: "100%", maxWidth: 360 }}>
          <Slider
            range
            value={price}
            onChange={setPrice}
            min={0}
            max={1000}
            step={50}
            showValue
            ariaLabel={tr("Price")}
            formatValue={(v) => `${v} €`}
          />
          <div style={{ marginTop: SP[3], fontSize: FS.base, color: C.body }}>
            {tr("From")} <b style={{ color: C.ink }}>{price[0]} €</b> {tr("to")} <b style={{ color: C.ink }}>{price[1]} €</b>
          </div>
        </div>
      </Stage>
      <Stage label={tr("Uncontrolled / disabled")} align="center">
        <div style={{ width: "100%", maxWidth: 360, display: "flex", flexDirection: "column", gap: SP[5] }}>
          <Slider defaultValue={65} showValue />
          <Slider defaultValue={30} disabled showValue />
        </div>
      </Stage>
    </Section>
  );
}

/* --------------------------------------------------------- Data: Badge */

function BadgeSection() {
  const { C } = useTheme();
  // Glyphs from the kit's own Icon set. A hand-drawn bell stood here, and its
  // clapper hung apart from the body.
  const glyph = (name: IconName) => <Icon name={name} size={26} color={C.body} />;
  return (
    <Section
      title="Badge"
      what={tr("A counter badge or an indicator dot: a small pill with a number or a bare dot. Tones default / accent / success / warning / error come from tokens, the dot variant has no number, and max caps the count (99+). It can stand on its own or be pinned to a corner of its child element (placement).")}
      when={tr("An unread counter on an icon, the number of items in a filter, a “something new” status dot. For a status spelled out in words use Pill/Tag.")}
      code={tr(`import { Badge } from '@rukin/ui';

<Badge count={5} tone="accent" />
<Badge dot tone="error" />

// in the corner of an icon:
<Badge count={12} tone="error"><Icon name="bell" size={26} /></Badge>`)}
    >
      <Stage label={tr("Standalone badges (tones)")} align="center">
        <Badge count={3} />
        <Badge count={5} tone="accent" />
        <Badge count={12} tone="success" />
        <Badge count={7} tone="warning" />
        <Badge count={128} max={99} tone="error" />
      </Stage>
      <Stage label={tr("Indicator dots")} align="center">
        <Badge dot />
        <Badge dot tone="accent" />
        <Badge dot tone="success" />
        <Badge dot tone="error" />
      </Stage>
      <Stage label={tr("In the corner of an element")} align="center">
        <Badge count={12} tone="error">
          {glyph("bell")}
        </Badge>
        <Badge dot tone="accent">
          {glyph("bell")}
        </Badge>
        <Badge count={3} tone="accent" placement="bottom-right">
          {glyph("mail")}
        </Badge>
      </Stage>
    </Section>
  );
}

/* ------------------------------------------------------ Data: Skeleton */

function SkeletonSection() {
  const { C } = useTheme();
  return (
    <Section
      title="Skeleton"
      what={tr("A loading placeholder with a shimmer: variants text (a line, or several via lines), circle (avatar), rect (an image or card block). The base and highlight colours come from the theme, so it reads well in both. It is decorative (aria-hidden); keep the block itself in a role=status container while loading.")}
      when={tr("A content skeleton while data is on its way - instead of a full-page spinner. When the duration is unknown and there is no percentage, pair it with Progress indeterminate.")}
      code={`import { Skeleton } from '@rukin/ui';

<Skeleton variant="circle" width={44} />
<Skeleton variant="text" lines={3} />
<Skeleton variant="rect" height={140} />`}
    >
      <Stage label={tr("Placeholder card")} align="stretch">
        <div
          style={{
            width: "100%",
            maxWidth: 420,
            display: "flex",
            gap: SP[4],
            padding: SP[4],
            border: `1px solid ${C.faintLine}`,
            borderRadius: R.md,
            background: C.card,
          }}
        >
          <Skeleton variant="circle" width={48} />
          <div style={{ flex: 1 }}>
            <Skeleton variant="text" width="50%" height={14} />
            <div style={{ height: SP[3] }} />
            <Skeleton variant="text" lines={3} />
          </div>
        </div>
      </Stage>
      <Stage label={tr("Image block")} align="stretch">
        <div style={{ width: "100%", maxWidth: 420 }}>
          <Skeleton variant="rect" height={140} />
        </div>
      </Stage>
    </Section>
  );
}

/* ------------------------------------------------------ Data: Progress */

function ProgressSection() {
  const { C } = useTheme();
  const [val, setVal] = useState(45);
  return (
    <Section
      title="Progress"
      what={tr("Progress: a linear bar (value 0-100) fills with the accent colour; without value (or with indeterminate) it runs a loop, for when the total is unknown. Spinner is a rotating accent ring for inline “loading”. The bar has role=progressbar with aria-value*, the spinner has role=status.")}
      when={tr("Determinate progress (a file upload, step N of M) - a bar with value. An indeterminate wait - an indeterminate bar or Spinner. For a content skeleton use Skeleton.")}
      code={`import { Progress, Spinner } from '@rukin/ui';

<Progress value={45} />
<Progress indeterminate />
<Spinner size={24} />`}
    >
      <Stage label={tr("Determinate")} align="stretch">
        <div style={{ width: "100%", maxWidth: 420 }}>
          <Progress value={val} />
          <div style={{ display: "flex", gap: SP[2], marginTop: SP[3], alignItems: "center" }}>
            <Button variant="secondary" onClick={() => setVal((v) => Math.max(0, v - 15))}>
              −15
            </Button>
            <Button variant="secondary" onClick={() => setVal((v) => Math.min(100, v + 15))}>
              +15
            </Button>
            <span style={{ fontSize: FS.base, color: C.body }}>{val}%</span>
          </div>
        </div>
      </Stage>
      <Stage label={tr("Indeterminate")} align="stretch">
        <div style={{ width: "100%", maxWidth: 420 }}>
          <Progress indeterminate />
        </div>
      </Stage>
      <Stage label={tr("Spinner (sizes)")} align="center">
        <Spinner size={18} />
        <Spinner size={28} />
        <Spinner size={40} />
      </Stage>
    </Section>
  );
}

/* --------------------------------------------------------- Foundation: Icons */

// One tile per DRAWING. `close` and `pencil` are aliases of `x` and `edit`
// (same glyph, second name): they are listed under the grid, not as tiles.
const ICON_NAMES: IconName[] = [
  "check", "check-circle", "x", "plus", "minus",
  "chevron-up", "chevron-down", "chevron-left", "chevron-right",
  "arrow-left", "arrow-right", "arrow-up", "arrow-down",
  "search", "bell", "info", "alert-triangle", "x-circle",
  "trash", "edit", "menu", "more-horizontal", "more-vertical",
  "calendar", "clock", "user", "settings", "filter", "star", "heart",
  "eye", "eye-off", "download", "upload", "external-link", "copy",
  "home", "folder", "image",
  "sun", "moon", "grid", "sparkles", "target",
  "mail", "lock", "unlock", "globe", "refresh", "log-out", "log-in",
  "link", "zap", "list", "tag", "bookmark", "share",
  "play", "pause", "help-circle", "message-circle", "thumbs-up",
  "send", "save", "chevrons-left", "chevrons-right", "paperclip", "camera", "book",
];

function IconsSection() {
  const { C } = useTheme();
  return (
    <Section
      title="Icons"
      what={tr("A single family of outline icons: one 24x24 grid, a currentColor stroke, rounded caps, a weight of ~1.8 - the same language as the tiles in the hub and gym. One Icon component, with the glyph chosen by the name prop; size (px), color and strokeWidth are the only controls. The default colour is currentColor, so an icon inherits the text colour of its container (buttons, links, tone blocks).")}
      when={tr("Anywhere a glyph is needed: in a button (leftIcon/rightIcon), next to a field, in the Alert tone icon, the Select/Accordion chevron, the Carousel arrows, the close button. Don't draw SVG by hand - use Icon; if a glyph is missing, add it to the map in Icon.tsx rather than inlining it.")}
      code={tr(`import { Icon } from '@rukin/ui';

<Icon name="search" />
<Icon name="bell" size={24} />
<Icon name="trash" color={C.body} strokeWidth={2} />

// inside a button (inherits the text colour):
<Button variant="primary" leftIcon={<Icon name="plus" size={16} />}>Add</Button>`)}
    >
      <Stage label={trf("All icons ({0})", [ICON_NAMES.length])} align="stretch">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(112px, 1fr))",
            gap: SP[3],
            width: "100%",
          }}
        >
          {ICON_NAMES.map((n) => (
            <div
              key={n}
              title={n}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: SP[2],
                minWidth: 0,
                padding: `${SP[3]}px ${SP[2]}px`,
                border: `1px solid ${C.faintLine}`,
                borderRadius: R.md,
                background: C.card,
                color: C.ink,
              }}
            >
              <Icon name={n} size={24} />
              {/* One line, always: a name that wrapped made its whole row of
                  tiles taller than the next one. */}
              <span
                style={{
                  maxWidth: "100%",
                  fontSize: FS.xs,
                  color: C.muted,
                  textAlign: "center",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {n}
              </span>
            </div>
          ))}
        </div>
        <div style={{ width: "100%", fontSize: FS.sm, color: C.muted }}>
          {tr("Aliases for the same glyphs: close = x, pencil = edit.")}
        </div>
      </Stage>
      <Stage label={tr("Sizes and colour")} align="center">
        <Icon name="bell" size={16} color={C.muted} />
        <Icon name="bell" size={22} color={C.body} />
        <Icon name="bell" size={30} color={C.accent} />
        <Icon name="heart" size={30} color={C.accent} />
        <Icon name="star" size={30} color={C.accent} />
      </Stage>
    </Section>
  );
}

/* --------------------------------------------------------- Forms: Textarea */

function TextareaSection() {
  const [v, setV] = useState(tr(`Gather documents for the meeting:
- lease agreement
- receipts for 6 months`));
  const [note, setNote] = useState("");
  return (
    <Section
      title="Textarea"
      what={tr("A multi-line field - the multi-line sibling of Input with the same visual language (border/radius/focus ring/error/disabled). On top of Input: rows (height in lines), autoResize (grows with the content, no inner scroll), maxLength + showCount (a live n/max counter under the field).")}
      when={tr("Long text: a task description, a note, a comment. For a single line use Input. Use autoResize when you don't want inner scroll, and showCount when there is a character limit.")}
      code={tr(`import { Textarea } from '@rukin/ui';

const [v, setV] = useState('');

<Textarea label="Description" value={v} onChange={setV} rows={4}
          hint="What exactly needs to be done" />
<Textarea label="Note" autoResize maxLength={280} showCount
          value={note} onChange={setNote} />`)}
    >
      <Stage label={tr("Live input + counter")} align="flex-start">
        <div style={{ flex: "1 1 320px", maxWidth: 420 }}>
          <Textarea
            label={tr("Note (autoResize + counter)")}
            value={note}
            onChange={setNote}
            placeholder={tr("Keep typing - the field grows with the text…")}
            autoResize
            maxLength={280}
            showCount
          />
        </div>
      </Stage>
      <Stage label={tr("States")} align="flex-start">
        <div style={{ flex: "1 1 280px", maxWidth: 340 }}>
          <Textarea label="Default (rows=4)" value={v} onChange={setV} rows={4} hint={tr("Short and to the point")} />
        </div>
        <div style={{ flex: "1 1 280px", maxWidth: 340 }}>
          <Textarea label="Error" value={tr("too short")} error={tr("Add more detail (min. 20 characters)")} rows={4} />
        </div>
        <div style={{ flex: "1 1 280px", maxWidth: 340 }}>
          <Textarea label="Disabled" value={tr("Cannot be changed")} disabled rows={4} />
        </div>
      </Stage>
    </Section>
  );
}

/* ------------------------------------------------------ Forms: SearchInput */

function SearchInputSection() {
  const { C } = useTheme();
  const ALL = [tr("Renew the lease"), tr("Invite guests"), tr("English B2"), tr("Buy a gift"), tr("Clear the inbox")];
  const [q, setQ] = useState("");
  const [submitted, setSubmitted] = useState<string | null>(null);
  const hits = ALL.filter((t) => t.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <Section
      title="SearchInput"
      what={tr("A search field in the Input language: a magnifier on the left (Icon search) and a clear button on the right that appears only when there is text. Typing fires onChange; Enter or a tap on the magnifier fires onSearch with the current value; × clears the field and returns focus to it.")}
      when={tr("Live search or filtering of a list. For plain input use Input; for picking from preset options with filtering use Combobox.")}
      code={tr(`import { SearchInput } from '@rukin/ui';

const [q, setQ] = useState('');

<SearchInput value={q} onChange={setQ}
  onSearch={(v) => runSearch(v)} placeholder="Search tasks…" />`)}
    >
      <Stage label={tr("Live filter")} align="flex-start">
        <div style={{ flex: "1 1 320px", maxWidth: 420 }}>
          <SearchInput
            value={q}
            onChange={setQ}
            onSearch={(v) => setSubmitted(v)}
            placeholder={tr("Search tasks…")}
          />
          <div style={{ marginTop: SP[4] }}>
            <List label={tr("Search results")}>
              {hits.map((h) => (
                <ListRow key={h} title={h} />
              ))}
            </List>
            {hits.length === 0 && <div style={{ fontSize: FS.sm, color: C.muted }}>{tr("Nothing found")}</div>}
            {submitted !== null && (
              <div style={{ fontSize: FS.xs, color: C.muted, marginTop: SP[3] }}>
                {tr("Enter submitted:")} <b style={{ color: C.ink }}>{submitted || tr("(empty)")}</b>
              </div>
            )}
          </div>
        </div>
      </Stage>
      <Stage label="Disabled" align="flex-start">
        <div style={{ width: 300 }}>
          <SearchInput value="" disabled placeholder={tr("Search unavailable")} />
        </div>
      </Stage>
    </Section>
  );
}

/* --------------------------------------------------------- Forms: Combobox */

const COMBO_CITIES = perLang(() => [
  { value: "prague", label: tr("Prague") },
  { value: "vienna", label: tr("Vienna") },
  { value: "milan", label: tr("Milan") },
  { value: "madrid", label: tr("Madrid") },
  { value: "lisbon", label: tr("Lisbon") },
  { value: "stuttgart", label: tr("Stuttgart") },
  { value: "dresden", label: tr("Dresden") },
  { value: "leipzig", label: tr("Leipzig") },
]);

function ComboboxSection() {
  const { C } = useTheme();
  const [city, setCity] = useState("prague");
  return (
    <Section
      title="Combobox"
      what={tr("Autocomplete: a text field with a filterable dropdown list. Typing filters the options by substring (case-insensitive), and selecting one commits the value. Keyboard: arrow keys move the highlight, Enter selects, Escape closes and restores the selected label, a click outside closes. input role=combobox + listbox/option, with aria-activedescendant on the highlighted option.")}
      when={tr("Picking one value from a long list when typing is easier than scrolling: a city, a tag, an assignee. For a short preset list without filtering use Select; for free-form search across data use SearchInput.")}
      code={tr(`import { Combobox } from '@rukin/ui';

const [city, setCity] = useState('prague');

<Combobox value={city} onChange={setCity}
  options={[
    { value: 'prague', label: 'Prague' },
    { value: 'vienna', label: 'Vienna' },
  ]} />`)}
    >
      <Stage label={tr("Type to filter")} align="flex-start">
        <div style={{ width: 260 }}>
          <Combobox value={city} onChange={setCity} options={COMBO_CITIES()} placeholder={tr("City…")} />
          <div style={{ marginTop: SP[3], fontSize: FS.base, color: C.body }}>
            {tr("Selected:")} <b style={{ color: C.ink }}>{COMBO_CITIES().find((c) => c.value === city)?.label ?? "-"}</b>
          </div>
        </div>
      </Stage>
      <Stage label="Disabled" align="flex-start">
        <div style={{ width: 260 }}>
          <Combobox value="prague" disabled options={COMBO_CITIES()} />
        </div>
      </Stage>
    </Section>
  );
}

/* ------------------------------------------------------- Forms: DatePicker */

function DatePickerSection() {
  const { C } = useTheme();
  const [date, setDate] = useState("2026-09-15");
  const [empty, setEmpty] = useState("");
  return (
    <Section
      title="DatePicker"
      what={tr("A date field with a dropdown calendar: it shows the selected date (DD.MM.YYYY) or a placeholder, plus a calendar icon. The calendar is a month grid (weeks start on Monday): the arrows switch the month, today is in the accent colour and the selected day is filled with the accent colour. Clicking a day commits it and closes the calendar; an outside click or Escape closes it too. Keyboard in the grid: arrow keys move between days (across month boundaries), PageUp/Down changes the month, Enter selects. The calendar is built on the plain JS Date, with no third-party libraries.")}
      when={tr("Picking a single date: a task due date, a meeting date, a reminder day. value accepts a Date or an ISO string 'YYYY-MM-DD'; onChange returns an ISO string.")}
      code={`import { DatePicker } from '@rukin/ui';

const [date, setDate] = useState('2026-09-15');

<DatePicker value={date} onChange={setDate} />`}
    >
      <Stage label={tr("With a date selected")} align="flex-start">
        <div style={{ width: 240 }}>
          <DatePicker value={date} onChange={setDate} />
          <div style={{ marginTop: SP[3], fontSize: FS.base, color: C.body }}>
            onChange (ISO): <b style={{ color: C.ink }}>{date}</b>
          </div>
        </div>
      </Stage>
      <Stage label={tr("Empty + disabled")} align="flex-start">
        <div style={{ width: 240 }}>
          <DatePicker value={empty} onChange={setEmpty} placeholder={tr("Select a date")} />
        </div>
        <div style={{ width: 240 }}>
          <DatePicker value="2026-01-01" disabled />
        </div>
      </Stage>
    </Section>
  );
}

/* -------------------------------------------------------- Forms: FormField */

function FormFieldSection() {
  const { C } = useTheme();
  const [title, setTitle] = useState("");
  const [city, setCity] = useState("prague");
  const [due, setDue] = useState("2026-09-15");
  const [note, setNote] = useState("");
  const titleError = title.trim().length === 0 ? tr("Title is required") : undefined;
  return (
    <Section
      title="FormField"
      what={tr("A form field wrapper: one frame of label + required mark (*) + control + hint/description + error message (red). It wires up accessibility - generates an id, attaches <label htmlFor>, clones the child control and passes it the id, aria-describedby (pointing to the hint/error), aria-invalid and aria-required. This makes Input/Select/Textarea/DatePicker look and behave consistently in a form.")}
      when={tr("Any form with several fields - wrap each control in FormField so that labels, hints and errors look the same. A standalone control with its own label (like Input) does not need the wrapper.")}
      code={tr(`import { FormField, Input, Combobox, DatePicker } from '@rukin/ui';

<FormField label="Title" required error={titleErr}>
  <Input value={title} onChange={setTitle} placeholder="What needs doing?" />
</FormField>

<FormField label="City" hint="Where the meeting takes place">
  <Combobox value={city} onChange={setCity} options={cities} />
</FormField>`)}
    >
      <Stage label={tr("Task form")} align="flex-start">
        <div style={{ display: "flex", flexDirection: "column", gap: SP[4], width: "100%", maxWidth: 420 }}>
          <FormField label={tr("Title")} required error={titleError} hint={tr("Short and to the point")}>
            <Input value={title} onChange={setTitle} placeholder={tr("What needs to be done?")} />
          </FormField>
          <FormField label={tr("City")} hint={tr("Where the meeting takes place")}>
            <Combobox value={city} onChange={setCity} options={COMBO_CITIES()} />
          </FormField>
          <FormField label={tr("Due date")} required>
            <DatePicker value={due} onChange={setDue} />
          </FormField>
          <FormField label={tr("Note")}>
            <Textarea value={note} onChange={setNote} placeholder={tr("Details…")} rows={3} maxLength={200} showCount />
          </FormField>
          <div style={{ fontSize: FS.xs, color: C.muted }}>
            {tr("* required fields. The title error clears as soon as you type something.")}
          </div>
        </div>
      </Stage>
    </Section>
  );
}

/* --------------------------------------------------------------- registry */

/* ----------------------------------------------- Navigation: Breadcrumbs */

function BreadcrumbsSection() {
  const { C } = useTheme();
  return (
    <Section
      title="Breadcrumbs"
      what={tr("Breadcrumbs - the path from the root to the current page. An array of { label, href?, onClick? }: every item except the last is a muted link (accent colour + underline on hover/focus), the last is the current page (ink colour, bolder, not clickable, aria-current). The separator is a chevron. A long path collapses into “…” (a click expands it), keeping the first crumb and the tail.")}
      when={tr("A deep hierarchy of pages/sections where you need to show “where am I” and give a quick way back up. For 2-3 tabs of equal weight - Tabs.")}
      code={tr(`import { Breadcrumbs } from '@rukin/ui';

<Breadcrumbs items={[
  { label: 'Home', onClick: goHome },
  { label: 'Tasks', onClick: goTasks },
  { label: 'Renew the lease' },   // last = current
]} />

// long path: collapse the middle
<Breadcrumbs maxItems={4} tailCount={1} items={longTrail} />`)}
    >
      <Stage label={tr("Regular path")}>
        <Breadcrumbs
          items={[
            { label: tr("Home"), onClick: () => {} },
            { label: tr("Tasks"), onClick: () => {} },
            { label: tr("Family"), onClick: () => {} },
            { label: tr("Renew the lease") },
          ]}
        />
      </Stage>
      <Stage label={tr("Collapsed (maxItems=4, click “…” to expand)")}>
        <Breadcrumbs
          maxItems={4}
          tailCount={1}
          items={[
            { label: tr("Home"), onClick: () => {} },
            { label: tr("Projects"), onClick: () => {} },
            { label: "UI-Kit", onClick: () => {} },
            { label: tr("Components"), onClick: () => {} },
            { label: tr("Navigation"), onClick: () => {} },
            { label: "Breadcrumbs" },
          ]}
        />
      </Stage>
      <div style={{ fontSize: FS.sm, color: C.muted }}>
        {tr("Hover over any crumb except the last one - it gets an underline and the accent colour.")}
      </div>
    </Section>
  );
}

/* ------------------------------------------------------- Navigation: Menu */

function MenuSection() {
  const { show } = useToast();
  return (
    <Section
      title="Menu"
      what={tr("A dropdown menu of actions anchored to a trigger. Items are { label, icon?, onClick, danger?, disabled?, divider?, submenu? }. It opens on click and closes on an outside click, Esc or after a selection. Keyboard: arrow keys move the highlight (skipping disabled items), Enter/Space select, the right arrow opens a submenu, the left arrow and Esc close it. A submenu opens on hover with no delay; on the way to it the cursor may cross neighbouring items - a five-point safe zone (the cursor and the four corners of the submenu) keeps it open, and if the cursor stops, the item under it becomes active after 50 ms. Roles menu/menuitem, aria-haspopup/expanded.")}
      when={tr("A list of actions on an object that do not fit into a row of buttons: a card's “…” menu, a context menu. For picking one value from a list (in a form) - Select; for navigating between sections - Tabs.")}
      code={tr(`import { Menu, Button, Icon } from '@rukin/ui';

<Menu
  align="right"
  trigger={<Button variant="icon" tone="muted"><Icon name="more-vertical" /></Button>}
  items={[
    { label: 'Edit', icon: <Icon name="edit" size={16} />, onClick: edit },
    { label: 'Duplicate', icon: <Icon name="copy" size={16} />, onClick: dup },
    { label: 'Delete', icon: <Icon name="trash" size={16} />, onClick: del, danger: true, divider: true },
  ]}
/>`)}
    >
      <Stage label={tr("From an icon button (align=right)")} align="center">
        <Menu
          align="right"
          trigger={
            <Button variant="icon" tone="muted" title={tr("Actions")}>
              <Icon name="more-vertical" size={18} />
            </Button>
          }
          items={[
            { label: tr("Edit"), icon: <Icon name="edit" size={16} />, onClick: () => show(tr("Editing")) },
            { label: tr("Duplicate"), icon: <Icon name="copy" size={16} />, onClick: () => show(tr("Duplicated")) },
            { label: tr("Settings"), icon: <Icon name="settings" size={16} />, onClick: () => show(tr("Settings")), disabled: true },
            {
              label: tr("Delete"),
              icon: <Icon name="trash" size={16} />,
              danger: true,
              divider: true,
              onClick: () => show(tr("Deleted"), { tone: "error" }),
            },
          ]}
        />
      </Stage>
      <Stage label={tr("From a text button (align=left)")} align="center">
        <Menu
          trigger={
            <Button variant="secondary" rightIcon={<Icon name="chevron-down" size={16} />}>
              {tr("Actions")}
            </Button>
          }
          items={[
            { label: tr("Mark as done"), icon: <Icon name="check-circle" size={16} />, onClick: () => show(tr("Done"), { tone: "success" }) },
            { label: tr("Mark as in progress"), icon: <Icon name="clock" size={16} />, onClick: () => show(tr("In progress")) },
            { label: tr("Send to archive"), icon: <Icon name="folder" size={16} />, onClick: () => show(tr("Archived")) },
          ]}
        />
      </Stage>
      <Stage label={tr("With a submenu")} align="center">
        <Menu
          trigger={
            <Button variant="secondary" rightIcon={<Icon name="chevron-down" size={16} />}>
              {tr("Move")}
            </Button>
          }
          items={[
            {
              label: tr("To project"),
              icon: <Icon name="folder" size={16} />,
              submenu: [tr("Household"), tr("Work"), tr("Study"), tr("Documents"), tr("Trips"), tr("Sport")].map((p) => ({
                label: p,
                onClick: () => show(trf("To project “{0}”", [p])),
              })),
            },
            {
              label: tr("Assign"),
              icon: <Icon name="user" size={16} />,
              submenu: [tr("Anya"), tr("Misha"), tr("Agent")].map((p) => ({ label: p, onClick: () => show(trf("Assigned to {0}", [p])) })),
            },
            { label: tr("Duplicate"), icon: <Icon name="copy" size={16} />, onClick: () => show(tr("Duplicated")) },
            { label: tr("Send to archive"), icon: <Icon name="trash" size={16} />, onClick: () => show(tr("Archived")) },
          ]}
        />
      </Stage>
      <div style={{ fontSize: FS.sm }}>
        {tr("Open “To project” and move the cursor diagonally towards the lower items: “Assign” will not steal the submenu on the way. Stop on it - and after 50 ms its own submenu opens.")}
      </div>
    </Section>
  );
}

/* ---------------------------------------------------- Navigation: Stepper */

function StepperSection() {
  const [step, setStep] = useState(1);
  const steps = [
    { label: tr("Details"), description: tr("Who and what") },
    { label: tr("Review"), description: tr("Documents") },
    { label: tr("Payment"), description: tr("Fee") },
    { label: tr("Done") },
  ];
  return (
    <Section
      title="Stepper"
      what={tr("The steps of a process. An array of { label, description? } + the index of the current step. Completed steps show a tick in a filled accent circle; the current step shows its number in an accent ring; upcoming steps show a muted number. The connector line between markers is accent-coloured up to the current step and track-coloured after it - the same as the ring of an upcoming step. Horizontal by default; orientation=vertical makes it vertical. aria-current is set on the active step.")}
      when={tr("A multi-step wizard/form/onboarding where it matters to show progress and how much is left. For a non-linear set of tabs - Tabs.")}
      code={tr(`import { Stepper } from '@rukin/ui';

<Stepper current={1} steps={[
  { label: 'Details', description: 'Who and what' },
  { label: 'Review' },
  { label: 'Done' },
]} />

<Stepper orientation="vertical" current={step} steps={steps} />`)}
    >
      <Stage label={tr("Horizontal")} align="stretch">
        <div style={{ width: "100%" }}>
          <Stepper current={step} steps={steps} />
          <div style={{ display: "flex", gap: SP[2], marginTop: SP[5] }}>
            <Button variant="secondary" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
              {tr("Back")}
            </Button>
            <Button variant="primary" onClick={() => setStep((s) => Math.min(steps.length - 1, s + 1))} disabled={step === steps.length - 1}>
              {tr("Continue")}
            </Button>
          </div>
        </div>
      </Stage>
      <Stage label={tr("Vertical")}>
        <Stepper orientation="vertical" current={step} steps={steps} />
      </Stage>
    </Section>
  );
}

/* ------------------------------------------------------- Overlays: Popover */

function PopoverSection() {
  return (
    <Section
      title="Popover"
      what={tr("A floating panel next to its trigger, richer than a tooltip - it holds any content (text, buttons, a mini form). trigger=click (the default) toggles on click and closes on an outside click/Esc; trigger=hover shows it while the cursor is over the trigger/panel. placement picks the side (top/bottom/left/right), with an optional pointer arrow. role=dialog.")}
      when={tr("When you need interactive content next to an element without leaving the page: details, quick actions, a popover hint with a button. For a short non-interactive caption - Tooltip; for an interrupting dialog - Modal.")}
      code={tr(`import { Popover, Button } from '@rukin/ui';

<Popover
  placement="bottom"
  content={<div>
    <b>Filter</b>
    <p>Any content and buttons.</p>
    <Button variant="primary" fullWidth>Apply</Button>
  </div>}
>
  <Button variant="secondary">Open</Button>
</Popover>`)}
    >
      <Stage label={tr("On click (bottom)")} align="center">
        <Popover
          placement="bottom"
          content={
            <PopoverBody />
          }
        >
          <Button variant="secondary" rightIcon={<Icon name="chevron-down" size={16} />}>
            {tr("Filter")}
          </Button>
        </Popover>
      </Stage>
      <Stage label={tr("On hover (right, hover)")} align="center">
        <Popover
          trigger="hover"
          placement="right"
          width={220}
          content={<div style={{ fontSize: FS.sm, lineHeight: 1.5 }}>{tr("I appear on hover and stay while the cursor is over me or over the panel. I do not close while it crosses the gap, but move it away and I close at once, with no delay.")}</div>}
        >
          <Button variant="icon" tone="muted" title={tr("Info")}>
            <Icon name="info" size={18} />
          </Button>
        </Popover>
      </Stage>
    </Section>
  );
}

function PopoverBody() {
  const { C } = useTheme();
  const [prio, setPrio] = useState<Record<string, boolean>>({ [tr("High")]: true });
  return (
    <div>
      <div style={{ fontSize: FS.base, fontWeight: FW.bold, color: C.ink, marginBottom: SP[3] }}>{tr("Priority")}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: SP[3], marginBottom: SP[4] }}>
        {[tr("High"), tr("Medium"), tr("Low")].map((l) => (
          <Checkbox
            key={l}
            label={l}
            checked={!!prio[l]}
            onChange={(v) => setPrio((p) => ({ ...p, [l]: v }))}
          />
        ))}
      </div>
      <Button variant="primary" fullWidth>
        {tr("Apply")}
      </Button>
    </div>
  );
}

/* -------------------------------------------------------- Overlays: Drawer */

function DrawerSection() {
  const [side, setSide] = useState<"left" | "right" | "top" | "bottom">("right");
  const [open, setOpen] = useState(false);
  return (
    <Section
      title="Drawer"
      what={tr("A panel that slides in from the side (a side sheet) over a backdrop. It works like Modal/DetailSheet - fixed, a dimmed backdrop, closes on Esc, an outside click and ×; it locks page scroll, traps focus (Tab cycles) and returns focus to the trigger - but the card is pinned to a side (left/right/top/bottom) and slides in from there. Title + scrolling content + an optional sticky footer.")}
      when={tr("A secondary surface next to the main flow: filters, details, side navigation, a form. For an entity's details at the bottom of a phone screen - DetailSheet; for a decision in the centre - Modal.")}
      code={tr(`import { Drawer, Button } from '@rukin/ui';

<Drawer open={open} onClose={close} side="right" title="Filters"
  footer={<Button variant="primary" fullWidth onClick={close}>Apply</Button>}>
  Any content - a form, a list, details.
</Drawer>`)}
    >
      <Stage label={tr("Slide-in side")} align="center">
        <ButtonGroup
          items={[
            { value: "left", label: tr("On the left") },
            { value: "right", label: tr("On the right") },
            { value: "top", label: tr("Above") },
            { value: "bottom", label: tr("Below") },
          ]}
          value={side}
          onChange={(v) => setSide(v as typeof side)}
        />
        <Button variant="secondary" scale="sm" onClick={() => setOpen(true)}>
          {tr("Open Drawer")}
        </Button>
      </Stage>
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        side={side}
        title={tr("Filters")}
        footer={
          <>
            <Button variant="secondary" fullWidth onClick={() => setOpen(false)}>
              {tr("Reset")}
            </Button>
            <Button variant="primary" fullWidth onClick={() => setOpen(false)}>
              {tr("Apply")}
            </Button>
          </>
        }
      >
        <p style={{ marginTop: 0 }}>
          {tr("Slides in from the")} <b>{side}</b>{tr(". Esc, a click on the backdrop or × closes it. Focus is trapped inside - press Tab to move through the buttons.")}
        </p>
        <p>{tr("The content scrolls independently, and the footer sticks to the bottom.")}</p>
      </Drawer>
    </Section>
  );
}

/* ----------------------------------------------------- Foundation: Divider */

function DividerSection() {
  const { C } = useTheme();
  return (
    <Section
      title="Divider"
      what={tr("A divider - a hairline between blocks. orientation is horizontal (the default, full width) or vertical (for content in a row - give the container a height). A horizontal divider can carry a centred label (“or”): the line splits into two segments with muted text between them. The colour is the theme's hairline, role=separator.")}
      when={tr("To visually separate groups of content, menu items or form sections. For an accented announcement bar - Banner.")}
      code={tr(`import { Divider } from '@rukin/ui';

<Divider />
<Divider label="or" />
<div style={{ display: 'flex', height: 24 }}>
  A <Divider orientation="vertical" /> B
</div>`)}
    >
      <Stage label={tr("Horizontal")} align="stretch">
        <div style={{ width: "100%" }}>
          <div style={{ fontSize: FS.base, color: C.body }}>{tr("Block above")}</div>
          <div style={{ margin: `${SP[3]}px 0` }}>
            <Divider />
          </div>
          <div style={{ fontSize: FS.base, color: C.body }}>{tr("Block below")}</div>
        </div>
      </Stage>
      <Stage label={tr("With a label")} align="stretch">
        <div style={{ width: "100%" }}>
          <Button variant="primary" fullWidth>
            {tr("Continue with Google")}
          </Button>
          <div style={{ margin: `${SP[4]}px 0` }}>
            <Divider label={tr("or")} />
          </div>
          <Button variant="secondary" fullWidth>
            {tr("Sign in with email")}
          </Button>
        </div>
      </Stage>
      <Stage label={tr("Vertical")} align="center">
        <div style={{ display: "flex", alignItems: "center", gap: SP[3], height: 24, color: C.body, fontSize: FS.base }}>
          <span>{tr("Profile")}</span>
          <Divider orientation="vertical" />
          <span>{tr("Settings")}</span>
          <Divider orientation="vertical" />
          <span>{tr("Sign out")}</span>
        </div>
      </Stage>
    </Section>
  );
}

/* ------------------------------------------------- Foundation: ButtonGroup */

function ButtonGroupSection() {
  const [view, setView] = useState("list");
  return (
    <Section
      title="ButtonGroup"
      what={tr("A group of buttons merged into one segmented control: doubled borders collapse and only the outer corners are rounded. Two modes - a wrapper (you pass Button children and the group aligns the edges itself) and a single-choice segmented control (items + value + onChange, the active segment is accent-coloured, role=radiogroup).")}
      when={tr("A mutually exclusive choice between 2-4 short options on one line (list/grid view, period, filter). For multiple selection - Chip; for a long list - Select; for navigating between sections - Tabs.")}
      code={tr(`import { ButtonGroup, Button } from '@rukin/ui';

// segmented (one active)
<ButtonGroup
  value={view} onChange={setView}
  items={[
    { value: 'list', label: 'List' },
    { value: 'grid', label: 'Grid' },
  ]}
/>

// wrapper around Button
<ButtonGroup>
  <Button variant="secondary">Copy</Button>
  <Button variant="secondary">Paste</Button>
</ButtonGroup>`)}
    >
      <Stage label={tr("Segmented (one active)")} align="center">
        <ButtonGroup
          value={view}
          onChange={setView}
          items={[
            { value: "list", label: tr("List") },
            { value: "grid", label: tr("Grid") },
            { value: "board", label: tr("Board") },
          ]}
        />
      </Stage>
      <Stage label={tr("Wrapper around Button")} align="center">
        <ButtonGroup>
          <Button variant="secondary" leftIcon={<Icon name="chevron-left" size={16} />}>
            {tr("Back")}
          </Button>
          <Button variant="secondary" rightIcon={<Icon name="chevron-right" size={16} />}>
            {tr("Forward")}
          </Button>
        </ButtonGroup>
      </Stage>
    </Section>
  );
}

/* -------------------------------------------------------- Foundation: Link */

function LinkSection() {
  const { show } = useToast();
  return (
    <Section
      title="Link"
      what={tr("A text link in the accent colour. It is underlined on hover/focus (via state, without pseudo-classes). external adds an external-link glyph and open-in-new behaviour (target=_blank rel=noopener). It can be a real anchor (href) or an action (onClick, rendered as a button styled as a link). disabled mutes it and removes interactivity.")}
      when={tr("An inline link within text, or a secondary action for which a button would be too much. For the main action - Button.")}
      code={tr(`import { Link } from '@rukin/ui';

<Link href="/tasks">Go to tasks</Link>
<Link href="https://example.com" external>External site</Link>
<Link onClick={doThing}>Link-style action</Link>
<Link disabled>Unavailable</Link>`)}
    >
      <Stage label={tr("Variants")} align="center">
        <Link href="#" onClick={() => {}}>
          {tr("Regular link")}
        </Link>
        <Link href="https://gravity-ui.com" external>
          {tr("External link")}
        </Link>
        <Link onClick={() => show(tr("Action link clicked"))}>{tr("Action link")}</Link>
        <Link disabled>{tr("Unavailable")}</Link>
      </Stage>
      <Stage label={tr("Inline in text")} align="stretch">
        <p style={{ margin: 0, fontSize: FS.base, lineHeight: 1.6 }}>
          {tr("The kit is modelled on")} <Link href="https://gravity-ui.com" external>Gravity UI</Link>{tr(", recoloured to match our tokens. See the details on the")} <Link href="#" onClick={() => {}}>{tr("tokens page")}</Link>.
        </p>
      </Stage>
    </Section>
  );
}

/* ------------------------------------------------------ Foundation: Banner */

/** A compact tonal action in the banner's tone (a soft tint, not a big primary). */
function BannerSection() {
  const [show, setShow] = useState(true);
  const theme = useTheme();
  const warnTone = toneColors(theme, "warning").base;
  return (
    <Section
      title="Banner"
      what={tr("A wide announcement bar that spans the full width of its container. Unlike Alert (an inline block sized to its content), Banner stretches across the full width - a system notice at the top of a page/section. Four tones (info/success/warning/error) from tokens: a soft fill, a tone icon, text, an optional inline action and an optional × to close. square=true gives square corners for a bar that sits flush with the page edge.")}
      when={tr("A system-wide, full-width message: maintenance, subscription status, an important warning at the top of the screen. For a targeted note within the content flow - Alert; for a temporary “done” - Toast.")}
      code={tr(`import { Banner, Link } from '@rukin/ui';

<Banner tone="warning"
  action={<Link href="#" onClick={renew}>Renew</Link>}
  onClose={dismiss}>
  Your subscription expires in 3 days.
</Banner>

<Banner tone="info" square>Scheduled maintenance at 02:00.</Banner>`)}
    >
      <Stage label={tr("Tones")} align="stretch" padded={false}>
        <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: SP[3], padding: SP[4], boxSizing: "border-box" }}>
          <Banner tone="info">{tr("Scheduled maintenance today at 02:00 - there may be interruptions.")}</Banner>
          <Banner tone="success">{tr("All changes are saved and synced.")}</Banner>
          <Banner
            tone="warning"
            action={<Button variant="tonal" scale="sm" toneColor={warnTone} onClick={() => {}}>{tr("Renew")}</Button>}
          >
            {tr("Your subscription expires in 3 days.")}
          </Banner>
          <Banner tone="error">{tr("Could not reach the server - working offline.")}</Banner>
        </div>
      </Stage>
      <Stage label={tr("With a close control")} align="stretch" padded={false}>
        <div style={{ width: "100%", padding: SP[4], boxSizing: "border-box" }}>
          {show ? (
            <Banner tone="info" onClose={() => setShow(false)}>
              {tr("You can close this announcement with the cross on the right.")}
            </Banner>
          ) : (
            <Button variant="secondary" onClick={() => setShow(true)}>
              {tr("Show the banner again")}
            </Button>
          )}
        </div>
      </Stage>
    </Section>
  );
}

/* ----------------------------------------------- Foundation: Grid / Stack */

function GridSection() {
  const { C } = useTheme();
  const cell = (n: number) => (
    <div
      key={n}
      style={{
        background: C.accentSoft,
        color: C.accentOnSoft,
        borderRadius: R.sm,
        padding: SP[4],
        textAlign: "center",
        fontSize: FS.sm,
        fontWeight: FW.semibold,
      }}
    >
      {n}
    </div>
  );
  return (
    <Section
      title="Grid / Stack"
      what={tr("Lightweight layout primitives. Grid is a CSS grid: cols (a fixed number of columns) OR minColWidth (self-reflowing via auto-fit, each column at least N px wide), with gap from the SP scale. Stack is a flex row/column with a token gap (direction, gap, align, justify, wrap) - so you do not have to hand-write inline flex+gap. The wrappers own layout only, not colour.")}
      when={tr("To quickly lay out cards/fields in a grid or line up elements with even spacing. For complex asymmetric layouts - plain CSS.")}
      code={tr(`import { Grid, Stack } from '@rukin/ui';

<Grid cols={3} gap="4">{cards}</Grid>
<Grid minColWidth={160} gap="3">{cards}</Grid>  // self-reflowing

<Stack gap="2">{rows}</Stack>                    // column
<Stack direction="horizontal" gap="3" wrap>{tags}</Stack>`)}
    >
      <Stage label="Grid cols=3" align="stretch">
        <div style={{ width: "100%" }}>
          <Grid cols={3} gap="3">
            {[1, 2, 3, 4, 5, 6].map(cell)}
          </Grid>
        </div>
      </Stage>
      <Stage label={tr("Grid minColWidth=140 (self-reflowing by width)")} align="stretch">
        <div style={{ width: "100%" }}>
          <Grid minColWidth={140} gap="3">
            {[1, 2, 3, 4, 5].map(cell)}
          </Grid>
        </div>
      </Stage>
      <Stage label={tr("Stack (horizontal, wrap)")} align="stretch">
        <Stack direction="horizontal" gap="2" wrap>
          <Tag name={tr("design")} />
          <Tag name={tr("code")} />
          <Tag name={tr("family")} />
          <Tag name={tr("languages")} />
          <Tag name={tr("sport")} />
        </Stack>
      </Stage>
    </Section>
  );
}


/* ── Screens ──────────────────────────────────────────────────────────────── */

function HealthScreenSection() {
  return (
    <Section
      title={tr("Health summary")}
      what={tr("A morning sleep summary from an Apple Health frame (keynote, September 2026), rebuilt on our kit. The background and card colours were picked from the frame with an eyedropper: ECEBF1 under the content, F5F3FD in the card. The shadow on top of them is ours, from the theme token: tone and radius were enough for the card to read, but gave no depth. The font, sizes, spacing, radii and accent colour are ours. The dark theme runs on the kit's tokens: the arrangement there is the same anyway, with the card lighter than the background.")}
      when={tr("Look at this when you are deciding how to separate layers on a dense screen, or when you need an example of laying out a card with a chart. The surface colours here are NOT tokens - do not copy them into apps; this is a try-on of someone else's layout. Live sleep data is in apps/vitals; the numbers here are made up.")}
      code={tr(`import { Card, useTheme, FS, FW, R, SP } from '@rukin/ui';

// The surfaces are sampled from the original frame and live in one function,
// useSurface() in screens.tsx - a deliberate exception to the tokens,
// not permission to write hex values in place.
<div style={{ background: S.page }}>
  <Card style={{ background: S.card, boxShadow: C.shadow }}>...</Card>
</div>`)}
    >
      <Stage label={tr("Whole screen")} align="flex-start">
        <HealthInsightsScreen />
      </Stage>
    </Section>
  );
}

export type SectionEntry = { id: string; label: string; render: () => ReactNode };
export type SectionGroup = { group: string; items: SectionEntry[] };

export const SECTIONS = perLang((): SectionGroup[] => [
  {
    group: "Foundation",
    items: [
      { id: "tokens", label: "Tokens", render: () => <TokensSection /> },
      { id: "icons", label: "Icons", render: () => <IconsSection /> },
      { id: "divider", label: "Divider", render: () => <DividerSection /> },
      { id: "buttongroup", label: "ButtonGroup", render: () => <ButtonGroupSection /> },
      { id: "link", label: "Link", render: () => <LinkSection /> },
      { id: "banner", label: "Banner", render: () => <BannerSection /> },
      { id: "grid", label: "Grid / Stack", render: () => <GridSection /> },
    ],
  },
  {
    group: "Navigation",
    items: [
      { id: "appheader", label: "AppHeader", render: () => <AppHeaderSection /> },
      { id: "breadcrumbs", label: "Breadcrumbs", render: () => <BreadcrumbsSection /> },
      { id: "menu", label: "Menu", render: () => <MenuSection /> },
      { id: "stepper", label: "Stepper", render: () => <StepperSection /> },
    ],
  },
  {
    group: "Forms",
    items: [
      { id: "button", label: "Button", render: () => <ButtonsSection /> },
      { id: "input", label: "Input", render: () => <InputsSection /> },
      { id: "textarea", label: "Textarea", render: () => <TextareaSection /> },
      { id: "search", label: "SearchInput", render: () => <SearchInputSection /> },
      { id: "checkbox", label: "Checkbox", render: () => <CheckboxesSection /> },
      { id: "radio", label: "Radio", render: () => <RadioSection /> },
      { id: "switch", label: "Switch", render: () => <SwitchSection /> },
      { id: "select", label: "Select", render: () => <SelectSection /> },
      { id: "combobox", label: "Combobox", render: () => <ComboboxSection /> },
      { id: "datepicker", label: "DatePicker", render: () => <DatePickerSection /> },
      { id: "tabs", label: "Tabs", render: () => <TabsSection /> },
      { id: "formfield", label: "FormField", render: () => <FormFieldSection /> },
    ],
  },
  {
    group: "Data",
    items: [
      { id: "card-sheet", label: "Card + Sheet", render: () => <CardSheetSection /> },
      { id: "card", label: "Card", render: () => <CardSection /> },
      { id: "chip", label: "Chip", render: () => <ChipSection /> },
      { id: "pill", label: "Pill", render: () => <PillSection /> },
      { id: "tag", label: "Tag", render: () => <TagSection /> },
      { id: "tile", label: "Tile", render: () => <TileSection /> },
      { id: "priotag", label: "PrioTag", render: () => <PrioTagSection /> },
      { id: "author", label: "Author", render: () => <AuthorSection /> },
      { id: "table", label: "Table", render: () => <TableSection /> },
      { id: "pagination", label: "Pagination", render: () => <PaginationSection /> },
      { id: "carousel", label: "Carousel", render: () => <CarouselSection /> },
      { id: "accordion", label: "Accordion", render: () => <AccordionSection /> },
      { id: "slider", label: "Slider", render: () => <SliderSection /> },
      { id: "badge", label: "Badge", render: () => <BadgeSection /> },
      { id: "skeleton", label: "Skeleton", render: () => <SkeletonSection /> },
      { id: "progress", label: "Progress", render: () => <ProgressSection /> },
    ],
  },
  {
    group: "Feedback",
    items: [
      { id: "toast", label: "Toast", render: () => <ToastSection /> },
      { id: "alert", label: "Alert / Infobox", render: () => <AlertSection /> },
      { id: "tooltip", label: "Tooltip", render: () => <TooltipSection /> },
      { id: "popover", label: "Popover", render: () => <PopoverSection /> },
      { id: "notification", label: "Notification", render: () => <NotificationSection /> },
      { id: "empty", label: "EmptyState", render: () => <EmptyStateSection /> },
      { id: "modal", label: "Modal / Confirm", render: () => <ModalSection /> },
      { id: "drawer", label: "Drawer", render: () => <DrawerSection /> },
    ],
  },
  {
    group: tr("Screens"),
    items: [
      { id: "screen-health", label: tr("Health summary"), render: () => <HealthScreenSection /> },
    ],
  },
]);
