/**
 * Section registry for the showcase. Every section renders the REAL components
 * from @rukin/ui - change a component in packages/ui and it changes here.
 * That live coupling is the whole point: it proves the kit is the single source.
 */
import { useState } from "react";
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
import type { AuthorKind, IconName, FeedbackTone } from "@rukin/ui";
import { Section, Stage } from "./ui-bits";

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
    ["card", C.card],
    ["canvas", C.canvas],
    ["hairline", C.hairline],
    ["faintLine", C.faintLine],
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
          border: `1px solid ${C.hairline}`,
        }}
      />
      <div style={{ display: "flex", flexDirection: "column", gap: 4, width: 92 }}>
        <span style={{ fontSize: FS.xs, fontWeight: FW.semibold, color: C.body }}>{name}</span>
        <span style={{ fontSize: FS.xs, color: C.muted, fontFamily: "ui-monospace, monospace" }}>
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
      what="One DTCG source (packages/tokens) is built into CSS variables and a TS object. Every component takes colour, size, radius and timing from here and nowhere else - nothing is hardcoded. The light/dark theme is a swap of this same set."
      when="Always, as the foundation. A new component reads values through useTheme() and the FS/FW/R/SP imports instead of writing hex or px by hand."
      code={`import { useTheme, FS, FW, R, SP } from '@rukin/ui';

function Example() {
  const { C, PRIO } = useTheme();       // colours of the current theme
  return <div style={{ color: C.ink, fontSize: FS.base, borderRadius: R.md }} />;
}`}
    >
      <Stage label="Semantic colours">
        {semantic.map(([n, h]) => (
          <Swatch key={n} name={n} hex={h} />
        ))}
      </Stage>
      <Stage label="Colour as meaning (priority / status)">
        {meaning.map(([n, h]) => (
          <Swatch key={n} name={n} hex={h} />
        ))}
      </Stage>
      <Stage label="Type scale (FS)" align="baseline">
        {fontSizes.map(([k, v]) => (
          <div key={k} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span style={{ fontSize: v, fontWeight: FW.bold, color: C.ink }}>Aa</span>
            <span style={{ fontSize: FS.xs, color: C.muted }}>
              {k} · {v}px
            </span>
          </div>
        ))}
      </Stage>
      <Stage label="Spacing scale (SP)" align="flex-end">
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

/* ----------------------------------------------------------------- Buttons */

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
      what="One Button covers every button shape in the kit: primary (accent CTA), secondary (neutral with a hairline), tonal (soft tint fill plus accent text, lighter than primary), icon (round, tones surface/accent/accentSoft/muted) and fab (floating +). Text buttons have a size scale sm/md/lg (md by default). Hover and press it - hover dims the fill, press also compresses it slightly (both driven by pointer events, so they work on touch too)."
      when="primary is the main action on a screen; secondary is the lesser one next to it; tonal is a soft accent (an action inside a banner, tintable to the context through toneColor); icon is for actions in a header or a row; fab is a floating add. scale sets the size of a text button; leftIcon/rightIcon put a glyph next to the label."
      code={`import { Button } from '@rukin/ui';

<Button variant="primary" onClick={save}>Save</Button>
<Button variant="secondary">Cancel</Button>
<Button variant="tonal">Soft</Button>
<Button variant="tonal" scale="sm" toneColor="#E5484D">Renew</Button>
<Button variant="primary" scale="sm">Small</Button>
<Button variant="primary" scale="lg">Large</Button>
<Button variant="primary" leftIcon={<PlusIcon />}>Add</Button>
<Button variant="icon" tone="accent" title="Send">↑</Button>
<Button variant="fab">+</Button>`}
    >
      <Stage label="Variants (hover / press)" align="center">
        <Button variant="primary">Save</Button>
        <Button variant="secondary">Cancel</Button>
        <Button variant="tonal">Soft</Button>
        <Button variant="fab">+</Button>
      </Stage>
      <Stage label="Text button sizes (scale)" align="center">
        <Button variant="primary" scale="sm">sm</Button>
        <Button variant="primary" scale="md">md</Button>
        <Button variant="primary" scale="lg">lg</Button>
      </Stage>
      <Stage label="Tonal - accent and a custom tone" align="center">
        <Button variant="tonal">Accent</Button>
        <Button variant="tonal" scale="sm" toneColor={PRIO.high.dot}>
          Renew
        </Button>
        <Button variant="tonal" scale="sm" toneColor={STATUS.done.dot}>
          Done
        </Button>
      </Stage>
      <Stage label="Icon + text (leftIcon / rightIcon)" align="center">
        <Button variant="primary" leftIcon={<PlusIcon />}>Add</Button>
        <Button variant="secondary" rightIcon={<ArrowIcon />}>Next</Button>
        <Button variant="secondary" leftIcon={<ArrowIcon />} disabled>
          Disabled
        </Button>
      </Stage>
      <Stage label="Icon - tones" align="center">
        <Button variant="icon" tone="surface" title="surface">≡</Button>
        <Button variant="icon" tone="accent" title="accent">↑</Button>
        <Button variant="icon" tone="accentSoft" title="accentSoft">✈</Button>
        <Button variant="icon" tone="muted" title="muted">…</Button>
      </Stage>
      <Stage label="States">
        <Button variant="primary">Active</Button>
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
  const [v, setV] = useState("Buy a birthday present");
  return (
    <Section
      title="Input"
      what="A single-line text field with an optional label and hint. States: default, focus (accent border plus a soft ring), disabled, error (red border from the priority token)."
      when="Any free text input: an item title, a search query, a setting value. For validation errors pass error='the error text'."
      code={`import { Input } from '@rukin/ui';

const [v, setV] = useState('');

<Input label="Title" value={v} onChange={setV}
       hint="Short and to the point" placeholder="What needs doing?" />

<Input label="Due date" error="The date is in the past" value="01.01.2020" />`}
    >
      <Stage label="Live input">
        <div style={{ flex: "1 1 320px", maxWidth: 380 }}>
          <Input label="Task title" value={v} onChange={setV} hint="Short and to the point" />
        </div>
      </Stage>
      <Stage label="States" align="flex-start">
        <div style={{ flex: "1 1 240px", maxWidth: 300 }}>
          <Input label="Default" placeholder="What needs doing?" />
        </div>
        <div style={{ flex: "1 1 240px", maxWidth: 300 }}>
          <Input label="Error" value="01.01.2020" error="The date is in the past" />
        </div>
        <div style={{ flex: "1 1 240px", maxWidth: 300 }}>
          <Input label="Disabled" value="Cannot be edited" disabled />
        </div>
      </Stage>
    </Section>
  );
}

/* -------------------------------------------------------------- Checkboxes */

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
      what="A custom checkbox with an optional label. States: unchecked (hairline box), checked (accent fill plus a tick), indeterminate (accent fill plus a dash - a partially selected set), disabled. Under the hood it is a real input type=checkbox, so it works with the keyboard and a screen reader (indeterminate is set on the native input)."
      when="A boolean choice: tick an item, enable a filter, accept an option. indeterminate is for a parent checkbox when only some children are ticked. For a mutually exclusive choice use Radio; for an on/off setting use Switch."
      code={`import { Checkbox } from '@rukin/ui';

const [done, setDone] = useState(false);

<Checkbox label="Done" checked={done} onChange={setDone} />
<Checkbox label="Select all" checked={allOn}
          indeterminate={someOn && !allOn} onChange={toggleAll} />
<Checkbox label="Unavailable" disabled />`}
    >
      <Stage label="Live selection" align="center">
        <Checkbox label="Buy milk" checked={a} onChange={setA} />
        <Checkbox label="Book the appointment" checked={b} onChange={setB} />
      </Stage>
      <Stage label="Indeterminate - parent of a partially selected set" align="flex-start">
        <div style={{ display: "flex", flexDirection: "column", gap: SP[2] }}>
          <Checkbox
            label="Select all"
            checked={allOn}
            indeterminate={someOn && !allOn}
            onChange={(v) => setKids([v, v, v])}
          />
          <div style={{ display: "flex", flexDirection: "column", gap: SP[2], paddingLeft: SP[5] }}>
            {["Documents", "Shopping", "Calls"].map((lbl, i) => (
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
      <Stage label="States" align="center">
        <Checkbox label="Unchecked" checked={false} />
        <Checkbox label="Checked" checked />
        <Checkbox label="Indeterminate" indeterminate />
        <Checkbox label="Disabled off" disabled />
        <Checkbox label="Disabled on" checked disabled />
      </Stage>
    </Section>
  );
}

/* ------------------------------------------------------ Card + Sheet */

type DemoTask = {
  id: number;
  title: string;
  prio: "high" | "med" | "low";
  tag: string;
  author: string;
  authorKind: AuthorKind;
  status: keyof typeof STATUS;
  body: string;
};

const DEMO_TASKS: DemoTask[] = [
  {
    id: 1,
    title: "Renew the residence permits",
    prio: "high",
    tag: "documents",
    author: "Agent",
    authorKind: "agent",
    status: "progress",
    body: "Appointment at the immigration office on the 30th. Collect fresh documents, print the confirmation, bring the originals. The fee is paid on site.",
  },
  {
    id: 2,
    title: "Find a babysitter",
    prio: "med",
    tag: "family",
    author: "Alex",
    authorKind: "person",
    status: "inbox",
    body: "A couple of hours once a week, evenings, at their place. Post the ad in the local groups and ask around.",
  },
  {
    id: 3,
    title: "Buy a birthday present",
    prio: "low",
    tag: "shopping",
    author: "Robin",
    authorKind: "person",
    status: "done",
    body: "Bought and wrapped already. All that is left is signing the card.",
  },
  {
    id: 4,
    title: "Go through the insurance mail",
    prio: "med",
    tag: "documents",
    author: "Agent",
    authorKind: "agent",
    status: "review",
    body: "A letter came about a tariff change. Check the deadlines and decide whether to stay or switch.",
  },
];

function CardSheetSection() {
  const { C } = useTheme();
  const [openId, setOpenId] = useState<number | null>(null);
  const active = DEMO_TASKS.find((t) => t.id === openId) ?? null;

  return (
    <Section
      title="Card + Sheet"
      what="The canonical list screen: a grid of face-up cards (CardGrid + Card) and a bottom sheet with the details (DetailSheet). The sheet scrolls inside itself, closes on a pull-down (only when scrolled to the top, threshold 90px) and has a sticky footer of buttons. On desktop the pull is replaced by a click on the backdrop or a button."
      when="CardGrid+Card for any list of entities. DetailSheet to open one entity over the list when there are more details than fit on a card."
      code={`import { CardGrid, Card, DetailSheet, Button, PrioTag, Tag, Author } from '@rukin/ui';

const [open, setOpen] = useState<number | null>(null);

<CardGrid>
  {tasks.map((t) => (
    <Card key={t.id} accentBar={prioColor} onClick={() => setOpen(t.id)}
          style={{ marginBottom: 0 }}>
      <b>{t.title}</b>
      <PrioTag p={t.prio} /> <Tag name={t.tag} />
    </Card>
  ))}
</CardGrid>

<DetailSheet open={open !== null} onClose={() => setOpen(null)}
  actions={<Button variant="primary" fullWidth>Done</Button>}>
  {/* task content */}
</DetailSheet>`}
    >
      <Stage label="Tap a card -> sheet (pull down / backdrop / button closes it)" padded={false}>
        <div
          style={{
            position: "relative",
            overflow: "hidden",
            width: "100%",
            height: 560,
            background: C.appBg,
            borderRadius: R.md,
            border: `1px solid ${C.hairline}`,
            padding: SP[4],
            boxSizing: "border-box",
          }}
        >
          <div style={{ fontSize: FS.lg, fontWeight: FW.heavy, color: C.ink, marginBottom: SP[4] }}>
            Tasks
          </div>
          <CardGrid minColWidth={200}>
            {DEMO_TASKS.map((t) => (
              <Card
                key={t.id}
                accentBar={t.prio === "low" ? C.faintLine : C.accent}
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
                <Author name={t.author} kind={t.authorKind} when={STATUS[t.status].label} />
              </Card>
            ))}
          </CardGrid>

          <DetailSheet
            open={active !== null}
            onClose={() => setOpenId(null)}
            actions={
              <>
                <Button variant="secondary" fullWidth onClick={() => setOpenId(null)}>
                  Close
                </Button>
                <Button variant="primary" fullWidth onClick={() => setOpenId(null)}>
                  Done
                </Button>
              </>
            }
          >
            {active && (
              <>
                <div style={{ display: "flex", alignItems: "center", gap: SP[2], marginBottom: SP[3] }}>
                  <PrioTag p={active.prio} />
                  <Tag name={active.tag} />
                  <Pill bg={C.canvas ?? ""} fg={C.muted ?? ""}>
                    <span style={{ width: 6, height: 6, borderRadius: 999, background: STATUS[active.status].dot }} />
                    {STATUS[active.status].label}
                  </Pill>
                </div>
                <h2 style={{ fontSize: FS.xl, fontWeight: FW.heavy, color: C.ink, margin: `0 0 ${SP[2]}px` }}>
                  {active.title}
                </h2>
                <div style={{ marginBottom: SP[4] }}>
                  <Author name={active.author} kind={active.authorKind} when="today" />
                </div>
                <p style={{ fontSize: FS.base, color: C.body, lineHeight: 1.6, margin: 0 }}>
                  {active.body}
                </p>
                {/* extra content, to show the sheet scrolling inside itself */}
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

/* --------------------------------------------------- Other components */

function ChipSection() {
  const [active, setActive] = useState("Mine");
  const chips = ["All", "Mine", "Important", "Done"];
  return (
    <Section
      title="Chip"
      what="A rectangular selectable filter (not a pill). Active: accent border, accentSoft fill and accent text; inactive: a hairline on the card surface."
      when="Sets of filters or switches in a list header or in a filter sheet. For a boolean item use Checkbox."
      code={`import { Chip } from '@rukin/ui';

const [active, setActive] = useState('Mine');

{chips.map((c) => (
  <Chip key={c} label={c} active={c === active} onClick={() => setActive(c)} />
))}`}
    >
      <Stage label="Single selection" align="center">
        {chips.map((c) => (
          <Chip key={c} label={c} active={c === active} onClick={() => setActive(c)} />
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
      what="The base rounded label - the primitive Tag and Chip are built on. It takes arbitrary bg/fg; active inverts it into an fg background with white text."
      when="A low-level building block for your own labels and statuses. For ready-made roles use Tag (category) or PrioTag (priority)."
      code={`import { Pill } from '@rukin/ui';

<Pill bg={C.accentSoft} fg={C.accent}>draft</Pill>
<Pill bg={C.canvas} fg={C.muted} active>selected</Pill>`}
    >
      <Stage label="Examples" align="center">
        <Pill bg={C.accentSoft ?? ""} fg={C.accent ?? ""}>draft</Pill>
        <Pill bg={C.canvas ?? ""} fg={C.muted ?? ""}>note</Pill>
        <Pill bg={C.canvas ?? ""} fg={C.muted ?? ""} active>
          selected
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
      what="A launcher tile for an app hub: icon, name and description, a soon state (dimmed plus a badge) and a favourite star in the top right corner. With href it renders as an <a>, otherwise as a <div> with onClick. All values come from tokens; the amber of the star is deliberately the same in both themes."
      when="An app hub (a grid of entry points), or any grid of link tiles. soon means the section is not ready yet, default is an ordinary tile, starred marks a favourite (shown in EVERY list, not only outside the favourites tab)."
      code={`import { Tile } from '@rukin/ui';

<Tile icon={<AppIcon/>} name="Tasks" desc="shared list" href="/tasks" starred />
<Tile icon={<AppIcon/>} name="Gym" desc="workouts" state="soon" />`}
    >
      <Stage label="States" align="stretch">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
            gap: SP[3],
            width: "100%",
          }}
        >
          <Tile icon={demoIcon("check")} name="Tasks" desc="shared list" href="#" starred />
          <Tile icon={demoIcon("calendar")} name="German" desc="speaking" href="#" />
          <Tile icon={demoIcon("zap")} name="Gym" desc="workouts" state="soon" />
          <Tile icon={demoIcon("star")} name="Digest" desc="ideas" state="default" />
        </div>
      </Stage>
    </Section>
  );
}

function AppHeaderSection() {
  // Local state: in the demo the button is live (the icon toggles), but it does not
  // touch the showcase theme - otherwise this section would drive the whole page.
  const [dark, setDark] = useState(false);
  const toggle = () => setDark((v) => !v);
  return (
    <Section
      title="AppHeader"
      what="The one header for every app: sticky at the top, title with a subtitle on the left, actions on the right, an optional second row (chips, search) and an overline (a date, for example). The invariant: a sticky block has NO outer margins - all spacing is its own padding, or a transparent gap opens under the header and content shows through it. bleed stretches the background over the parent side padding (the value equals that padding) without doubling the content inset."
      when="Any app screen. The theme button is ALWAYS the rightmost one; do not add your own back button when the host already provides one."
      code={`import { AppHeader, ThemeToggle } from '@rukin/ui';

<AppHeader
  title="Energy"
  subtitle="Strength and conditioning"
  actions={<ThemeToggle dark={dark} onToggle={toggle} />}
/>

// inside a container with 16px side padding:
<AppHeader bleed={16} title="Gallery" below={<FilterChips />} />`}
    >
      <Stage label="Title + subtitle + theme" align="stretch">
        <div style={{ width: "100%" }}>
          <AppHeader
            title="Energy"
            subtitle="Strength and conditioning"
            actions={<ThemeToggle dark={dark} onToggle={toggle} />}
          />
        </div>
      </Stage>
      <Stage label="Overline + several actions" align="stretch">
        <div style={{ width: "100%" }}>
          <AppHeader
            overline="Tuesday, 28 July"
            title="Tasks"
            actions={
              <>
                <Button variant="secondary" style={{ height: 38, borderRadius: R.pill, padding: `0 ${SP[3]}px` }}>
                  filter
                </Button>
                <ThemeToggle dark={dark} onToggle={toggle} />
              </>
            }
          />
        </div>
      </Stage>
      <Stage label="Second row (filter chips)" align="stretch">
        <div style={{ width: "100%" }}>
          <AppHeader
            title="Gallery"
            actions={<ThemeToggle dark={dark} onToggle={toggle} />}
            below={
              <div style={{ display: "flex", gap: SP[2], overflowX: "auto" }}>
                <Chip label="All" active onClick={() => {}} />
                <Chip label="Portrait" onClick={() => {}} />
                <Chip label="Video" onClick={() => {}} />
              </div>
            }
          />
        </div>
      </Stage>
    </Section>
  );
}

function TagSection() {
  const [tags, setTags] = useState(["documents", "shopping", "family"]);
  return (
    <Section
      title="Tag"
      what="A monochrome category label (a Pill on the TAG_STYLE theme). Always neutral in colour - a category must not compete for attention with a priority. With onRemove it becomes dismissible: a clickable × appears on the right, highlighted on hover."
      when="The category or project of an item: documents, shopping, family. Use onRemove when the label can be taken off (selected filters, tags on a form). Leave colour-as-meaning to PrioTag and statuses."
      code={`import { Tag } from '@rukin/ui';

<Tag name="documents" />
<Tag name="shopping" onRemove={() => removeTag('shopping')} />`}
    >
      <Stage label="Static categories" align="center">
        <Tag name="documents" />
        <Tag name="shopping" />
        <Tag name="family" />
        <Tag name="health" />
      </Stage>
      <Stage label="Removable (× takes it off)" align="center">
        {tags.length === 0 ? (
          <ResetTags onReset={() => setTags(["documents", "shopping", "family"])} />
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
        border: `1.5px solid ${C.hairline}`,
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
      All removed - bring them back
    </button>
  );
}

function PrioTagSection() {
  return (
    <Section
      title="PrioTag"
      what="A priority label with a coloured dot. Colour carries meaning here (high red, med amber, low grey), taken from the theme's PRIO map."
      when="Showing the priority of an item on a card and in a sheet. The only place where colour means priority."
      code={`import { PrioTag } from '@rukin/ui';

<PrioTag p="high" />
<PrioTag p="med" />
<PrioTag p="low" />`}
    >
      <Stage label="Priorities" align="center">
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
      what="An author byline with an optional timestamp. People are monochrome; the single coloured exception is an agent (violet plus a ◆ marker). This is the kit's agent tag. `name` is the label, `kind` picks the style: person / agent / system."
      when="Who created or changed something and when: in an activity feed, on a card, in the details."
      code={`import { Author } from '@rukin/ui';

<Author name="Alex" when="2 h ago" />
<Author name="Agent" kind="agent" when="just now" />`}
    >
      <Stage label="Authors" align="center">
        <Author name="Alex" when="2 h ago" />
        <Author name="Robin" when="yesterday" />
        <Author name="Agent" kind="agent" when="just now" />
        <Author name="system" kind="system" when="09:30" />
      </Stage>
    </Section>
  );
}

function CardSection() {
  const { C } = useTheme();
  return (
    <Section
      title="Card"
      what="The container surface. By default the canonical card (card background, radius md, a soft shadow in light and a hairline in dark). Two opt-in layers: accentBar (a priority stripe on the left) and glass (a glassmorphism layer from the optional token set)."
      when="A wrapper for any entity card. accentBar when the priority needs a visual accent on the left. glass only for the glass aesthetic - the default surface does without it."
      code={`import { Card } from '@rukin/ui';

<Card>A plain card</Card>
<Card accentBar={C.accent}>With a priority stripe</Card>
<Card glass="card">A glass layer</Card>`}
    >
      <Stage label="Layers" align="stretch">
        <div style={{ flex: "1 1 220px" }}>
          <Card style={{ marginBottom: 0 }}>
            <b style={{ color: C.ink }}>Plain</b>
            <div style={{ color: C.body, fontSize: FS.sm, marginTop: 4 }}>the default surface</div>
          </Card>
        </div>
        <div style={{ flex: "1 1 220px" }}>
          <Card accentBar={C.accent} style={{ marginBottom: 0 }}>
            <b style={{ color: C.ink }}>accentBar</b>
            <div style={{ color: C.body, fontSize: FS.sm, marginTop: 4 }}>priority stripe on the left</div>
          </Card>
        </div>
        <div style={{ flex: "1 1 220px" }}>
          <Card glass="card" style={{ marginBottom: 0, background: C.accentSoft }}>
            <b style={{ color: C.ink }}>glass="card"</b>
            <div style={{ color: C.body, fontSize: FS.sm, marginTop: 4 }}>optional glass layer</div>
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
      what="A mutually exclusive choice: real input type=radio elements behind a custom circle with a dot. RadioGroup ties a set together under one name (native arrow-key navigation plus screen reader support), Radio is a single option. States: unchecked / checked / disabled. Both themes."
      when="Exactly one option out of a set: priority, type, mode. For multiple selection use Checkbox; for an on/off setting use Switch."
      code={`import { RadioGroup } from '@rukin/ui';

const [val, setVal] = useState('med');

<RadioGroup label="Priority" value={val} onChange={setVal}
  options={[
    { value: 'high', label: 'High' },
    { value: 'med',  label: 'Medium' },
    { value: 'low',  label: 'Low' },
  ]} />`}
    >
      <Stage label="Live selection (arrow keys work)" align="flex-start">
        <RadioGroup
          label="Priority"
          value={val}
          onChange={setVal}
          options={[
            { value: "high", label: "High" },
            { value: "med", label: "Medium" },
            { value: "low", label: "Low" },
          ]}
        />
      </Stage>
      <Stage label="In a row + a disabled option" align="center">
        <RadioGroup
          row
          value={val}
          onChange={setVal}
          options={[
            { value: "high", label: "High" },
            { value: "med", label: "Medium" },
            { value: "low", label: "Low", disabled: true },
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
      what="An on/off setting toggle: a pill track with an animated sliding knob. The semantics are a setting that takes effect immediately, not a checked-off item. Under the hood it is an input type=checkbox with role=switch (keyboard plus screen reader). States on / off / disabled, both themes."
      when="Flipping a setting: notifications, dark theme, autosave. To tick an item or pick from a set use Checkbox."
      code={`import { Switch } from '@rukin/ui';

const [on, setOn] = useState(true);

<Switch label="Push notifications" checked={on} onChange={setOn} />`}
    >
      <Stage label="Live settings" align="flex-start">
        <div style={{ display: "flex", flexDirection: "column", gap: SP[3] }}>
          <Switch label="Push notifications" checked={push} onChange={setPush} />
          <Switch label="Morning digest" checked={digest} onChange={setDigest} />
        </div>
      </Stage>
      <Stage label="States" align="center">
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
      what="A dropdown: a trigger button plus a floating list of options. Keyboard support (arrows / Enter / Escape), closes on an outside click, hover highlighting. Options are an array of { value, label }. The multiple prop turns on multi-select: value becomes an array, a click toggles an option (the list stays open), selected options get a tick and appear as tags in the trigger. States: closed / open / disabled. Both themes."
      when="Picking one of many when there are more options than fit as Radio or Chip: an assignee, a category, a status, a city. Multi-select for a set of values: tags, participants, filters."
      code={`import { Select } from '@rukin/ui';

const [tag, setTag] = useState('docs');

<Select value={tag} onChange={setTag}
  options={[
    { value: 'docs',   label: 'Documents' },
    { value: 'buy',    label: 'Shopping' },
    { value: 'family', label: 'Family' },
  ]} />

// multi-select:
const [cats, setCats] = useState(['docs', 'family']);
<Select multiple value={cats} onChange={setCats} options={...} />`}
    >
      <Stage label="Live selection" align="flex-start">
        <div style={{ display: "flex", gap: SP[4], flexWrap: "wrap" }}>
          <div style={{ width: 220 }}>
            <Select
              value={tag}
              onChange={setTag}
              options={[
                { value: "docs", label: "Documents" },
                { value: "buy", label: "Shopping" },
                { value: "family", label: "Family" },
                { value: "health", label: "Health" },
              ]}
            />
          </div>
          <div style={{ width: 220 }}>
            <Select
              value={author}
              onChange={setAuthor}
              placeholder="Who is on it?"
              options={[
                { value: "alex", label: "Alex" },
                { value: "robin", label: "Robin" },
                { value: "agent", label: "Agent" },
              ]}
            />
          </div>
        </div>
      </Stage>
      <Stage label="Multi-select (multiple)" align="flex-start">
        <div style={{ width: 300 }}>
          <Select
            multiple
            value={cats}
            onChange={setCats}
            placeholder="Pick categories…"
            options={[
              { value: "docs", label: "Documents" },
              { value: "buy", label: "Shopping" },
              { value: "family", label: "Family" },
              { value: "health", label: "Health" },
              { value: "work", label: "Work" },
            ]}
          />
        </div>
      </Stage>
      <Stage label="Disabled" align="flex-start">
        <div style={{ width: 220 }}>
          <Select value="docs" disabled options={[{ value: "docs", label: "Documents" }]} />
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
      what="A tab bar with an accent underline under the active tab. Controlled (value + onChange) or uncontrolled (defaultValue). The tabs are real buttons with role=tab and arrow-key navigation. Both themes."
      when="Sections of one screen: Open/Done, New/Snoozed, settings tabs. For a set of filters use Chip."
      code={`import { Tabs } from '@rukin/ui';

const [tab, setTab] = useState('open');

<Tabs value={tab} onChange={setTab}
  items={[
    { value: 'open', label: 'Open' },
    { value: 'done', label: 'Done' },
    { value: 'all',  label: 'All' },
  ]} />`}
    >
      <Stage label="Controlled (arrow keys work)" align="stretch" padded={false}>
        <div style={{ width: "100%", padding: SP[4], boxSizing: "border-box" }}>
          <Tabs
            value={tab}
            onChange={setTab}
            items={[
              { value: "open", label: "Open" },
              { value: "done", label: "Done" },
              { value: "all", label: "All" },
              { value: "arch", label: "Archive", disabled: true },
            ]}
          />
          <div style={{ padding: SP[4], fontSize: FS.base, color: C.body }}>
            Active tab: <b style={{ color: C.ink }}>{tab}</b>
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
      what="A snackbar that says an action happened: it slides up from the bottom, lives a few seconds and leaves on its own. An optional action button ('Undo', for example) cancels the timer. It is shown through a provider: wrap the app in <ToastProvider> once and call useToast().show(...) from anywhere. Tones: default / success / error, all coloured from theme tokens."
      when="Confirming an action that is done but still undoable (deleted, moved, archived) while offering a way back. For a persistent item in a list use Notification; for an important block in the page flow use Alert."
      code={`import { ToastProvider, useToast } from '@rukin/ui';

// once, around the app:
<ToastProvider>{app}</ToastProvider>

// anywhere inside:
const { show } = useToast();
show('Task deleted.', { actionLabel: 'Undo', onAction: undo });
show('Saved.', { tone: 'success' });`}
    >
      <Stage label="Press it - the toast slides up" align="center">
        <Button variant="secondary" onClick={() => show("Action completed.")}>
          Show a toast
        </Button>
        <Button
          variant="secondary"
          onClick={() =>
            show("Task deleted.", {
              actionLabel: "Undo",
              onAction: () => show("Restored.", { tone: "success" }),
            })
          }
        >
          With an Undo button
        </Button>
      </Stage>
      <Stage label="Tones" align="center">
        <Button variant="secondary" onClick={() => show("Done.", { tone: "success" })}>
          success
        </Button>
        <Button variant="secondary" onClick={() => show("Could not save.", { tone: "error" })}>
          error
        </Button>
      </Stage>
    </Section>
  );
}

/* ------------------------------------------------------ Feedback: Alert */

function AlertSection() {
  const [open, setOpen] = useState(true);
  return (
    <Section
      title="Alert / Infobox"
      what="A static notice block in the page flow (not an overlay). Four tones: info (accent), success (green), warning (amber), error (red) - all colours from tokens, a soft fill with a coloured stripe and an icon on the left. An optional × button dismisses it."
      when="Showing status or context in place: a hint on a form, the result of an operation, a deadline warning, a validation error for a block. For a transient popup use Toast; for a decision that must be made use Modal."
      code={`import { Alert } from '@rukin/ui';

<Alert tone="info" title="For your information">The appointment is on the 30th.</Alert>
<Alert tone="success">The documents have been sent.</Alert>
<Alert tone="warning" title="Deadline approaching">Two days left.</Alert>
<Alert tone="error" title="Error" onClose={dismiss}>The date is in the past.</Alert>`}
    >
      <Stage label="Tones" align="stretch">
        <div style={{ display: "flex", flexDirection: "column", gap: SP[3], width: "100%" }}>
          <Alert tone="info" title="For your information">
            The appointment is on the 30th, everyone has to be there.
          </Alert>
          <Alert tone="success" title="Sent">
            The documents are on their way, waiting for confirmation.
          </Alert>
          <Alert tone="warning" title="Deadline approaching">
            Two days left to submit.
          </Alert>
          <Alert tone="error" title="Validation error">
            The date cannot be in the past.
          </Alert>
        </div>
      </Stage>
      <Stage label="With a close button" align="stretch">
        <div style={{ width: "100%" }}>
          {open ? (
            <Alert tone="info" title="Dismissible" onClose={() => setOpen(false)}>
              Press the × on the right to remove this block.
            </Alert>
          ) : (
            <Button variant="secondary" onClick={() => setOpen(true)}>
              Bring the block back
            </Button>
          )}
        </div>
      </Stage>
    </Section>
  );
}

/* ---------------------------------------------------- Feedback: Tooltip */

const InfoDot = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.4" />
    <path d="M8 7 V11 M8 5 V5.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

function TooltipSection() {
  return (
    <Section
      title="Tooltip"
      what="A short hint next to its trigger, on hover or focus. The side is set with the placement prop (top / bottom / left / right), it appears after a delay and hides when the pointer leaves, focus is lost or Escape is pressed. The trigger gets aria-describedby. On touch devices, where there is no hover, it appears on focus - a tap on a focusable element."
      when="Explaining an icon button or truncated text in a short phrase. For richer or more important content use Popover - a tooltip is for short labels only."
      code={`import { Tooltip } from '@rukin/ui';

<Tooltip content="Move to archive" placement="top">
  <Button variant="icon" tone="muted">≡</Button>
</Tooltip>`}
    >
      <Stage label="Hover / focus it (Tab)" align="center">
        <Tooltip content="Top" placement="top">
          <Button variant="secondary">top</Button>
        </Tooltip>
        <Tooltip content="Bottom" placement="bottom">
          <Button variant="secondary">bottom</Button>
        </Tooltip>
        <Tooltip content="Left" placement="left">
          <Button variant="secondary">left</Button>
        </Tooltip>
        <Tooltip content="Right" placement="right">
          <Button variant="secondary">right</Button>
        </Tooltip>
      </Stage>
      <Stage label="On an icon" align="center">
        <Tooltip content="What this means" placement="top">
          <Button variant="icon" tone="muted" title="info">
            <InfoDot />
          </Button>
        </Tooltip>
      </Stage>
    </Section>
  );
}

/* ----------------------------------------------- Feedback: Notification */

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
      what="A notification card for a list (bigger than a toast, and persistent). Slots: icon or avatar, title, text, time, actions and a × to dismiss. read=false (unread by default) shows an accent dot and a soft fill; read uses the ordinary surface. A stack is a column with a gap."
      when="A feed of notifications or events: a new message, an assigned task, a reminder. For a transient 'done' use Toast; for a static context block use Alert."
      code={`import { Notification, Button } from '@rukin/ui';

<Notification title="Task assigned" time="5 min ago" icon={<Bell/>}
  actions={<Button variant="secondary" onClick={open}>Open</Button>}
  onClose={dismiss}>
  Renewing the permits is on you.
</Notification>

<Notification title="Already read" time="yesterday" read>All good.</Notification>`}
    >
      <Stage label="Stack (unread / read)" align="stretch">
        <div style={{ display: "flex", flexDirection: "column", gap: SP[3], width: "100%", maxWidth: 460 }}>
          {items.includes(1) && (
            <Notification
              title="Task assigned"
              time="5 min ago"
              icon={<BellIcon />}
              onClose={() => setItems((xs) => xs.filter((x) => x !== 1))}
              actions={
                <Button variant="secondary" onClick={() => undefined}>
                  Open
                </Button>
              }
            >
              "Renew the residence permits" is on you now.
            </Notification>
          )}
          {items.includes(2) && (
            <Notification
              title="Reminder"
              time="1 h ago"
              icon={<BellIcon />}
              onClose={() => setItems((xs) => xs.filter((x) => x !== 2))}
            >
              German conversation practice tomorrow at 9:30.
            </Notification>
          )}
          <Notification title="Digest sent" time="yesterday" read icon={<BellIcon />}>
            Three ideas for the weekend - have a look when you get a minute.
          </Notification>
          {items.length === 0 && (
            <Button variant="secondary" onClick={() => setItems([1, 2])}>
              Bring the notifications back
            </Button>
          )}
        </div>
      </Stage>
    </Section>
  );
}

/* ------------------------------------------------- Feedback: EmptyState */

function EmptyStateSection() {
  const { show } = useToast();
  return (
    <Section
      title="EmptyState"
      what="A centred placeholder for 'nothing here yet' screens: a slot for an illustration or icon (a stub is provided), a title, a caption and an optional action button. The supporting text is muted."
      when="A list with no data: no tasks, an empty search, a clean inbox. It tells the reader what to do next instead of showing a bare screen."
      code={`import { EmptyState, Button } from '@rukin/ui';

<EmptyState
  title="No tasks yet"
  description="Add the first one and it will show up here."
  action={<Button variant="primary" onClick={add}>Add a task</Button>}
/>`}
    >
      <Stage label="An empty list" align="stretch">
        <div style={{ width: "100%" }}>
          <EmptyState
            title="No tasks yet"
            description="Add the first task and it will show up in this list."
            action={
              <Button variant="primary" onClick={() => show("Added.", { tone: "success" })}>
                Add a task
              </Button>
            }
          />
        </div>
      </Stage>
    </Section>
  );
}

/* ------------------------------------------------------ Feedback: Modal */

function ModalSection() {
  const [open, setOpen] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [danger, setDanger] = useState(false);
  const { show } = useToast();
  return (
    <Section
      title="Modal / Confirm"
      what="A centred modal over a backdrop: title, content, a footer with buttons and a close ×. It closes on Esc, on a backdrop click and on ×. While open it blocks page scrolling and traps focus inside (Tab cycles), and on close it returns focus to the trigger. ConfirmDialog is a thin wrapper: title + message + Cancel/Confirm, and the danger variant paints the confirm button red from the priority token."
      when="A decision or input worth interrupting the flow for: confirming a deletion, a form in an overlay, an important message. For a non-blocking notice use Alert or Toast; for entity details from the bottom use DetailSheet."
      code={`import { Modal, ConfirmDialog, Button } from '@rukin/ui';

<Modal open={open} onClose={close} title="Title"
  footer={<Button variant="primary" fullWidth onClick={close}>OK</Button>}>
  The modal content.
</Modal>

<ConfirmDialog open={ask} onClose={close} onConfirm={remove}
  title="Delete this task?" message="This cannot be undone."
  confirmLabel="Delete" danger />`}
    >
      <Stage label="Open one" align="center">
        <Button variant="secondary" onClick={() => setOpen(true)}>
          Open a modal
        </Button>
        <Button variant="secondary" onClick={() => setConfirm(true)}>
          Confirmation
        </Button>
        <Button variant="secondary" onClick={() => setDanger(true)}>
          Dangerous action
        </Button>
      </Stage>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Task details"
        footer={
          <>
            <Button variant="secondary" fullWidth onClick={() => setOpen(false)}>
              Close
            </Button>
            <Button variant="primary" fullWidth onClick={() => setOpen(false)}>
              Save
            </Button>
          </>
        }
      >
        Any content can go here - a form, text, nested components. Esc, a click on the backdrop or the
        × closes it. Focus is trapped inside: Tab through the buttons and see.
      </Modal>

      <ConfirmDialog
        open={confirm}
        onClose={() => setConfirm(false)}
        onConfirm={() => show("Confirmed.", { tone: "success" })}
        title="Mark as done?"
        message="The task will move to the Done section."
        confirmLabel="Mark it"
      />

      <ConfirmDialog
        open={danger}
        onClose={() => setDanger(false)}
        onConfirm={() => show("Task deleted.", { tone: "error" })}
        title="Delete this task?"
        message="This cannot be undone - there is no way to restore it."
        confirmLabel="Delete"
        danger
      />
    </Section>
  );
}

/* --------------------------------------------------------- Data: Table */

type Row = { name: string; author: string; prio: number; done: number };
const TABLE_ROWS: Row[] = [
  { name: "Build the UI kit", author: "Agent", prio: 1, done: 8 },
  { name: "Renew the permits", author: "Alex", prio: 1, done: 3 },
  { name: "Find a babysitter", author: "Robin", prio: 2, done: 1 },
  { name: "German B1", author: "Alex", prio: 3, done: 12 },
];

function TableSection() {
  const { C } = useTheme();
  return (
    <Section
      title="Table"
      what="A data table: columns are an array of { key, title, align, render }, rows are objects. Header, zebra striping, hairline dividers, row hover, per-column alignment. Sorting on a header click (internal, where the table reorders the rows itself, or external through sort + onSortChange). On a narrow screen the container scrolls horizontally."
      when="A list of records with several fields that has to be compared column by column. For standalone entity cards use Card/CardGrid."
      code={`import { Table } from '@rukin/ui';

<Table
  rows={rows}
  columns={[
    { key: 'name', title: 'Task', sortable: true },
    { key: 'author', title: 'Author' },
    { key: 'done', title: 'Done', align: 'right', sortable: true,
      render: (r) => \`\${r.done}%\` },
  ]}
/>`}
    >
      <Stage label="Sortable (click Task or Done)" align="stretch" padded={false}>
        <div style={{ width: "100%", padding: SP[4], boxSizing: "border-box" }}>
          <Table<Row>
            rows={TABLE_ROWS}
            defaultSort={{ key: "done", dir: "desc" }}
            columns={[
              { key: "name", title: "Task", sortable: true },
              {
                key: "author",
                title: "Author",
                render: (r) => <Author name={r.author} />,
              },
              {
                key: "prio",
                title: "Priority",
                align: "center",
                render: (r) => (
                  <PrioTag p={(["low", "high", "med", "low"][r.prio] ?? "low") as "high" | "med" | "low"} />
                ),
              },
              {
                key: "done",
                title: "Done",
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
      what="Pagination: page numbers plus previous/next buttons, an ellipsis for long ranges, the active page in the accent colour, prev/next dimmed at the ends. Controlled: current (1-based) + total (number of pages) + onChange."
      when="A paginated list or table where infinite scroll is not a good fit. For 'N more' without page numbers use a plain 'Load more' button."
      code={`import { Pagination } from '@rukin/ui';

const [page, setPage] = useState(1);

<Pagination current={page} total={20} onChange={setPage} />`}
    >
      <Stage label="A long range (20 pages)" align="center">
        <div style={{ width: "100%" }}>
          <Pagination current={page} total={20} onChange={setPage} />
          <div style={{ marginTop: SP[3], fontSize: FS.base, color: C.body }}>
            Page <b style={{ color: C.ink }}>{page}</b> of 20
          </div>
        </div>
      </Stage>
      <Stage label="A short one (no ellipsis)" align="center">
        <Pagination current={small} total={5} onChange={setSmall} />
      </Stage>
    </Section>
  );
}

/* ------------------------------------------------------ Data: Carousel */

const CAROUSEL_SLIDES = [
  { bg: "#2F6FE0", label: "Slide 1" },
  { bg: "#7A5FC0", label: "Slide 2" },
  { bg: "#2FA855", label: "Slide 3" },
  { bg: "#FF9F0A", label: "Slide 4" },
];

function CarouselSection() {
  return (
    <Section
      title="Carousel"
      what="An image carousel: a horizontal one-frame-at-a-time slider, swipeable with a finger or a mouse (pointer events with an imperative transform, as in DetailSheet), previous/next arrows, dot indicators below, snapping to slides. When focused, the arrow keys work. Slides come either from items (images as {src, alt}) or from slides (any ReactNode[])."
      when="An image gallery, onboarding steps, a preview inside a detail card. For a long feed use ordinary horizontal scrolling."
      code={`import { Carousel } from '@rukin/ui';

<Carousel items={[
  { src: '/a.jpg', alt: 'A' },
  { src: '/b.jpg', alt: 'B' },
]} />

// or arbitrary slides:
<Carousel slides={[<Slide1/>, <Slide2/>]} height={260} />`}
    >
      <Stage label="Swipe / arrows / dots (focus it, then ← →)" align="stretch" padded={false}>
        <div style={{ width: "100%", maxWidth: 460, padding: SP[4], boxSizing: "border-box" }}>
          <Carousel
            height={240}
            slides={CAROUSEL_SLIDES.map((s) => (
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
      what="Collapsible sections: the header triggers the content open, the chevron rotates and the height animates (grid-rows 0fr->1fr, no measuring). Mode single (one open at a time, the default) or multiple (several at once). Controllable through openIds + onOpenChange."
      when="An FAQ, a long text split into sections, details on demand. To navigate between equal screens use Tabs."
      code={`import { Accordion } from '@rukin/ui';

<Accordion
  mode="single"
  items={[
    { id: 'a', title: 'Question 1', content: 'Answer 1' },
    { id: 'b', title: 'Question 2', content: 'Answer 2' },
  ]}
/>`}
    >
      <Stage label="Single (one open at a time)" align="stretch" padded={false}>
        <div style={{ width: "100%", maxWidth: 520, padding: SP[4], boxSizing: "border-box" }}>
          <Accordion
            defaultOpenIds={["what"]}
            items={[
              {
                id: "what",
                title: "What is a UI kit?",
                content: "One source of tokens and components: change it in one place and it changes everywhere.",
              },
              {
                id: "why",
                title: "Why centralise it?",
                content: "So that pages stop reinventing the button and the card every time.",
              },
              {
                id: "off",
                title: "A disabled section",
                content: "You cannot get in here.",
                disabled: true,
              },
            ]}
          />
        </div>
      </Stage>
      <Stage label="Multiple (several at once)" align="stretch" padded={false}>
        <div style={{ width: "100%", maxWidth: 520, padding: SP[4], boxSizing: "border-box" }}>
          <Accordion
            mode="multiple"
            defaultOpenIds={["one", "two"]}
            items={[
              { id: "one", title: "First", content: "Open." },
              { id: "two", title: "Second", content: "Also open." },
              { id: "three", title: "Third", content: "Closed." },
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
      what="A range slider: track, fill and knob. Drag (pointer and touch), click on the track, keyboard (← → by step, PageUp/PageDown by ten steps, Home/End to the ends). min/max/step, an optional value label, disabled. The range prop gives two knobs (min and max) with the fill between them - each drags independently and never jumps over the other, and value is a [min, max] pair. role=slider plus aria-value* for screen readers."
      when="Picking from a continuous or stepped range: volume, brightness. Use range for from-to values: price, date, filter weight. For discrete options use Radio or Select."
      code={`import { Slider } from '@rukin/ui';

const [v, setV] = useState(40);
<Slider value={v} onChange={setV} min={0} max={100} step={5} showValue />

// a range (two knobs):
const [price, setPrice] = useState([200, 700]);
<Slider range value={price} onChange={setPrice} min={0} max={1000} step={50} showValue />`}
    >
      <Stage label="With a value label" align="center">
        <div style={{ width: "100%", maxWidth: 360 }}>
          <Slider value={vol} onChange={setVol} min={0} max={100} step={5} showValue ariaLabel="Volume" />
          <div style={{ marginTop: SP[3], fontSize: FS.base, color: C.body }}>
            Value: <b style={{ color: C.ink }}>{vol}</b>
          </div>
        </div>
      </Stage>
      <Stage label="Range (two knobs)" align="center">
        <div style={{ width: "100%", maxWidth: 360 }}>
          <Slider
            range
            value={price}
            onChange={setPrice}
            min={0}
            max={1000}
            step={50}
            showValue
            ariaLabel="Price"
            formatValue={(v) => `${v} €`}
          />
          <div style={{ marginTop: SP[3], fontSize: FS.base, color: C.body }}>
            From <b style={{ color: C.ink }}>{price[0]} €</b> to <b style={{ color: C.ink }}>{price[1]} €</b>
          </div>
        </div>
      </Stage>
      <Stage label="Uncontrolled / disabled" align="center">
        <div style={{ width: "100%", maxWidth: 360, display: "flex", flexDirection: "column", gap: SP[5] }}>
          <Slider defaultValue={65} showValue />
          <Slider defaultValue={30} disabled showValue />
        </div>
      </Stage>
    </Section>
  );
}

/* --------------------------------------------------------- Data: Badge */

function BellIconBig() {
  const { C } = useTheme();
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3 C8.7 3 7 5.2 7 8 v3 l-1.5 2.5 h13 L17 11 V8 c0-2.8-1.7-5-5-5 Z M10 18 a2 2 0 0 0 4 0"
        stroke={C.body}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BadgeSection() {
  return (
    <Section
      title="Badge"
      what="A counter badge or an indicator dot: a small oval with a number, or a bare dot. Tones default / accent / success / warning / error from tokens, a dot variant without a number, and a cap through max (99+). It can stand on its own or attach to a corner of a child element (placement)."
      when="An unread counter on an icon, the number of items behind a filter, a status dot saying there is something new. For a status spelled out in words use Pill or Tag."
      code={`import { Badge } from '@rukin/ui';

<Badge count={5} tone="accent" />
<Badge dot tone="error" />

// in the corner of an icon:
<Badge count={12} tone="error"><BellIcon /></Badge>`}
    >
      <Stage label="Standalone badges (tones)" align="center">
        <Badge count={3} />
        <Badge count={5} tone="accent" />
        <Badge count={12} tone="success" />
        <Badge count={7} tone="warning" />
        <Badge count={128} max={99} tone="error" />
      </Stage>
      <Stage label="Indicator dots" align="center">
        <Badge dot />
        <Badge dot tone="accent" />
        <Badge dot tone="success" />
        <Badge dot tone="error" />
      </Stage>
      <Stage label="In the corner of an element" align="center">
        <Badge count={12} tone="error">
          <BellIconBig />
        </Badge>
        <Badge dot tone="accent">
          <BellIconBig />
        </Badge>
        <Badge count={3} tone="accent" placement="bottom-right">
          <Author name="Agent" kind="agent" />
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
      what="A loading placeholder with a shimmer sweep: variants text (a line, several through lines), circle (an avatar) and rect (an image or card block). The base and highlight colours come from the theme, so it reads in both. It is decorative (aria-hidden) - keep the block itself inside a role=status container while loading."
      when="The shape of the content while the data is on its way, instead of a full-page spinner. When the duration is unknown and there is no percentage, pair it with an indeterminate Progress."
      code={`import { Skeleton } from '@rukin/ui';

<Skeleton variant="circle" width={44} />
<Skeleton variant="text" lines={3} />
<Skeleton variant="rect" height={140} />`}
    >
      <Stage label="A placeholder card" align="stretch">
        <div
          style={{
            width: "100%",
            maxWidth: 420,
            display: "flex",
            gap: SP[4],
            padding: SP[4],
            border: `1px solid ${C.hairline}`,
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
      <Stage label="An image block" align="stretch">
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
      what="Progress: a linear bar (value 0-100) filled with the accent colour; without value (or with indeterminate) it becomes a running loop for when the total is unknown. Spinner is a rotating accent ring for inline loading. The bar is role=progressbar with aria-value*, the spinner is role=status."
      when="Determinate progress (a file upload, step N of M) is a bar with a value. An open-ended wait is an indeterminate bar or a Spinner. For the shape of the content use Skeleton."
      code={`import { Progress, Spinner } from '@rukin/ui';

<Progress value={45} />
<Progress indeterminate />
<Spinner size={24} />`}
    >
      <Stage label="Determinate" align="stretch">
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
      <Stage label="Indeterminate" align="stretch">
        <div style={{ width: "100%", maxWidth: 420 }}>
          <Progress indeterminate />
        </div>
      </Stage>
      <Stage label="Spinner (sizes)" align="center">
        <Spinner size={18} />
        <Spinner size={28} />
        <Spinner size={40} />
      </Stage>
    </Section>
  );
}

/* ------------------------------------------------------ Foundation: Icons */

const ICON_NAMES: IconName[] = [
  "check", "check-circle", "x", "close", "plus", "minus",
  "chevron-up", "chevron-down", "chevron-left", "chevron-right",
  "arrow-left", "arrow-right", "arrow-up", "arrow-down",
  "search", "bell", "info", "alert-triangle", "x-circle",
  "trash", "edit", "pencil", "menu", "more-horizontal", "more-vertical",
  "calendar", "clock", "user", "settings", "filter", "star", "heart",
  "eye", "eye-off", "download", "upload", "external-link", "copy",
  "home", "folder", "image",
  "sun", "moon", "grid", "sparkles", "target",
  "mail", "lock", "unlock", "globe", "refresh", "log-out", "log-in",
  "link", "zap", "list", "tag", "bookmark", "share",
  "play", "pause", "help-circle", "message-circle", "thumbs-up",
  "send", "save", "chevrons-left", "chevrons-right",
];

function IconsSection() {
  const { C } = useTheme();
  return (
    <Section
      title="Icons"
      what="One family of outline icons: a single 24x24 grid, currentColor strokes, rounded caps and a weight of about 1.8 - the same language as the tiles. One Icon component, with the glyph chosen through the name prop; size (px), color and strokeWidth are the only knobs. The colour defaults to currentColor, so an icon inherits the text colour of its container (buttons, links, toned blocks)."
      when="Anywhere a glyph is needed: inside a button (leftIcon/rightIcon), next to a field, as the tone icon in Alert, the chevron in Select and Accordion, the arrows in Carousel, the close ×. Do not hand-draw SVG - use Icon; if a glyph is missing, add it to the map in Icon.tsx rather than inlining it."
      code={`import { Icon } from '@rukin/ui';

<Icon name="search" />
<Icon name="bell" size={24} />
<Icon name="trash" color={C.body} strokeWidth={2} />

// inside a button (inherits the text colour):
<Button variant="primary" leftIcon={<Icon name="plus" size={16} />}>Add</Button>`}
    >
      <Stage label={`All icons (${ICON_NAMES.length})`} align="stretch">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(96px, 1fr))",
            gap: SP[3],
            width: "100%",
          }}
        >
          {ICON_NAMES.map((n) => (
            <div
              key={n}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: SP[2],
                padding: `${SP[3]}px ${SP[2]}px`,
                border: `1px solid ${C.hairline}`,
                borderRadius: R.md,
                background: C.card,
                color: C.ink,
              }}
            >
              <Icon name={n} size={24} />
              <span
                style={{
                  fontSize: FS.xs,
                  color: C.muted,
                  fontFamily: "ui-monospace, monospace",
                  textAlign: "center",
                  wordBreak: "break-word",
                }}
              >
                {n}
              </span>
            </div>
          ))}
        </div>
      </Stage>
      <Stage label="Sizes and colour" align="center">
        <Icon name="bell" size={16} color={C.muted} />
        <Icon name="bell" size={22} color={C.body} />
        <Icon name="bell" size={30} color={C.accent} />
        <Icon name="heart" size={30} color={C.accent} />
        <Icon name="star" size={30} color={C.accent} />
      </Stage>
    </Section>
  );
}

/* ----------------------------------------------------------- Forms: Textarea */

function TextareaSection() {
  const [v, setV] = useState("Collect the documents for the appointment:\n- employer confirmation\n- six months of payslips");
  const [note, setNote] = useState("");
  return (
    <Section
      title="Textarea"
      what="A multiline field - Input's taller sibling in the same visual language (border, radius, focus ring, error, disabled). On top of Input: rows (height in lines), autoResize (grows with the content instead of scrolling inside) and maxLength + showCount (a live n/max counter under the field)."
      when="Longer text: a task description, a note, a comment. For a single line use Input. Use autoResize when scrolling inside is unwanted, and showCount when there is a character limit."
      code={`import { Textarea } from '@rukin/ui';

const [v, setV] = useState('');

<Textarea label="Description" value={v} onChange={setV} rows={4}
          hint="What exactly needs doing" />
<Textarea label="Note" autoResize maxLength={280} showCount
          value={note} onChange={setNote} />`}
    >
      <Stage label="Live input + counter" align="flex-start">
        <div style={{ flex: "1 1 320px", maxWidth: 420 }}>
          <Textarea
            label="Note (autoResize + counter)"
            value={note}
            onChange={setNote}
            placeholder="Type away - the field grows with the text…"
            autoResize
            maxLength={280}
            showCount
          />
        </div>
      </Stage>
      <Stage label="States" align="flex-start">
        <div style={{ flex: "1 1 280px", maxWidth: 340 }}>
          <Textarea label="Default (rows=4)" value={v} onChange={setV} rows={4} hint="Short and to the point" />
        </div>
        <div style={{ flex: "1 1 280px", maxWidth: 340 }}>
          <Textarea label="Error" value="too short" error="Give more detail (at least 20 characters)" rows={4} />
        </div>
        <div style={{ flex: "1 1 280px", maxWidth: 340 }}>
          <Textarea label="Disabled" value="Cannot be edited" disabled rows={4} />
        </div>
      </Stage>
    </Section>
  );
}

/* -------------------------------------------------------- Forms: SearchInput */

function SearchInputSection() {
  const { C } = useTheme();
  const ALL = ["Renew the permits", "Find a babysitter", "German B1", "Buy a present", "Go through the mail"];
  const [q, setQ] = useState("");
  const [submitted, setSubmitted] = useState<string | null>(null);
  const hits = ALL.filter((t) => t.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <Section
      title="SearchInput"
      what="A search field in the Input language: a magnifier on the left (Icon search) and a clear × on the right that only appears when there is text. Typing fires onChange; Enter or a tap on the magnifier fires onSearch with the current value; × clears the field and returns focus to it."
      when="Live search or filtering over a list. For ordinary input use Input; to pick from a fixed set of options with filtering use Combobox."
      code={`import { SearchInput } from '@rukin/ui';

const [q, setQ] = useState('');

<SearchInput value={q} onChange={setQ}
  onSearch={(v) => runSearch(v)} placeholder="Search tasks…" />`}
    >
      <Stage label="Live filtering" align="flex-start">
        <div style={{ flex: "1 1 320px", maxWidth: 420 }}>
          <SearchInput
            value={q}
            onChange={setQ}
            onSearch={(v) => setSubmitted(v)}
            placeholder="Search tasks…"
          />
          <div style={{ marginTop: SP[3], display: "flex", flexDirection: "column", gap: 4 }}>
            {hits.map((h) => (
              <div key={h} style={{ fontSize: FS.sm, color: C.body }}>
                {h}
              </div>
            ))}
            {hits.length === 0 && <div style={{ fontSize: FS.sm, color: C.muted }}>Nothing found</div>}
            {submitted !== null && (
              <div style={{ fontSize: FS.xs, color: C.muted, marginTop: SP[2] }}>
                Enter submitted: <b style={{ color: C.ink }}>{submitted || "(empty)"}</b>
              </div>
            )}
          </div>
        </div>
      </Stage>
      <Stage label="Disabled" align="flex-start">
        <div style={{ width: 300 }}>
          <SearchInput value="" disabled placeholder="Search unavailable" />
        </div>
      </Stage>
    </Section>
  );
}

/* ----------------------------------------------------------- Forms: Combobox */

const COMBO_CITIES = [
  { value: "berlin", label: "Berlin" },
  { value: "munich", label: "Munich" },
  { value: "hamburg", label: "Hamburg" },
  { value: "cologne", label: "Cologne" },
  { value: "frankfurt", label: "Frankfurt" },
  { value: "stuttgart", label: "Stuttgart" },
  { value: "dresden", label: "Dresden" },
  { value: "leipzig", label: "Leipzig" },
];

function ComboboxSection() {
  const { C } = useTheme();
  const [city, setCity] = useState("berlin");
  return (
    <Section
      title="Combobox"
      what="An autocomplete: a text field with a filterable dropdown. Typing filters the options by substring (case-insensitively), picking one commits the value. Keyboard: arrows move the highlight, Enter selects, Escape closes and restores the selected label, an outside click closes it. The input is role=combobox with listbox/option and aria-activedescendant on the highlighted one."
      when="Picking one value out of a long list where typing beats scrolling: a city, a tag, an assignee. For a short fixed list without filtering use Select; for free-form search over data use SearchInput."
      code={`import { Combobox } from '@rukin/ui';

const [city, setCity] = useState('berlin');

<Combobox value={city} onChange={setCity}
  options={[
    { value: 'berlin', label: 'Berlin' },
    { value: 'munich', label: 'Munich' },
  ]} />`}
    >
      <Stage label="Type to filter" align="flex-start">
        <div style={{ width: 260 }}>
          <Combobox value={city} onChange={setCity} options={COMBO_CITIES} placeholder="City…" />
          <div style={{ marginTop: SP[3], fontSize: FS.base, color: C.body }}>
            Selected: <b style={{ color: C.ink }}>{COMBO_CITIES.find((c) => c.value === city)?.label ?? "-"}</b>
          </div>
        </div>
      </Stage>
      <Stage label="Disabled" align="flex-start">
        <div style={{ width: 260 }}>
          <Combobox value="berlin" disabled options={COMBO_CITIES} />
        </div>
      </Stage>
    </Section>
  );
}

/* --------------------------------------------------------- Forms: DatePicker */

function DatePickerSection() {
  const { C } = useTheme();
  const [date, setDate] = useState("2026-07-30");
  const [empty, setEmpty] = useState("");
  return (
    <Section
      title="DatePicker"
      what="A date field with a dropdown calendar: it shows the selected date (DD.MM.YYYY) or a placeholder plus a calendar icon. Inside is a month grid (weeks start on Monday), arrows change the month, today is ringed and the selected day is filled with the accent. A click on a day commits and closes; an outside click or Escape closes. Keyboard inside the grid: arrows move by day (across month boundaries), PageUp/PageDown change the month, Enter selects. Built on plain JS Date, with no third-party libraries."
      when="Picking a single date: a due date, an appointment, the day of a reminder. value takes a Date or an ISO 'YYYY-MM-DD' string, and onChange gives back an ISO string."
      code={`import { DatePicker } from '@rukin/ui';

const [date, setDate] = useState('2026-07-30');

<DatePicker value={date} onChange={setDate} />`}
    >
      <Stage label="With a date selected" align="flex-start">
        <div style={{ width: 240 }}>
          <DatePicker value={date} onChange={setDate} />
          <div style={{ marginTop: SP[3], fontSize: FS.base, color: C.body }}>
            onChange (ISO): <b style={{ color: C.ink }}>{date}</b>
          </div>
        </div>
      </Stage>
      <Stage label="Empty + disabled" align="flex-start">
        <div style={{ width: 240 }}>
          <DatePicker value={empty} onChange={setEmpty} placeholder="Pick a date" />
        </div>
        <div style={{ width: 240 }}>
          <DatePicker value="2026-01-01" disabled />
        </div>
      </Stage>
    </Section>
  );
}

/* ---------------------------------------------------------- Forms: FormField */

function FormFieldSection() {
  const { C } = useTheme();
  const [title, setTitle] = useState("");
  const [city, setCity] = useState("berlin");
  const [due, setDue] = useState("2026-07-30");
  const [note, setNote] = useState("");
  const titleError = title.trim().length === 0 ? "A title is required" : undefined;
  return (
    <Section
      title="FormField"
      what="A form field wrapper: one frame of label + required marker (*) + control + hint + error message (in red). It wires up accessibility - generates an id, renders <label htmlFor>, clones the child control and passes it the id, aria-describedby (pointing at the hint or the error), aria-invalid and aria-required. That is how Input, Select, Textarea and DatePicker look and behave the same on a form."
      when="Any form with several fields - wrap each control in FormField so labels, hints and errors stay consistent. A lone control that already has its own label (like Input) does not need the wrapper."
      code={`import { FormField, Input, Combobox, DatePicker } from '@rukin/ui';

<FormField label="Title" required error={titleErr}>
  <Input value={title} onChange={setTitle} placeholder="What needs doing?" />
</FormField>

<FormField label="City" hint="Where the appointment is">
  <Combobox value={city} onChange={setCity} options={cities} />
</FormField>`}
    >
      <Stage label="A task form" align="flex-start">
        <div style={{ display: "flex", flexDirection: "column", gap: SP[4], width: "100%", maxWidth: 420 }}>
          <FormField label="Title" required error={titleError} hint="Short and to the point">
            <Input value={title} onChange={setTitle} placeholder="What needs doing?" />
          </FormField>
          <FormField label="City" hint="Where the appointment is">
            <Combobox value={city} onChange={setCity} options={COMBO_CITIES} />
          </FormField>
          <FormField label="Due date" required>
            <DatePicker value={due} onChange={setDue} />
          </FormField>
          <FormField label="Note">
            <Textarea value={note} onChange={setNote} placeholder="Details…" rows={3} maxLength={200} showCount />
          </FormField>
          <div style={{ fontSize: FS.xs, color: C.muted }}>
            * required fields. The title error clears as soon as you type something.
          </div>
        </div>
      </Stage>
    </Section>
  );
}

/* --------------------------------------------------------------- registry */

/* -------------------------------------------------- Navigation: Breadcrumbs */

function BreadcrumbsSection() {
  const { C } = useTheme();
  return (
    <Section
      title="Breadcrumbs"
      what="Breadcrumbs - the path from the root to the current page. An array of { label, href?, onClick? }: every item but the last is a muted link (accent plus underline on hover and focus), the last one is the current page (ink, bolder, not clickable, aria-current). The separator is a chevron. A long path collapses into an ellipsis (a click expands it), keeping the first crumb and the tail."
      when="A deep hierarchy of pages or sections, where the reader needs to see where they are and get back up quickly. For two or three equal tabs use Tabs."
      code={`import { Breadcrumbs } from '@rukin/ui';

<Breadcrumbs items={[
  { label: 'Home', onClick: goHome },
  { label: 'Tasks', onClick: goTasks },
  { label: 'Renew the permits' },   // the last one is the current page
]} />

// a long path: collapse the middle
<Breadcrumbs maxItems={4} tailCount={1} items={longTrail} />`}
    >
      <Stage label="An ordinary path">
        <Breadcrumbs
          items={[
            { label: "Home", onClick: () => {} },
            { label: "Tasks", onClick: () => {} },
            { label: "Family", onClick: () => {} },
            { label: "Renew the permits" },
          ]}
        />
      </Stage>
      <Stage label="Collapsed (maxItems=4, a click on the ellipsis expands it)">
        <Breadcrumbs
          maxItems={4}
          tailCount={1}
          items={[
            { label: "Home", onClick: () => {} },
            { label: "Projects", onClick: () => {} },
            { label: "UI kit", onClick: () => {} },
            { label: "Components", onClick: () => {} },
            { label: "Navigation", onClick: () => {} },
            { label: "Breadcrumbs" },
          ]}
        />
      </Stage>
      <div style={{ fontSize: FS.sm, color: C.muted }}>
        Hover any crumb but the last one - it gets an underline and the accent colour.
      </div>
    </Section>
  );
}

/* ---------------------------------------------------------- Navigation: Menu */

function MenuSection() {
  const { show } = useToast();
  return (
    <Section
      title="Menu"
      what="A dropdown of actions anchored to a trigger. Items are { label, icon?, onClick, danger?, disabled?, divider? }. It opens on a click and closes on an outside click, on Esc or after a choice. Keyboard: arrows move the highlight (skipping disabled items), Enter and Space choose, Esc closes and returns focus to the trigger. Roles menu/menuitem, aria-haspopup and aria-expanded."
      when="Actions on an object that do not fit into a row of buttons: the '…' menu on a card, a context menu. To pick one value on a form use Select; to navigate between sections use Tabs."
      code={`import { Menu, Button, Icon } from '@rukin/ui';

<Menu
  align="right"
  trigger={<Button variant="icon" tone="muted"><Icon name="more-vertical" /></Button>}
  items={[
    { label: 'Edit', icon: <Icon name="edit" size={16} />, onClick: edit },
    { label: 'Duplicate', icon: <Icon name="copy" size={16} />, onClick: dup },
    { label: 'Delete', icon: <Icon name="trash" size={16} />, onClick: del, danger: true, divider: true },
  ]}
/>`}
    >
      <Stage label="From an icon button (align=right)" align="center">
        <Menu
          align="right"
          trigger={
            <Button variant="icon" tone="muted" title="Actions">
              <Icon name="more-vertical" size={18} />
            </Button>
          }
          items={[
            { label: "Edit", icon: <Icon name="edit" size={16} />, onClick: () => show("Editing") },
            { label: "Duplicate", icon: <Icon name="copy" size={16} />, onClick: () => show("Duplicated") },
            { label: "Settings", icon: <Icon name="settings" size={16} />, onClick: () => show("Settings"), disabled: true },
            {
              label: "Delete",
              icon: <Icon name="trash" size={16} />,
              danger: true,
              divider: true,
              onClick: () => show("Deleted", { tone: "error" }),
            },
          ]}
        />
      </Stage>
      <Stage label="From a text button (align=left)" align="center">
        <Menu
          trigger={
            <Button variant="secondary" rightIcon={<Icon name="chevron-down" size={16} />}>
              Actions
            </Button>
          }
          items={[
            { label: "Mark as done", icon: <Icon name="check-circle" size={16} />, onClick: () => show("Done", { tone: "success" }) },
            { label: "Start working", icon: <Icon name="clock" size={16} />, onClick: () => show("In progress") },
            { label: "Archive", icon: <Icon name="folder" size={16} />, onClick: () => show("Archived") },
          ]}
        />
      </Stage>
    </Section>
  );
}

/* ------------------------------------------------------- Navigation: Stepper */

function StepperSection() {
  const [step, setStep] = useState(1);
  const steps = [
    { label: "Details", description: "Who and what" },
    { label: "Review", description: "Documents" },
    { label: "Payment", description: "The fee" },
    { label: "Done" },
  ];
  return (
    <Section
      title="Stepper"
      what="The steps of a process. An array of { label, description? } plus the index of the current step. Completed steps get a tick in a filled accent circle, the current one a number in an accent ring, future ones a muted number. The connector line is accent-coloured before the current step and a hairline after it. Horizontal by default; orientation=vertical stacks it. aria-current marks the active step."
      when="A multi-step wizard, form or onboarding where progress and what is left matter. For a non-linear set of tabs use Tabs."
      code={`import { Stepper } from '@rukin/ui';

<Stepper current={1} steps={[
  { label: 'Details', description: 'Who and what' },
  { label: 'Review' },
  { label: 'Done' },
]} />

<Stepper orientation="vertical" current={step} steps={steps} />`}
    >
      <Stage label="Horizontal" align="stretch">
        <div style={{ width: "100%" }}>
          <Stepper current={step} steps={steps} />
          <div style={{ display: "flex", gap: SP[2], marginTop: SP[5] }}>
            <Button variant="secondary" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
              Back
            </Button>
            <Button variant="primary" onClick={() => setStep((s) => Math.min(steps.length - 1, s + 1))} disabled={step === steps.length - 1}>
              Next
            </Button>
          </div>
        </div>
      </Stage>
      <Stage label="Vertical">
        <Stepper orientation="vertical" current={step} steps={steps} />
      </Stage>
    </Section>
  );
}

/* ---------------------------------------------------------- Overlays: Popover */

function PopoverSection() {
  return (
    <Section
      title="Popover"
      what="A floating panel next to its trigger, richer than a tooltip - it holds any content (text, buttons, a small form). trigger=click (the default) toggles on click and closes on an outside click or Esc; trigger=hover keeps it open while the pointer is over the trigger or the panel. placement picks the side (top/bottom/left/right), with an optional arrow. role=dialog."
      when="Interactive content next to an element without leaving the page: details, quick actions, a hint with a button in it. For a short non-interactive label use Tooltip; for a blocking dialog use Modal."
      code={`import { Popover, Button } from '@rukin/ui';

<Popover
  placement="bottom"
  content={<div>
    <b>Filter</b>
    <p>Any content and buttons.</p>
    <Button variant="primary" fullWidth>Apply</Button>
  </div>}
>
  <Button variant="secondary">Open</Button>
</Popover>`}
    >
      <Stage label="On click (bottom)" align="center">
        <Popover
          placement="bottom"
          content={
            <PopoverBody />
          }
        >
          <Button variant="secondary" rightIcon={<Icon name="chevron-down" size={16} />}>
            Filter
          </Button>
        </Popover>
      </Stage>
      <Stage label="On hover (right)" align="center">
        <Popover
          trigger="hover"
          placement="right"
          width={220}
          content={<div style={{ fontSize: FS.sm, lineHeight: 1.5 }}>I appear on hover and stay while the pointer is over me or over the panel.</div>}
        >
          <Button variant="icon" tone="surface" title="Info">
            <Icon name="info" size={18} />
          </Button>
        </Popover>
      </Stage>
    </Section>
  );
}

function PopoverBody() {
  const { C } = useTheme();
  const [prio, setPrio] = useState<Record<string, boolean>>({ High: true });
  return (
    <div>
      <div style={{ fontSize: FS.base, fontWeight: FW.bold, color: C.ink, marginBottom: SP[3] }}>Priority</div>
      <div style={{ display: "flex", flexDirection: "column", gap: SP[3], marginBottom: SP[4] }}>
        {["High", "Medium", "Low"].map((l) => (
          <Checkbox
            key={l}
            label={l}
            checked={!!prio[l]}
            onChange={(v) => setPrio((p) => ({ ...p, [l]: v }))}
          />
        ))}
      </div>
      <Button variant="primary" fullWidth>
        Apply
      </Button>
    </div>
  );
}

/* ----------------------------------------------------------- Overlays: Drawer */

function DrawerSection() {
  const [side, setSide] = useState<"left" | "right" | "top" | "bottom">("right");
  const [open, setOpen] = useState(false);
  return (
    <Section
      title="Drawer"
      what="A side sheet that slides in over a backdrop. The mechanics match Modal and DetailSheet - fixed positioning, a dimmed background, closing on Esc, an outside click and ×; it blocks page scrolling, traps focus (Tab cycles) and returns focus to the trigger - but the panel is pinned to a side (left/right/top/bottom) and slides in from there. Title + scrolling content + an optional sticky footer."
      when="A secondary surface beside the main flow: filters, details, side navigation, a form. For entity details from the bottom on a phone use DetailSheet; for a decision in the centre use Modal."
      code={`import { Drawer, Button } from '@rukin/ui';

<Drawer open={open} onClose={close} side="right" title="Filters"
  footer={<Button variant="primary" fullWidth onClick={close}>Apply</Button>}>
  Any content - a form, a list, details.
</Drawer>`}
    >
      <Stage label="Which side it slides from" align="center">
        <ButtonGroup
          items={[
            { value: "left", label: "Left" },
            { value: "right", label: "Right" },
            { value: "top", label: "Top" },
            { value: "bottom", label: "Bottom" },
          ]}
          value={side}
          onChange={(v) => setSide(v as typeof side)}
        />
        <Button variant="secondary" onClick={() => setOpen(true)}>
          Open the drawer
        </Button>
      </Stage>
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        side={side}
        title="Filters"
        footer={
          <>
            <Button variant="secondary" fullWidth onClick={() => setOpen(false)}>
              Reset
            </Button>
            <Button variant="primary" fullWidth onClick={() => setOpen(false)}>
              Apply
            </Button>
          </>
        }
      >
        <p style={{ marginTop: 0 }}>
          It slides in from the <b>{side}</b>. Esc, a backdrop click or × closes it. Focus is trapped inside - Tab through the buttons and see.
        </p>
        <p>The content scrolls independently and the footer sticks to the bottom.</p>
      </Drawer>
    </Section>
  );
}

/* ----------------------------------------------------------- Foundation: Divider */

function DividerSection() {
  const { C } = useTheme();
  return (
    <Section
      title="Divider"
      what="A divider - a hairline between blocks. orientation is horizontal (the default, full width) or vertical (for content in a row - give the container a height). A horizontal one can carry a centred label ('or'): the rule splits into two segments with muted text between them. The colour is the theme hairline, role=separator."
      when="Separating groups of content, menu items, form sections. For an accented announcement strip use Banner."
      code={`import { Divider } from '@rukin/ui';

<Divider />
<Divider label="or" />
<div style={{ display: 'flex', height: 24 }}>
  A <Divider orientation="vertical" /> B
</div>`}
    >
      <Stage label="Horizontal" align="stretch">
        <div style={{ width: "100%" }}>
          <div style={{ fontSize: FS.base, color: C.body }}>The block above</div>
          <div style={{ margin: `${SP[3]}px 0` }}>
            <Divider />
          </div>
          <div style={{ fontSize: FS.base, color: C.body }}>The block below</div>
        </div>
      </Stage>
      <Stage label="With a label" align="stretch">
        <div style={{ width: "100%" }}>
          <Button variant="primary" fullWidth>
            Continue with Google
          </Button>
          <div style={{ margin: `${SP[4]}px 0` }}>
            <Divider label="or" />
          </div>
          <Button variant="secondary" fullWidth>
            Sign in with email
          </Button>
        </div>
      </Stage>
      <Stage label="Vertical" align="center">
        <div style={{ display: "flex", alignItems: "center", gap: SP[3], height: 24, color: C.body, fontSize: FS.base }}>
          <span>Profile</span>
          <Divider orientation="vertical" />
          <span>Settings</span>
          <Divider orientation="vertical" />
          <span>Sign out</span>
        </div>
      </Stage>
    </Section>
  );
}

/* ------------------------------------------------------- Foundation: ButtonGroup */

function ButtonGroupSection() {
  const [view, setView] = useState("list");
  return (
    <Section
      title="ButtonGroup"
      what="A group of buttons fused into one segmented control: doubled borders collapse and only the outer corners are rounded. Two modes - a wrapper (pass Button children and the group squares off the inner edges) and a segmented single choice (items + value + onChange, the active segment in the accent colour, role=radiogroup)."
      when="A mutually exclusive choice between two to four short options on one line (list or grid view, a period, a filter). For multiple selection use Chip; for a long list use Select; to navigate sections use Tabs."
      code={`import { ButtonGroup, Button } from '@rukin/ui';

// segmented (one active)
<ButtonGroup
  value={view} onChange={setView}
  items={[
    { value: 'list', label: 'List' },
    { value: 'grid', label: 'Grid' },
  ]}
/>

// as a wrapper around Button
<ButtonGroup>
  <Button variant="secondary">Copy</Button>
  <Button variant="secondary">Paste</Button>
</ButtonGroup>`}
    >
      <Stage label="Segmented (one active)" align="center">
        <ButtonGroup
          value={view}
          onChange={setView}
          items={[
            { value: "list", label: "List" },
            { value: "grid", label: "Grid" },
            { value: "board", label: "Board" },
          ]}
        />
      </Stage>
      <Stage label="As a wrapper around Button" align="center">
        <ButtonGroup>
          <Button variant="secondary" leftIcon={<Icon name="chevron-left" size={16} />}>
            Back
          </Button>
          <Button variant="secondary" rightIcon={<Icon name="chevron-right" size={16} />}>
            Forward
          </Button>
        </ButtonGroup>
      </Stage>
    </Section>
  );
}

/* -------------------------------------------------------------- Foundation: Link */

function LinkSection() {
  const { show } = useToast();
  return (
    <Section
      title="Link"
      what="A text link in the accent colour. It underlines on hover and focus (through state, without pseudo-classes). external adds an external-link glyph and opens in a new tab (target=_blank rel=noopener). It can be a real anchor (href) or an action (onClick, rendered as a button that looks like a link). disabled mutes it and removes the interaction."
      when="An inline jump inside text, or a secondary action that does not deserve a button. For the main action use Button."
      code={`import { Link } from '@rukin/ui';

<Link href="/tasks">Go to tasks</Link>
<Link href="https://ex.com" external>An external site</Link>
<Link onClick={doThing}>A link that acts</Link>
<Link disabled>Unavailable</Link>`}
    >
      <Stage label="Variants" align="center">
        <Link href="#" onClick={() => {}}>
          An ordinary link
        </Link>
        <Link href="https://gravity-ui.com" external>
          An external link
        </Link>
        <Link onClick={() => show("The action link was clicked")}>A link that acts</Link>
        <Link disabled>Unavailable</Link>
      </Stage>
      <Stage label="Inline in text" align="stretch">
        <p style={{ margin: 0, fontSize: FS.base, lineHeight: 1.6 }}>
          The visual reference for this kit is <Link href="https://gravity-ui.com" external>Gravity UI</Link>, repainted onto our own tokens. The details live on the <Link href="#" onClick={() => {}}>tokens page</Link>.
        </p>
      </Stage>
    </Section>
  );
}

/* ------------------------------------------------------------ Foundation: Banner */

/** A compact tonal action matching the banner tone (a soft tint, not a big primary). */
function BannerSection() {
  const [show, setShow] = useState(true);
  const theme = useTheme();
  const warnTone = toneColors(theme, "warning").base;
  return (
    <Section
      title="Banner"
      what="A full-width announcement strip. Unlike Alert (an inline block sized to its content), Banner spans the whole width - a system notice at the top of a page or a section. Four tones (info/success/warning/error) from tokens: a soft fill, a tone icon, text, an optional inline action and an optional × to dismiss. square=true gives straight corners for a strip flush with the page edge."
      when="A system-wide message across the full width: maintenance, subscription status, an important warning at the top of the screen. For a local note inside the content flow use Alert; for a transient confirmation use Toast."
      code={`import { Banner, Link } from '@rukin/ui';

<Banner tone="warning"
  action={<Link href="#" onClick={renew}>Renew</Link>}
  onClose={dismiss}>
  The subscription expires in three days.
</Banner>

<Banner tone="info" square>Scheduled maintenance at 02:00.</Banner>`}
    >
      <Stage label="Tones" align="stretch" padded={false}>
        <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: SP[3], padding: SP[4], boxSizing: "border-box" }}>
          <Banner tone="info">Scheduled maintenance tonight at 02:00 - expect short interruptions.</Banner>
          <Banner tone="success">All changes are saved and synced.</Banner>
          <Banner
            tone="warning"
            action={<Button variant="tonal" scale="sm" toneColor={warnTone} onClick={() => {}}>Renew</Button>}
          >
            The subscription expires in three days.
          </Banner>
          <Banner tone="error">Could not reach the server - working offline.</Banner>
        </div>
      </Stage>
      <Stage label="Dismissible" align="stretch" padded={false}>
        <div style={{ width: "100%", padding: SP[4], boxSizing: "border-box" }}>
          {show ? (
            <Banner tone="info" onClose={() => setShow(false)}>
              This announcement can be dismissed with the × on the right.
            </Banner>
          ) : (
            <Button variant="secondary" onClick={() => setShow(true)}>
              Bring the banner back
            </Button>
          )}
        </div>
      </Stage>
    </Section>
  );
}

/* ----------------------------------------------------- Foundation: Grid / Stack */

function GridSection() {
  const { C } = useTheme();
  const cell = (n: number) => (
    <div
      key={n}
      style={{
        background: C.accentSoft,
        color: C.accent,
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
      what="Lightweight layout primitives. Grid is a CSS grid: cols (a fixed number of columns) OR minColWidth (self-reflowing through auto-fit, with no column narrower than N px), and a gap from the SP scale. Stack is a flex row or column with a token gap (direction, gap, align, justify, wrap), so nobody has to hand-roll flex+gap inline. These wrappers own layout only, never colour."
      when="Laying cards or fields out in a grid quickly, or lining elements up with even spacing. For complex asymmetric layouts write plain CSS."
      code={`import { Grid, Stack } from '@rukin/ui';

<Grid cols={3} gap="4">{cards}</Grid>
<Grid minColWidth={160} gap="3">{cards}</Grid>  // self-reflowing

<Stack gap="2">{rows}</Stack>                    // a column
<Stack direction="horizontal" gap="3" wrap>{tags}</Stack>`}
    >
      <Stage label="Grid cols=3" align="stretch">
        <div style={{ width: "100%" }}>
          <Grid cols={3} gap="3">
            {[1, 2, 3, 4, 5, 6].map(cell)}
          </Grid>
        </div>
      </Stage>
      <Stage label="Grid minColWidth=140 (reflows with the width)" align="stretch">
        <div style={{ width: "100%" }}>
          <Grid minColWidth={140} gap="3">
            {[1, 2, 3, 4, 5].map(cell)}
          </Grid>
        </div>
      </Stage>
      <Stage label="Stack (horizontal, wrapping)" align="stretch">
        <Stack direction="horizontal" gap="2" wrap>
          <Tag name="design" />
          <Tag name="code" />
          <Tag name="family" />
          <Tag name="german" />
          <Tag name="health" />
        </Stack>
      </Stage>
    </Section>
  );
}

export type SectionEntry = { id: string; label: string; render: () => ReactNode };
export type SectionGroup = { group: string; items: SectionEntry[] };

export const SECTIONS: SectionGroup[] = [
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
      { id: "buttons", label: "Button", render: () => <ButtonsSection /> },
      { id: "inputs", label: "Input", render: () => <InputsSection /> },
      { id: "textarea", label: "Textarea", render: () => <TextareaSection /> },
      { id: "search", label: "SearchInput", render: () => <SearchInputSection /> },
      { id: "checkboxes", label: "Checkbox", render: () => <CheckboxesSection /> },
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
];
