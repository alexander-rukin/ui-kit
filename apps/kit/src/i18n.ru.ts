/**
 * Russian texts of the showcase. The key is the English text as it stands in the
 * source, the value is what the reader sees when the language is Russian.
 * A text without an entry here is shown in English.
 *
 * Together with packages/ui/src/strings.ts this is the only place where the
 * kit keeps non-English text.
 */
export const RU: Record<string, string> = {
  "Agent": "Агент",
  "Gallery": "Галерея",
  "A single DTCG source (packages/tokens) compiles into CSS variables and a TS object. Every component takes its colour, size, radius and timing from here and nowhere else - nothing is hard-coded. The light/dark theme is switched by swapping this same set.": "Единый DTCG-источник (packages/tokens) собирается в CSS-переменные и TS-объект. Все компоненты берут цвет, размер, радиус и тайминг только отсюда - ничего не захардкожено. Тема light/dark переключается сменой этого же набора.",
  "Always, as the foundation. A new component reads its values from tokens through useTheme() and the FS/FW/R/SP imports instead of writing hex/px by hand.": "Всегда как основа. Новый компонент берёт значения из токенов через useTheme() и импорты FS/FW/R/SP, а не пишет hex/px руками.",
  [`import { useTheme, FS, FW, R, SP } from '@rukin/ui';

function Example() {
  const { C, PRIO } = useTheme();       // colours of the current theme
  return <div style={{ color: C.ink, fontSize: FS.base, borderRadius: R.md }} />;
}`]: `import { useTheme, FS, FW, R, SP } from '@rukin/ui';

function Example() {
  const { C, PRIO } = useTheme();       // цвета текущей темы
  return <div style={{ color: C.ink, fontSize: FS.base, borderRadius: R.md }} />;
}`,
  "Semantic colours": "Семантические цвета",
  "Colour = meaning (priority / status)": "Цвет = смысл (приоритет / статус)",
  "Type scale (FS)": "Шкала типографики (FS)",
  "Spacing scale (SP)": "Шкала отступов (SP)",
  "One Button covers every button shape in the canon: primary (accent CTA), secondary (neutral and raised: gradient, light along the edge, soft shadow), tonal (soft tinted fill + text in the same tone, lighter than primary), icon (round icon button, tone surface/accent/accentSoft/muted/outline) and fab (floating +). Text buttons have a size scale, scale sm/md/lg (md by default); their corners are not a pill - sm is rounded to R.sm, md and lg to R.md. Hover and press: a neutral button darkens by one gradient step, a coloured one changes brightness, and press also shrinks the button slightly and removes the shadow under it (the effects run on pointer events, so they work on touch too).": "Единый Button сводит все формы кнопок канона: primary (акцентный CTA), secondary (нейтральная выпуклая: градиент, блик по краю, мягкая тень), tonal (мягкая тинт-заливка + текст того же тона, легче primary), icon (круглая иконочная, тон surface/accent/accentSoft/muted/outline) и fab (плавающая +). У текстовых кнопок есть размерная шкала scale sm/md/lg (по умолчанию md); углы у них не пилюля - sm скруглён на R.sm, md и lg на R.md. Наведи и нажми: нейтральная кнопка темнеет на шаг градиента, цветная меняет яркость, press дополнительно чуть сжимает и убирает тень под кнопкой (эффекты на pointer-событиях, работают и на тач).",
  "primary - the main action on a screen; secondary - a secondary action next to it; tonal - a soft accent (for example an action in a banner; toneColor tints it to fit the context); icon - actions in a header or a row; fab - a floating add action. scale sets the size of a text button; leftIcon/rightIcon add an icon next to the text.": "primary - главное действие экрана; secondary - второстепенное рядом; tonal - мягкий акцент (например действие в баннере, можно покрасить под контекст через toneColor); icon - действия в шапке/строке; fab - плавающее добавление. scale задаёт размер текстовой кнопки; leftIcon/rightIcon добавляют иконку рядом с текстом.",
  [`import { Button } from '@rukin/ui';

<Button variant="primary" onClick={save}>Show</Button>
<Button variant="secondary">Cancel</Button>
<Button variant="tonal">Soft</Button>
<Button variant="tonal" scale="sm" toneColor="#E5484D">Renew</Button>
<Button variant="primary" scale="sm">Small</Button>
<Button variant="primary" scale="lg">Large</Button>
<Button variant="primary" leftIcon={<PlusIcon />}>Add</Button>
<Button variant="icon" tone="accent" title="Send"><Icon name="arrow-up" size={18} strokeWidth={2.4} /></Button>
<Button variant="fab"><Icon name="plus" size={24} /></Button>`]: `import { Button } from '@rukin/ui';

<Button variant="primary" onClick={save}>Показать</Button>
<Button variant="secondary">Отмена</Button>
<Button variant="tonal">Мягкая</Button>
<Button variant="tonal" scale="sm" toneColor="#E5484D">Продлить</Button>
<Button variant="primary" scale="sm">Мелкая</Button>
<Button variant="primary" scale="lg">Крупная</Button>
<Button variant="primary" leftIcon={<PlusIcon />}>Добавить</Button>
<Button variant="icon" tone="accent" title="Отправить"><Icon name="arrow-up" size={18} strokeWidth={2.4} /></Button>
<Button variant="fab"><Icon name="plus" size={24} /></Button>`,
  "Variants (hover / press)": "Варианты (наведи / нажми)",
  "Show": "Показать",
  "Cancel": "Отмена",
  "Soft": "Мягкая",
  "Text button sizes (scale)": "Размеры текстовой кнопки (scale)",
  "Tonal - accent and custom tone": "Tonal - акцент и произвольный тон",
  "Accent": "Акцент",
  "Renew": "Продлить",
  "Done": "Готово",
  "Icon + text (leftIcon / rightIcon)": "Иконка + текст (leftIcon / rightIcon)",
  "Add": "Добавить",
  "Next": "Дальше",
  "Icon - tones": "Icon - тона",
  "States": "Состояния",
  "Active": "Активная",
  "Buy a present for Misha": "Купить подарок Мише",
  "A single-line text field with an optional label and hint. States: default, focus (accent border + soft ring), disabled, error (red border from the priority token).": "Однострочное текстовое поле с необязательными label и hint. Состояния: default, focus (акцентная рамка + мягкое кольцо), disabled, error (красная рамка из токена приоритета).",
  "Any typed text input: a task title, search, a setting value. For validation errors, pass error='error text'.": "Любой ручной ввод текста: заголовок задачи, поиск, значение настройки. Для ошибок валидации передай error='текст ошибки'.",
  [`import { Input } from '@rukin/ui';

const [v, setV] = useState('');

<Input label="Title" value={v} onChange={setV}
       hint="Short and to the point" placeholder="What needs to be done?" />

<Input label="Due date" error="Date is in the past" value="01.01.2020" />`]: `import { Input } from '@rukin/ui';

const [v, setV] = useState('');

<Input label="Заголовок" value={v} onChange={setV}
       hint="Коротко и по делу" placeholder="Что нужно сделать?" />

<Input label="Срок" error="Дата в прошлом" value="01.01.2020" />`,
  "Live input": "Живой ввод",
  "Task title": "Заголовок задачи",
  "Short and to the point": "Коротко и по делу",
  "What needs to be done?": "Что нужно сделать?",
  "Date is in the past": "Дата в прошлом",
  "Cannot be changed": "Нельзя менять",
  "A custom checkbox with an optional label. States: unchecked (a box with the control border), checked (accent fill + tick), indeterminate (accent fill + dash - a partially selected set), disabled. Under the hood it is a real input type=checkbox - accessible by keyboard and screen reader (indeterminate is set on the native input).": "Кастомный чекбокс с необязательной подписью. Состояния: unchecked (бокс с рамкой контрола), checked (акцентная заливка + галочка), indeterminate (акцентная заливка + чёрточка - частично выбранный набор), disabled. Под капотом реальный input type=checkbox - доступен с клавиатуры и скринридером (indeterminate проставляется на нативный input).",
  "A boolean choice: tick an item, turn on a filter, agree to an option. indeterminate - for a parent checkbox when some of its children are ticked. For a mutually exclusive choice use Radio; for an on/off setting - Switch.": "Булев выбор: отметить пункт, включить фильтр, согласиться с опцией. indeterminate - для родительского чекбокса, когда часть детей отмечена. Для взаимоисключающего выбора используй Radio; для настройки вкл/выкл - Switch.",
  [`import { Checkbox } from '@rukin/ui';

const [done, setDone] = useState(false);

<Checkbox label="Done" checked={done} onChange={setDone} />
<Checkbox label="Select all" checked={allOn}
          indeterminate={someOn && !allOn} onChange={toggleAll} />
<Checkbox label="Unavailable" disabled />`]: `import { Checkbox } from '@rukin/ui';

const [done, setDone] = useState(false);

<Checkbox label="Готово" checked={done} onChange={setDone} />
<Checkbox label="Выбрать всё" checked={allOn}
          indeterminate={someOn && !allOn} onChange={toggleAll} />
<Checkbox label="Недоступно" disabled />`,
  "Live selection": "Живой выбор",
  "Buy milk": "Купить молоко",
  "Pick up the parcel from the post office": "Забрать посылку с почты",
  "Indeterminate - parent of a partially selected set": "Indeterminate - родитель частично выбранного набора",
  "Select all": "Выбрать всё",
  "Documents": "Документы",
  "Shopping": "Покупки",
  "Calls": "Звонки",
  "Renew the flat lease": "Продлить аренду квартиры",
  "documents": "документы",
  "The lease expires on 15.09. Gather up-to-date documents, print the lease, bring the originals. 450 deposit for the garage + proof of payment for August.": "Договор истекает 15.09. Собрать свежие документы, распечатать договор, взять оригиналы. Залог 450 за гараж + подтверждение оплаты за август.",
  "Invite guests to the cottage": "Позвать гостей на дачу",
  "family": "семья",
  "Anya": "Аня",
  "A couple of hours on Saturday, towards the evening, about eight people, at our cottage. Post the invitation in the group chat and put together a shopping list.": "Пара часов в субботу, ближе к вечеру, человек восемь, у нас на даче. Раскидать приглашение по общему чату и собрать список покупок.",
  "Buy a birthday present": "Купить подарок на день рождения",
  "shopping": "покупки",
  "Misha": "Миша",
  "Already bought and wrapped. Only the card is left to sign.": "Уже куплено и упаковано. Осталось подписать открытку.",
  "Go through the post from the provider": "Разобрать почту от провайдера",
  "A letter arrived about a tariff change. Check the dates and decide - stay or switch.": "Пришло письмо про смену тарифа. Проверить сроки и решить - остаёмся или переходим.",
  "The canonical task-screen pattern: a grid of summary cards (CardGrid + Card) and a bottom sheet with the details (DetailSheet). The sheet has its own inner scroll, swipe-down-to-close (it drags only when scrolled to the top, threshold 90px) and a sticky footer for buttons. On desktop, a click on the backdrop or a button replaces the swipe.": "Канон-паттерн экрана задач: сетка карточек-лиц (CardGrid + Card) и bottom-sheet с деталями (DetailSheet). У листа внутренний скролл, свайп-вниз-для-закрытия (тянется только когда проскроллен вверх, порог 90px) и sticky-футер кнопок. На десктопе свайп заменяет клик по фону/кнопке.",
  "CardGrid+Card - any list of entities. DetailSheet - opening a single entity over the list when there is more detail than fits on a card.": "CardGrid+Card - любой список сущностей. DetailSheet - раскрытие одной сущности поверх списка, когда деталей больше, чем влезает в карточку.",
  [`import { CardGrid, Card, DetailSheet, Button, PrioTag, Tag, Author } from '@rukin/ui';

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
</DetailSheet>`]: `import { CardGrid, Card, DetailSheet, Button, PrioTag, Tag, Author } from '@rukin/ui';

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
  actions={<Button variant="primary" fullWidth>Готово</Button>}>
  {/* контент задачи */}
</DetailSheet>`,
  "Tap a card -> sheet (swipe down / backdrop / button close it)": "Тап по карточке -> лист (свайп вниз / фон / кнопка закрывают)",
  "Tasks": "Задачи",
  "Close": "Закрыть",
  "today": "сегодня",
  "Mine": "Мои",
  "All": "Все",
  "Important": "Важные",
  "Completed": "Готовые",
  "Favourites": "Избранное",
  "Breakfasts": "Завтраки",
  "Dinners": "Ужины",
  "A rectangular selectable filter (not a pill). Active - accent border + accentSoft fill + accent text; inactive - a hairline border on a card background. variant=tab - a row of pill tabs for a strip of sections: the selected one is filled with the accent colour and a sheen, count adds a muted number.": "Прямоугольный selectable-фильтр (не пилюля). Активный - акцентная рамка + accentSoft-заливка + акцентный текст; неактивный - хайрлайн на карточке. variant=tab - ряд вкладок-пилюль для ленты разделов: выбранная залита акцентом с отблеском, count добавляет приглушённое число.",
  "Sets of filters or toggles in a list header or in FilterSheet. For a boolean item use Checkbox.": "Наборы фильтров/переключателей в шапке списка или в FilterSheet. Для булева пункта используй Checkbox.",
  [`import { Chip } from '@rukin/ui';

const [active, setActive] = useState('Mine');

{chips.map((c) => (
  <Chip key={c} label={c} active={c === active} onClick={() => setActive(c)} />
))}

// tab row: pills, the selected one is filled with the accent colour
<Chip variant="tab" label="All" count={24} active onClick={...} />`]: `import { Chip } from '@rukin/ui';

const [active, setActive] = useState('Мои');

{chips.map((c) => (
  <Chip key={c} label={c} active={c === active} onClick={() => setActive(c)} />
))}

// ряд вкладок: пилюли, выбранная залита акцентом
<Chip variant="tab" label="Все" count={24} active onClick={...} />`,
  "Single selection": "Одиночный выбор",
  "Tab row (variant=tab)": "Ряд вкладок (variant=tab)",
  "The basic rounded label - the primitive that Tag and Chip are built on. Accepts any bg/fg; active inverts it to an fg background + white text.": "Базовый скруглённый ярлык - примитив, на котором стоят Tag и Chip. Принимает произвольные bg/fg; active инвертирует в fg-фон + белый текст.",
  "A low-level building block for your own labels and statuses. For ready-made roles use Tag (category) or PrioTag (priority).": "Низкоуровневый строительный блок для своих ярлыков/статусов. Для готовых ролей бери Tag (категория) или PrioTag (приоритет).",
  [`import { Pill } from '@rukin/ui';

<Pill bg={C.accentSoft} fg={C.accentOnSoft}>draft</Pill>
<Pill bg={C.hover} fg={C.body}>note</Pill>
<Pill bg={C.hover} fg={C.body} active>selected</Pill>`]: `import { Pill } from '@rukin/ui';

<Pill bg={C.accentSoft} fg={C.accentOnSoft}>черновик</Pill>
<Pill bg={C.hover} fg={C.body}>заметка</Pill>
<Pill bg={C.hover} fg={C.body} active>выбран</Pill>`,
  "Examples": "Примеры",
  "draft": "черновик",
  "note": "заметка",
  "selected": "выбран",
  "A launcher tile for the app hub: icon + name + description, a soon state (muted content + a badge, the tile surface stays as is) and a favourite star in the top right corner. With href it renders as <a> (hub navigation), otherwise as <div> with onClick. Values come from tokens; the amber of the star is deliberately the same in both themes.": "Плитка-лаунчер для хаба приложений: иконка + название + описание, состояние soon (приглушённое содержимое + бейдж, поверхность плитки остаётся) и звёздочка избранного в правом верхнем углу. С href рендерится как <a> (навигация хаба), иначе <div> с onClick. Значения из токенов; янтарь звезды намеренно одинаковый в обеих темах.",
  "The app hub (a grid of entry points), any grid of link tiles. soon - the section is not ready yet, default - a regular tile; starred - marked as a favourite (show it in ALL lists, not only outside the favourites tab).": "Хаб приложений (сетка входов), любой grid плиток-ссылок. soon - раздел ещё не готов, default - обычная плитка; starred - помечена как избранная (показывать во ВСЕХ списках, не только вне вкладки избранного).",
  [`import { Tile } from '@rukin/ui';

<Tile icon={<AppIcon/>} name="Tasks" desc="family list" href="/tasks" starred />
<Tile icon={<AppIcon/>} name="Gym" desc="workouts" state="soon" />`]: `import { Tile } from '@rukin/ui';

<Tile icon={<AppIcon/>} name="Задачи" desc="семейный список" href="/tasks" starred />
<Tile icon={<AppIcon/>} name="Gym" desc="тренировки" state="soon" />`,
  "list": "список",
  "Calendar": "Календарь",
  "events": "события",
  "workouts": "тренировки",
  "Digest": "Дайджест",
  "ideas": "идеи",
  "The one and only header for mini apps: it sticks to the top, with the title and subtitle on the left, actions on the right, an optional second row (chips, search) and an overline (the date in Tasks). Invariant: the sticky block has NO outer margins - all spacing comes from its own padding, otherwise a transparent gap is left under the header and content scrolls through it. bleed stretches the background over the parent's side padding (value = the parent's padding) without doubling the content inset.": "Единственная шапка мини-аппов: залипает вверху, заголовок с подзаголовком слева, действия справа, необязательный второй ряд (чипы, поиск) и надзаголовок (дата в Задачах). Инвариант: у липкого блока НЕТ внешних отступов - все расстояния его собственным padding, иначе под шапкой остаётся прозрачная щель, сквозь которую проезжает контент. bleed растягивает фон на боковые поля родителя (значение = padding родителя), не удваивая отступ контента.",
  "Any mini app in the hub. The theme button is ALWAYS the rightmost one; do not add your own “back” button - in a mini app, back is handled by the system.": "Любой мини-апп хаба. Кнопка темы - ВСЕГДА самая правая; своей кнопки «назад» не добавляй, в мини-аппе назад системный.",
  [`import { AppHeader, ThemeToggle } from '@rukin/ui';

<AppHeader
  title="Energy"
  subtitle="A course of twelve lessons"
  actions={<ThemeToggle dark={dark} onToggle={toggle} />}
/>

// inside a container with 16 side padding:
<AppHeader bleed={16} title="Gallery" below={<FilterChips />} />`]: `import { AppHeader, ThemeToggle } from '@rukin/ui';

<AppHeader
  title="Энергия"
  subtitle="Курс из двенадцати уроков"
  actions={<ThemeToggle dark={dark} onToggle={toggle} />}
/>

// внутри контейнера с боковым padding 16:
<AppHeader bleed={16} title="Галерея" below={<FilterChips />} />`,
  "Title + subtitle + theme": "Заголовок + подзаголовок + тема",
  "Energy": "Энергия",
  "A course of twelve lessons - 4 weeks": "Курс из двенадцати уроков - 4 недели",
  "Overline + several actions": "Надзаголовок + несколько действий",
  "Tuesday, 28 July": "вторник, 28 июля",
  "Filter": "Фильтр",
  "Second row (filter chips)": "Второй ряд (чипы фильтров)",
  "Portrait": "Портрет",
  "Video": "Видео",
  "A monochrome category label (a Pill styled with the TAG_STYLE theme). Always neutral in colour - a category must not compete with priority for attention. With onRemove it becomes a dismissible label: a clickable × (SVG) with a hover highlight appears on the right.": "Монохромный ярлык категории (Pill на теме TAG_STYLE). Всегда нейтральный по цвету - категория не должна конкурировать вниманием с приоритетом. С onRemove превращается в dismissible-ярлык: справа появляется кликабельный × (SVG) с ховер-подсветкой.",
  "A task's category or project: documents, shopping, family. onRemove - when the label can be removed (selected filters, tags in a form). Leave colour-as-meaning to PrioTag and statuses.": "Категория/проект задачи: документы, покупки, семья. onRemove - когда ярлык можно снять (выбранные фильтры, теги на форме). Цвет-как-смысл оставь для PrioTag и статусов.",
  [`import { Tag } from '@rukin/ui';

<Tag name="documents" />
<Tag name="shopping" onRemove={() => removeTag('shopping')} />`]: `import { Tag } from '@rukin/ui';

<Tag name="документы" />
<Tag name="покупки" onRemove={() => removeTag('покупки')} />`,
  "Static categories": "Статичные категории",
  "sport": "спорт",
  "Removable (× removes it)": "Removable (× снимает)",
  "All removed - restore": "Все сняты - вернуть",
  "A priority label with a coloured dot. Colour = meaning (high red, med amber, low grey), taken from the theme's PRIO map.": "Ярлык приоритета с цветной точкой. Цвет = смысл (high красный, med янтарный, low серый) из карты PRIO темы.",
  "Show a task's priority on a card and in the sheet. The only place where colour carries the meaning of priority.": "Показать приоритет задачи в карточке и в листе. Единственное место, где цвет несёт смысл приоритета.",
  "Priorities": "Приоритеты",
  "An author byline with an optional time. People are monochrome; the only coloured exception is an agent (purple + a ◆ marker), set with kind=\"agent\". This is the kit's agent tag.": "Подпись автора с необязательным временем. Люди монохромные; единственное цветное исключение - агент (фиолетовый + маркер ◆), задаётся через kind=\"agent\". Это агент-тег кита.",
  "Who created or changed a task, and when. In the activity feed, on a card, in the details.": "Кто создал/изменил задачу и когда. В ленте активности, в карточке, в деталях.",
  [`import { Author } from '@rukin/ui';

<Author name="Anya" when="2 h ago" />
<Author name="Agent" kind="agent" when="just now" />`]: `import { Author } from '@rukin/ui';

<Author name="Аня" when="2 ч назад" />
<Author name="Агент" kind="agent" when="только что" />`,
  "Authors": "Авторы",
  "2 h ago": "2 ч назад",
  "yesterday": "вчера",
  "just now": "только что",
  "system": "система",
  "A container surface. By default it is the tasks canon (card background, md radius, soft shadow / hairline in the dark theme). Two opt-in layers: accentBar (a priority bar on the left) and glass (the gym glassmorphism layer from the optional token set).": "Поверхность-контейнер. По умолчанию - канон tasks (фон card, радиус md, мягкая тень / хайрлайн в тёмной). Два опт-ин слоя: accentBar (левая полоса приоритета) и glass (glassmorphism-слой gym из опционального токен-набора).",
  "A wrapper for any entity card. accentBar - when you need a visual priority accent on the left. glass - the gym aesthetic only; the tasks canon does without it.": "Обёртка для любой карточки-сущности. accentBar - когда нужен визуальный акцент приоритета слева. glass - только gym-эстетика, канон tasks без него.",
  [`import { Card } from '@rukin/ui';

<Card>Plain card</Card>
<Card accentBar={C.accent}>With a priority bar</Card>
<Card glass="card">The gym glass layer</Card>`]: `import { Card } from '@rukin/ui';

<Card>Простая карточка</Card>
<Card accentBar={C.accent}>С полосой приоритета</Card>
<Card glass="card">Стеклянный слой gym</Card>`,
  "Layers": "Слои",
  "Plain": "Простая",
  "canonical surface": "канон-поверхность",
  "priority bar on the left": "полоса приоритета слева",
  "optional gym layer": "опц. gym-слой",
  "A mutually exclusive choice: real input type=radio elements behind a custom circle with a dot. RadioGroup ties the set together with one name (native arrow-key navigation + screen reader), Radio is a single option. States: unchecked / checked / disabled. Works in both themes.": "Взаимоисключающий выбор: реальные input type=radio за кастомным кружком с точкой. RadioGroup связывает набор одним name (нативная навигация стрелками + скринридер), Radio - одиночная опция. Состояния: unchecked / checked / disabled. Обе темы.",
  "Exactly one option from a set: priority, type, mode. For multiple selection - Checkbox; for an on/off setting - Switch.": "Ровно один вариант из набора: приоритет, тип, режим. Для множественного выбора - Checkbox; для настройки вкл/выкл - Switch.",
  [`import { RadioGroup } from '@rukin/ui';

const [val, setVal] = useState('med');

<RadioGroup label="Priority" value={val} onChange={setVal}
  options={[
    { value: 'high', label: 'High' },
    { value: 'med',  label: 'Medium' },
    { value: 'low',  label: 'Low' },
  ]} />`]: `import { RadioGroup } from '@rukin/ui';

const [val, setVal] = useState('med');

<RadioGroup label="Приоритет" value={val} onChange={setVal}
  options={[
    { value: 'high', label: 'Высокий' },
    { value: 'med',  label: 'Средний' },
    { value: 'low',  label: 'Низкий' },
  ]} />`,
  "Live selection (arrow keys work)": "Живой выбор (стрелки работают)",
  "Priority": "Приоритет",
  "High": "Высокий",
  "Medium": "Средний",
  "Low": "Низкий",
  "In a row + a disabled option": "В ряд + disabled-опция",
  "An on/off setting toggle: a pill track + an animated sliding thumb. Semantics - a setting that takes effect immediately, not ticking an item. Under the hood it is an input type=checkbox role=switch (keyboard + screen reader). States: on / off / disabled, in both themes.": "Тумблер настройки вкл/выкл: пилюля-трек + скользящий кружок с анимацией. Семантика - настройка с мгновенным эффектом, не отметка пункта. Под капотом input type=checkbox role=switch (клавиатура + скринридер). Состояния on / off / disabled, обе темы.",
  "Toggle a setting: notifications, dark theme, autosave. For ticking a task or choosing from a set - Checkbox.": "Переключить настройку: уведомления, тёмная тема, автосохранение. Для отметки задачи/выбора из набора - Checkbox.",
  [`import { Switch } from '@rukin/ui';

const [on, setOn] = useState(true);

<Switch label="Push notifications" checked={on} onChange={setOn} />`]: `import { Switch } from '@rukin/ui';

const [on, setOn] = useState(true);

<Switch label="Пуш-уведомления" checked={on} onChange={setOn} />`,
  "Live settings": "Живые настройки",
  "Push notifications": "Пуш-уведомления",
  "Morning digest": "Утренний дайджест",
  "A dropdown select: a trigger button + a floating list of options. Keyboard (arrow keys/Enter/Escape), close on outside click, hover highlight. Options are an array of { value, label }. The multiple prop turns on multi-select: value is an array, a click toggles an item (the list stays open), and the selected items get a tick and show as tags in the trigger. States: closed / open / disabled. Works in both themes.": "Выпадающий список выбора: кнопка-триггер + плавающий список опций. Клавиатура (стрелки/Enter/Escape), закрытие по клику вне, подсветка ховера. Опции - массив { value, label }. Проп multiple включает мультивыбор: value - массив, клик тоглит пункт (список не закрывается), выбранные помечаются галкой и показываются тегами в триггере. Состояния: закрыт / открыт / disabled. Обе темы.",
  "Picking one of many when there are more options than is comfortable to show as Radio/Chip: author, category, status, city. Multi-select - for a set of values: tags, participants, filters.": "Выбор одного из многих, когда вариантов больше, чем удобно показать как Radio/Chip: автор, категория, статус, город. Мультивыбор - для набора значений: теги, участники, фильтры.",
  [`import { Select } from '@rukin/ui';

const [tag, setTag] = useState('docs');

<Select value={tag} onChange={setTag}
  options={[
    { value: 'docs',   label: 'Documents' },
    { value: 'buy',    label: 'Shopping' },
    { value: 'family', label: 'Family' },
  ]} />

// multi-select:
const [cats, setCats] = useState(['docs', 'family']);
<Select multiple value={cats} onChange={setCats} options={...} />`]: `import { Select } from '@rukin/ui';

const [tag, setTag] = useState('docs');

<Select value={tag} onChange={setTag}
  options={[
    { value: 'docs',   label: 'Документы' },
    { value: 'buy',    label: 'Покупки' },
    { value: 'family', label: 'Семья' },
  ]} />

// мультивыбор:
const [cats, setCats] = useState(['docs', 'family']);
<Select multiple value={cats} onChange={setCats} options={...} />`,
  "Family": "Семья",
  "Sport": "Спорт",
  "Who is the assignee?": "Кто исполнитель?",
  "Multi-select (multiple)": "Мультивыбор (multiple)",
  "Choose categories…": "Выбери категории…",
  "Work": "Работа",
  "A tab switcher: a tab bar with an accent underline indicator on the active tab. Controlled (value + onChange) or uncontrolled (defaultValue). Tabs are real buttons with role=tab, navigated with the arrow keys. Works in both themes.": "Переключатель вкладок: таб-бар с активным акцентным индикатором-подчёркиванием. Контролируемый (value + onChange) или неконтролируемый (defaultValue). Табы - реальные кнопки role=tab, навигация стрелками. Обе темы.",
  "Sections of one screen: Open/Completed, New/Postponed, settings tabs. For a set of filters - Chip.": "Разделы одного экрана: Открытые/Готовые, Новое/Отложенные, вкладки настроек. Для фильтров-множества - Chip.",
  [`import { Tabs } from '@rukin/ui';

const [tab, setTab] = useState('open');

<Tabs value={tab} onChange={setTab}
  items={[
    { value: 'open', label: 'Open' },
    { value: 'done', label: 'Completed' },
    { value: 'all',  label: 'All' },
  ]} />`]: `import { Tabs } from '@rukin/ui';

const [tab, setTab] = useState('open');

<Tabs value={tab} onChange={setTab}
  items={[
    { value: 'open', label: 'Открытые' },
    { value: 'done', label: 'Готовые' },
    { value: 'all',  label: 'Все' },
  ]} />`,
  "Controlled (arrow keys work)": "Контролируемые (стрелки работают)",
  "Open items": "Открытые",
  "Archive": "Архив",
  "Active tab:": "Активная вкладка:",
  "An “action done” snackbar pop-up: it appears at the bottom, stays for a few seconds and slides away by itself. An optional action button (for example “Undo”) cancels the timer. It is shown through a provider: wrap the app in <ToastProvider> once and call useToast().show(...) from anywhere. Tones: default / success / error - the colour comes from the theme tokens.": "Всплывашка-снекбар «сделано действие»: появляется снизу, живёт несколько секунд и сама уезжает. Необязательная кнопка действия (например «Отменить») отменяет таймер. Показывается через провайдер: оберни приложение в <ToastProvider> один раз и зови useToast().show(...) откуда угодно. Тона: default / success / error - цвет из токенов темы.",
  "Confirm a destructive but undoable action (deleted/moved/archived) with a chance to undo it. For a persistent notification in a list - Notification; for an important block in the page flow - Alert.": "Подтвердить необратимое-но-отменяемое действие (удалил/переместил/архивировал) с шансом откатить. Для стойкого уведомления в списке - Notification; для важного блока в потоке - Alert.",
  [`import { ToastProvider, useToast } from '@rukin/ui';

// once, around the app:
<ToastProvider>{app}</ToastProvider>

// anywhere inside:
const { show } = useToast();
show('Task deleted.', { actionLabel: 'Undo', onAction: undo });
show('Saved.', { tone: 'success' });`]: `import { ToastProvider, useToast } from '@rukin/ui';

// один раз вокруг приложения:
<ToastProvider>{app}</ToastProvider>

// где угодно внутри:
const { show } = useToast();
show('Задача удалена.', { actionLabel: 'Отменить', onAction: undo });
show('Сохранено.', { tone: 'success' });`,
  "Press - the toast slides in from the bottom": "Нажми - тост выедет снизу",
  "Action done.": "Сделано действие.",
  "Show toast": "Показать тост",
  "Task deleted.": "Задача удалена.",
  "Undo": "Отменить",
  "Restored.": "Возвращено.",
  "With an Undo button": "С кнопкой Undo",
  "Tones": "Тона",
  "Done.": "Готово.",
  "Couldn't save.": "Не удалось сохранить.",
  "A static notice block in the page flow (not an overlay). Four tones: info (accent), success (green), warning (amber), error (red) - all colours come from tokens, with a soft fill, a thin border in the same tone and an icon on the left of the first line (there is no coloured stripe on the left: on a rounded block it read as a heavy arc). An optional × button dismisses it.": "Статичный блок-уведомление в потоке страницы (не оверлей). Четыре тона: info (акцент), success (зелёный), warning (янтарный), error (красный) - все цвета из токенов, мягкая заливка, тонкая рамка в тон и иконка слева на первой строке (цветной полосы слева нет: на скруглённом блоке она читалась тяжёлой дугой). Необязательная кнопка × закрывает.",
  "Show status or context right where it applies: a hint on a form, the result of an operation, a deadline warning, a block-level validation error. For a brief pop-up message use Toast; for a modal decision use Modal.": "Показать статус/контекст прямо на месте: подсказка на форме, результат операции, предупреждение о сроке, ошибка валидации блока. Для мгновенного всплывающего - Toast; для модального решения - Modal.",
  [`import { Alert } from '@rukin/ui';

<Alert tone="info" title="Heads up">The meeting has moved to 15.09.</Alert>
<Alert tone="success">Documents sent.</Alert>
<Alert tone="warning" title="Deadline approaching">2 days left.</Alert>
<Alert tone="error" title="Error" onClose={dismiss}>The date is in the past.</Alert>`]: `import { Alert } from '@rukin/ui';

<Alert tone="info" title="К сведению">Встреча перенесена на 15.09.</Alert>
<Alert tone="success">Документы отправлены.</Alert>
<Alert tone="warning" title="Скоро дедлайн">Осталось 2 дня.</Alert>
<Alert tone="error" title="Ошибка" onClose={dismiss}>Дата в прошлом.</Alert>`,
  "Heads up": "К сведению",
  "The meeting with the contractor is set for 15.09 at 10:00.": "Встреча с подрядчиком назначена на 15.09, в 10:00.",
  "Sent": "Отправлено",
  "Documents sent, awaiting confirmation.": "Документы ушли, ждём подтверждение.",
  "Deadline approaching": "Скоро дедлайн",
  "2 days left to submit.": "До подачи осталось 2 дня.",
  "Validation error": "Ошибка валидации",
  "The date cannot be in the past.": "Дата не может быть в прошлом.",
  "With a close button": "С кнопкой закрытия",
  "Dismissible": "Закрываемый",
  "Press × on the right to dismiss this block.": "Нажми × справа, чтобы убрать этот блок.",
  "Restore block": "Вернуть блок",
  "A short hint next to its trigger, shown on hover or focus. The placement prop sets the side (top / bottom / left / right); it appears after a delay and hides on pointer leave / blur / Escape. The trigger gets aria-describedby. On touch devices (no hover) it appears on focus - a tap on a focusable element.": "Короткая подсказка рядом с триггером по наведению или фокусу. Сторона задаётся пропом placement (top / bottom / left / right), появление с задержкой, скрытие по уходу курсора / потере фокуса / Escape. Триггер получает aria-describedby. На тач-устройствах (нет ховера) всплывает по фокусу - тапу на фокусируемый элемент.",
  "Explain an icon button or truncated text with a short phrase. For rich or important content use Popover - a tooltip is only for short labels.": "Пояснить иконку-кнопку или ужатый текст короткой фразой. Для богатого/важного содержимого бери Popover - тултип только для коротких подписей.",
  [`import { Button, Icon, Tooltip } from '@rukin/ui';

<Tooltip content="Move to archive" placement="top">
  <Button variant="icon" tone="muted" title="Archive"><Icon name="download" size={18} /></Button>
</Tooltip>`]: `import { Button, Icon, Tooltip } from '@rukin/ui';

<Tooltip content="Отправить в архив" placement="top">
  <Button variant="icon" tone="muted" title="В архив"><Icon name="download" size={18} /></Button>
</Tooltip>`,
  "Hover / focus (Tab)": "Наведи / сфокусируй (Tab)",
  "Above": "Сверху",
  "Below": "Снизу",
  "On the left": "Слева",
  "On the right": "Справа",
  "On an icon": "На иконке",
  "Move to archive": "Отправить в архив",
  "To archive": "В архив",
  "A notification card for lists (larger than a toast, persistent). Slots: icon/avatar, title, text, time, actions and × to dismiss. read=false (unread, the default) - an accent dot + a soft fill; read - a regular surface. A stack is a column with a gap.": "Карточка-уведомление для списка (крупнее тоста, стойкая). Слоты: иконка/аватар, заголовок, текст, время, действия и × закрыть. read=false (по умолчанию непрочитано) - акцентная точка + мягкая заливка; read - обычная поверхность. Стек - колонка с гэпом.",
  "A feed of notifications or events: a new message, an assigned task, a reminder. For a brief “done” use Toast; for a static context block use Alert.": "Лента уведомлений/событий: новое сообщение, назначена задача, напоминание. Мгновенное «сделано» - Toast; статичный контекст-блок - Alert.",
  [`import { Notification, Button } from '@rukin/ui';

<Notification title="Task assigned" time="5 min ago" icon={<Bell/>}
  actions={<Button variant="secondary" onClick={open}>Open</Button>}
  onClose={dismiss}>
  Renew the lease - this one is yours.
</Notification>

<Notification title="Already read" time="yesterday" read>All good.</Notification>`]: `import { Notification, Button } from '@rukin/ui';

<Notification title="Назначена задача" time="5 мин назад" icon={<Bell/>}
  actions={<Button variant="secondary" onClick={open}>Открыть</Button>}
  onClose={dismiss}>
  Продлить аренду - на тебе.
</Notification>

<Notification title="Прочитанное" time="вчера" read>Всё ок.</Notification>`,
  "Stack (unread / read)": "Стек (непрочитанное / прочитанное)",
  "Task assigned": "Назначена задача",
  "5 min ago": "5 мин назад",
  "Open": "Открыть",
  "“Renew the flat lease” is now assigned to you.": "«Продлить аренду квартиры» теперь на тебе.",
  "Reminder": "Напоминание",
  "1 h ago": "1 ч назад",
  "Team call tomorrow at 9:30.": "Завтра в 9:30 созвон с командой.",
  "Digest sent": "Дайджест отправлен",
  "Three ideas for the weekend - take a look when you have a minute.": "Три идеи на выходные - посмотри когда будет минута.",
  "Restore notifications": "Вернуть уведомления",
  "A centred placeholder for “nothing here yet” screens: an illustration/icon slot (with a built-in fallback), a title, a description and an optional action button. Supporting text is muted.": "Центрированный плейсхолдер для экранов «пока пусто»: слот иллюстрации/иконки (есть заглушка), заголовок, подпись и необязательная кнопка действия. Приглушённый вспомогательный текст.",
  "A list with no data: no tasks, an empty search, a clear inbox. It shows what to do next instead of a bare screen.": "Список без данных: нет задач, пустой поиск, чистый инбокс. Даёт понять что делать дальше вместо голого экрана.",
  [`import { EmptyState, Button } from '@rukin/ui';

<EmptyState
  title="No tasks yet"
  description="Add your first one and it will show up here."
  action={<Button variant="primary" onClick={add}>Add task</Button>}
/>`]: `import { EmptyState, Button } from '@rukin/ui';

<EmptyState
  title="Пока нет задач"
  description="Добавь первую - и она появится здесь."
  action={<Button variant="primary" onClick={add}>Добавить задачу</Button>}
/>`,
  "Empty list": "Пустой список",
  "No tasks yet": "Пока нет задач",
  "Add your first task and it will show up in this list.": "Добавь первую задачу - и она появится в этом списке.",
  "Added.": "Добавлено.",
  "Add task": "Добавить задачу",
  "A centred modal with a backdrop: title, content, a footer with buttons, a close button. Closes on Esc, a backdrop click and ×. While open it locks page scroll and traps focus inside (Tab cycles), and on close it returns focus to the trigger. ConfirmDialog is a thin wrapper: title + message + Cancel/Confirm; the danger variant colours the button red from the priority token.": "Модалка по центру с подложкой: заголовок, контент, футер с кнопками, крестик. Закрывается по Esc, клику по фону и ×. Пока открыта - блокирует скролл страницы и держит фокус внутри (Tab по кругу), на закрытии возвращает фокус триггеру. ConfirmDialog - тонкая обёртка: заголовок + сообщение + Отмена/Подтвердить, вариант danger красит кнопку в красный из токена приоритета.",
  "When a decision or input is worth interrupting the flow for: confirming a deletion, a form in an overlay, an important message. For a non-blocking notice use Alert/Toast; for entity details in a bottom sheet use DetailSheet.": "Требуется решение или ввод, ради которого нужно прервать поток: подтвердить удаление, форма в оверлее, важное сообщение. Для необрывающего уведомления - Alert/Toast; для деталей сущности снизу - DetailSheet.",
  [`import { Modal, ConfirmDialog, Button } from '@rukin/ui';

<Modal open={open} onClose={close} title="Title"
  footer={<Button variant="primary" fullWidth onClick={close}>OK</Button>}>
  Modal content.
</Modal>

<ConfirmDialog open={ask} onClose={close} onConfirm={remove}
  title="Delete task?" message="This cannot be undone."
  confirmLabel="Delete" danger />`]: `import { Modal, ConfirmDialog, Button } from '@rukin/ui';

<Modal open={open} onClose={close} title="Заголовок"
  footer={<Button variant="primary" fullWidth onClick={close}>Ок</Button>}>
  Контент модалки.
</Modal>

<ConfirmDialog open={ask} onClose={close} onConfirm={remove}
  title="Удалить задачу?" message="Это действие необратимо."
  confirmLabel="Удалить" danger />`,
  "Open it": "Открой",
  "Open modal": "Открыть модалку",
  "Confirmation": "Подтверждение",
  "Destructive action": "Опасное действие",
  "Task details": "Детали задачи",
  "Save": "Сохранить",
  "Any content can go here - a form, text, nested components. Esc, a backdrop click or × closes it. Focus is trapped inside: Tab through the buttons.": "Здесь может быть любой контент - форма, текст, вложенные компоненты. Esc, клик по фону или × закрывают. Фокус заперт внутри: пройди по кнопкам через Tab.",
  "Confirmed.": "Подтверждено.",
  "Mark as done?": "Отметить как готовое?",
  "The task will move to the “Done” section.": "Задача переедет в раздел «Готово».",
  "Mark": "Отметить",
  "Delete task?": "Удалить задачу?",
  "This cannot be undone - there is no way to restore the task.": "Это действие необратимо - восстановить будет нельзя.",
  "Delete": "Удалить",
  "Build the UI-Kit": "Собрать UI-Kit",
  "Renew the lease": "Продлить аренду",
  "Invite guests": "Позвать гостей",
  "English B2": "Английский B2",
  "A data table: columns are defined by an array of { key, title, align, render }, rows are objects. Header, zebra stripes, hairline dividers, row hover, per-column alignment. Sorting on header click (internal - the table reorders the rows itself, or external via sort + onSortChange). On a narrow screen the container scrolls horizontally.": "Таблица данных: колонки задаются массивом { key, title, align, render }, строки - объекты. Шапка, зебра-полосы, hairline-разделители, hover строки, выравнивание по колонке. Сортировка по клику на заголовок (внутренняя - таблица сама переставляет строки, или внешняя через sort + onSortChange). На узком экране контейнер скроллится по горизонтали.",
  "A list of records with several fields that people need to compare column by column. For standalone entity cards use Card/CardGrid.": "Список записей с несколькими полями, который надо сравнивать глазами по столбцам. Для одиночных карточек-сущностей - Card/CardGrid.",
  [`import { Table } from '@rukin/ui';

<Table
  rows={rows}
  columns={[
    { key: 'name', title: 'Task', sortable: true },
    { key: 'author', title: 'Author' },
    { key: 'done', title: 'Done', align: 'right', sortable: true,
      render: (r) => \`\${r.done}%\` },
  ]}
/>`]: `import { Table } from '@rukin/ui';

<Table
  rows={rows}
  columns={[
    { key: 'name', title: 'Задача', sortable: true },
    { key: 'author', title: 'Автор' },
    { key: 'done', title: 'Готово', align: 'right', sortable: true,
      render: (r) => \`\${r.done}%\` },
  ]}
/>`,
  "Sortable (click “Task” / “Done”)": "Сортируемая (клик по «Задача» / «Готово»)",
  "Task": "Задача",
  "Author": "Автор",
  "Pagination: page numbers + previous/next buttons, an ellipsis for long ranges, the active page in the accent colour, prev/next dimmed at the ends. Controlled: current (from 1) + total (number of pages) + onChange. When the numbers do not fit the width, the row collapses on its own into “previous, 4 / 20, next” (compact=\"auto\" by default); compact always uses the short view, compact={false} turns it off.": "Пагинация: номера страниц + кнопки назад/вперёд, многоточие для длинных диапазонов, активная страница акцентом, prev/next гаснут на краях. Контролируемая: current (с 1) + total (число страниц) + onChange. Когда номера не помещаются в ширину, ряд сам сворачивается в «назад, 4 / 20, вперёд» (compact=\"auto\" по умолчанию); compact включает короткий вид всегда, compact={false} отключает.",
  "A list or table split into pages, when infinite scroll doesn't fit. For “N more” without page numbers use a plain “Load more” button.": "Разбитый на страницы список/таблица, когда бесконечный скролл не подходит. Для «ещё N» без номеров - обычная кнопка «Загрузить ещё».",
  [`import { Pagination } from '@rukin/ui';

const [page, setPage] = useState(1);

<Pagination current={page} total={20} onChange={setPage} />

// a narrow row collapses into “‹ 4 / 20 ›” on its own; compact always turns this on
<Pagination current={page} total={20} onChange={setPage} compact />`]: `import { Pagination } from '@rukin/ui';

const [page, setPage] = useState(1);

<Pagination current={page} total={20} onChange={setPage} />

// узкий ряд сам сворачивается в «‹ 4 / 20 ›»; compact включает это всегда
<Pagination current={page} total={20} onChange={setPage} compact />`,
  "Long range (20 pages)": "Длинный диапазон (20 страниц)",
  "Page": "Страница",
  "of 20": "из 20",
  "Short (no ellipsis)": "Короткий (без многоточия)",
  "Compact (compact prop)": "Компактный (compact)",
  "Slide 1": "Слайд 1",
  "Slide 2": "Слайд 2",
  "Slide 3": "Слайд 3",
  "Slide 4": "Слайд 4",
  "An image carousel: a horizontal slider showing one slide at a time, swipe with a finger or mouse (pointer events, imperative transform as in DetailSheet), previous/next arrows, indicator dots at the bottom, snapping to slides. When focused - keyboard arrow keys. Slides come from items (images {src, alt}) or slides (any ReactNode[]).": "Карусель картинок: горизонтальный слайдер по одному кадру, свайп пальцем/мышью (pointer, imperative-transform как в DetailSheet), стрелки назад/вперёд, точки-индикаторы снизу, снап по слайдам. При фокусе - стрелки клавиатуры. Слайды через items (картинки {src, alt}) или slides (любой ReactNode[]).",
  "An image gallery, onboarding steps, a preview in a detail card. For a long feed-like list use plain horizontal scroll.": "Галерея изображений, онбординг-шаги, превью в карточке-детали. Для длинного списка-ленты - обычный горизонтальный скролл.",
  [`import { Carousel } from '@rukin/ui';

<Carousel items={[
  { src: '/a.jpg', alt: 'A' },
  { src: '/b.jpg', alt: 'B' },
]} />

// or custom slides:
<Carousel slides={[<Slide1/>, <Slide2/>]} height={260} />`]: `import { Carousel } from '@rukin/ui';

<Carousel items={[
  { src: '/a.jpg', alt: 'A' },
  { src: '/b.jpg', alt: 'B' },
]} />

// или произвольные слайды:
<Carousel slides={[<Slide1/>, <Slide2/>]} height={260} />`,
  "Swipe / arrows / dots (focus + ← →)": "Свайп / стрелки / точки (фокус + ← →)",
  "Collapsible sections (disclosures): a header trigger reveals the content, the chevron rotates and the height animates (grid-rows 0fr->1fr, no measuring). Mode single (one open at a time, the default) or multiple (several at once). Controlled via openIds + onOpenChange.": "Сворачивающиеся секции (спойлеры): заголовок-триггер раскрывает контент, шеврон поворачивается, высота анимируется (grid-rows 0fr->1fr, без замера). Режим single (открытая одна, по умолчанию) или multiple (несколько сразу). Контролируемо через openIds + onOpenChange.",
  "FAQs, long text with sections, details on demand. For navigation between peer screens use Tabs.": "FAQ, длинный текст с разделами, детали под спрос. Для навигации между равноправными экранами - Tabs.",
  [`import { Accordion } from '@rukin/ui';

<Accordion
  mode="single"
  items={[
    { id: 'a', title: 'Question 1', content: 'Answer 1' },
    { id: 'b', title: 'Question 2', content: 'Answer 2' },
  ]}
/>`]: `import { Accordion } from '@rukin/ui';

<Accordion
  mode="single"
  items={[
    { id: 'a', title: 'Вопрос 1', content: 'Ответ 1' },
    { id: 'b', title: 'Вопрос 2', content: 'Ответ 2' },
  ]}
/>`,
  "Single (one open)": "Single (открыта одна)",
  "What is the UI-Kit?": "Что такое UI-Kit?",
  "A single source of tokens and components: change it in one place and it changes everywhere.": "Единый источник токенов и компонентов: поменял в одном месте - поехало везде.",
  "Why centralise?": "Зачем централизация?",
  "So that pages don't reinvent the button and the card every time.": "Чтобы страницы не изобретали кнопку и карточку заново каждый раз.",
  "Disabled section": "Отключённая секция",
  "You can't get in here.": "Сюда не попасть.",
  "Multiple (several at once)": "Multiple (несколько сразу)",
  "First": "Первая",
  "Expanded.": "Раскрыта.",
  "Second": "Вторая",
  "Also expanded.": "Тоже раскрыта.",
  "Third": "Третья",
  "Collapsed.": "Закрыта.",
  "A range slider: track + fill + thumb. Drag (pointer, touch), click on the track, keyboard (← → one step, PageUp/Down x10, Home/End to the ends). min/max/step, an optional value label, disabled. The range prop gives two thumbs (min and max) with the fill between them - each drags independently and can't pass the other, and value is a [min, max] pair. role=slider + aria-value* for screen readers.": "Ползунок диапазона: трек + заполнение + ручка. Drag (pointer, touch), клик по треку, клавиатура (← → шаг, PageUp/Down x10, Home/End в края). min/max/step, опц. подпись значения, disabled. Проп range даёт две ручки (мин и макс) с заполнением между ними - каждая тащится независимо и не перескакивает другую, value - пара [min, max]. role=slider + aria-value* для скринридеров.",
  "Picking a value from a continuous or stepped range: volume, brightness. range is for “from-to” values: price, date or weight in a filter. For discrete options use Radio/Select.": "Выбор из непрерывного/шагового диапазона: громкость, яркость. range - для «от-до»: цена, дата, вес фильтра. Для дискретных вариантов - Radio/Select.",
  [`import { Slider } from '@rukin/ui';

const [v, setV] = useState(40);
<Slider value={v} onChange={setV} min={0} max={100} step={5} showValue />

// range (two thumbs):
const [price, setPrice] = useState([200, 700]);
<Slider range value={price} onChange={setPrice} min={0} max={1000} step={50} showValue />`]: `import { Slider } from '@rukin/ui';

const [v, setV] = useState(40);
<Slider value={v} onChange={setV} min={0} max={100} step={5} showValue />

// диапазон (две ручки):
const [price, setPrice] = useState([200, 700]);
<Slider range value={price} onChange={setPrice} min={0} max={1000} step={50} showValue />`,
  "With a value label": "С подписью значения",
  "Volume": "Громкость",
  "Value:": "Значение:",
  "Range (range prop, two thumbs)": "Диапазон (range, две ручки)",
  "Price": "Цена",
  "From": "От",
  "to": "до",
  "Uncontrolled / disabled": "Неуправляемый / disabled",
  "A counter badge or an indicator dot: a small pill with a number or a bare dot. Tones default / accent / success / warning / error come from tokens, the dot variant has no number, and max caps the count (99+). It can stand on its own or be pinned to a corner of its child element (placement).": "Бейдж-счётчик или точка-индикатор: маленький овал с числом или голая точка. Тона default / accent / success / warning / error из токенов, вариант dot без числа, cap через max (99+). Может стоять сам по себе или крепиться в угол дочернего элемента (placement).",
  "An unread counter on an icon, the number of items in a filter, a “something new” status dot. For a status spelled out in words use Pill/Tag.": "Счётчик непрочитанных на иконке, число элементов в фильтре, статус-точка «есть новое». Для развёрнутого статуса словом - Pill/Tag.",
  [`import { Badge } from '@rukin/ui';

<Badge count={5} tone="accent" />
<Badge dot tone="error" />

// in the corner of an icon:
<Badge count={12} tone="error"><Icon name="bell" size={26} /></Badge>`]: `import { Badge } from '@rukin/ui';

<Badge count={5} tone="accent" />
<Badge dot tone="error" />

// в углу иконки:
<Badge count={12} tone="error"><Icon name="bell" size={26} /></Badge>`,
  "Standalone badges (tones)": "Отдельные бейджи (тона)",
  "Indicator dots": "Точки-индикаторы",
  "In the corner of an element": "В углу элемента",
  "A loading placeholder with a shimmer: variants text (a line, or several via lines), circle (avatar), rect (an image or card block). The base and highlight colours come from the theme, so it reads well in both. It is decorative (aria-hidden); keep the block itself in a role=status container while loading.": "Плейсхолдер загрузки с shimmer-переливом: варианты text (строка, несколько через lines), circle (аватар), rect (блок картинки/карточки). Цвет базы и блика из темы - читается в обеих. Декоративен (aria-hidden), сам блок держи в контейнере role=status пока грузится.",
  "A content skeleton while data is on its way - instead of a full-page spinner. When the duration is unknown and there is no percentage, pair it with Progress indeterminate.": "Каркас контента, пока данные едут - вместо спиннера на всю страницу. Когда неизвестна длительность и нет процента - вместе с ним Progress indeterminate.",
  "Placeholder card": "Карточка-заглушка",
  "Image block": "Блок изображения",
  "Progress: a linear bar (value 0-100) fills with the accent colour; without value (or with indeterminate) it runs a loop, for when the total is unknown. Spinner is a rotating accent ring for inline “loading”. The bar has role=progressbar with aria-value*, the spinner has role=status.": "Прогресс: линейный бар (value 0-100) заполняется акцентом; без value (или indeterminate) - бегущая петля, когда объём неизвестен. Spinner - вращающееся акцентное кольцо для inline-«загрузки». Бар = role=progressbar с aria-value*, спиннер = role=status.",
  "Determinate progress (a file upload, step N of M) - a bar with value. An indeterminate wait - an indeterminate bar or Spinner. For a content skeleton use Skeleton.": "Определённый прогресс (загрузка файла, шаг N из M) - бар с value. Неопределённое ожидание - indeterminate-бар или Spinner. Каркас контента - Skeleton.",
  "Determinate": "Определённый",
  "Indeterminate": "Неопределённый",
  "Spinner (sizes)": "Spinner (размеры)",
  "A single family of outline icons: one 24x24 grid, a currentColor stroke, rounded caps, a weight of ~1.8 - the same language as the tiles in the hub and gym. One Icon component, with the glyph chosen by the name prop; size (px), color and strokeWidth are the only controls. The default colour is currentColor, so an icon inherits the text colour of its container (buttons, links, tone blocks).": "Единое семейство контурных иконок: одна сетка 24x24, обводка currentColor, скруглённые концы, толщина ~1.8 - тот же язык, что в плитках хаба и gym. Один компонент Icon, глиф выбирается пропом name; size (px), color и strokeWidth - единственные ручки. Цвет по умолчанию currentColor, поэтому иконка наследует цвет текста контейнера (кнопки, ссылки, тон-блоки).",
  "Anywhere a glyph is needed: in a button (leftIcon/rightIcon), next to a field, in the Alert tone icon, the Select/Accordion chevron, the Carousel arrows, the close button. Don't draw SVG by hand - use Icon; if a glyph is missing, add it to the map in Icon.tsx rather than inlining it.": "Везде, где нужен значок: в кнопке (leftIcon/rightIcon), рядом с полем, в тон-иконке Alert, шевроне Select/Accordion, стрелках Carousel, крестике закрытия. Не рисуй SVG руками - бери Icon; если глифа нет, добавь его в карту в Icon.tsx, а не инлайном.",
  [`import { Icon } from '@rukin/ui';

<Icon name="search" />
<Icon name="bell" size={24} />
<Icon name="trash" color={C.body} strokeWidth={2} />

// inside a button (inherits the text colour):
<Button variant="primary" leftIcon={<Icon name="plus" size={16} />}>Add</Button>`]: `import { Icon } from '@rukin/ui';

<Icon name="search" />
<Icon name="bell" size={24} />
<Icon name="trash" color={C.body} strokeWidth={2} />

// внутри кнопки (наследует цвет текста):
<Button variant="primary" leftIcon={<Icon name="plus" size={16} />}>Добавить</Button>`,
  "All icons ({0})": "Все иконки ({0})",
  "Aliases for the same glyphs: close = x, pencil = edit.": "Вторые имена тех же рисунков: close = x, pencil = edit.",
  "Sizes and colour": "Размеры и цвет",
  [`Gather documents for the meeting:
- lease agreement
- receipts for 6 months`]: `Собрать документы к встрече:
- договор аренды
- квитанции за 6 месяцев`,
  "A multi-line field - the multi-line sibling of Input with the same visual language (border/radius/focus ring/error/disabled). On top of Input: rows (height in lines), autoResize (grows with the content, no inner scroll), maxLength + showCount (a live n/max counter under the field).": "Многострочное поле - многострочный брат Input с тем же визуальным языком (рамка/радиус/фокус-кольцо/ошибка/disabled). Сверх Input: rows (высота в строках), autoResize (растёт под контент без внутреннего скролла), maxLength + showCount (живой счётчик n/max под полем).",
  "Long text: a task description, a note, a comment. For a single line use Input. Use autoResize when you don't want inner scroll, and showCount when there is a character limit.": "Длинный текст: описание задачи, заметка, комментарий. Для одной строки - Input. autoResize - когда не хочется скролла внутри; showCount - когда есть лимит символов.",
  [`import { Textarea } from '@rukin/ui';

const [v, setV] = useState('');

<Textarea label="Description" value={v} onChange={setV} rows={4}
          hint="What exactly needs to be done" />
<Textarea label="Note" autoResize maxLength={280} showCount
          value={note} onChange={setNote} />`]: `import { Textarea } from '@rukin/ui';

const [v, setV] = useState('');

<Textarea label="Описание" value={v} onChange={setV} rows={4}
          hint="Что именно нужно сделать" />
<Textarea label="Заметка" autoResize maxLength={280} showCount
          value={note} onChange={setNote} />`,
  "Live input + counter": "Живой ввод + счётчик",
  "Note (autoResize + counter)": "Заметка (autoResize + счётчик)",
  "Keep typing - the field grows with the text…": "Пиши - поле растёт под текст…",
  "too short": "слишком коротко",
  "Add more detail (min. 20 characters)": "Опиши подробнее (мин. 20 символов)",
  "Buy a gift": "Купить подарок",
  "Clear the inbox": "Разобрать почту",
  "A search field in the Input language: a magnifier on the left (Icon search) and a clear button on the right that appears only when there is text. Typing fires onChange; Enter or a tap on the magnifier fires onSearch with the current value; × clears the field and returns focus to it.": "Поле поиска в языке Input: слева лупа (Icon search), справа крестик очистки, который появляется только при наличии текста. Ввод шлёт onChange; Enter или тап по лупе - onSearch с текущим значением; × очищает поле и возвращает фокус.",
  "Live search or filtering of a list. For plain input use Input; for picking from preset options with filtering use Combobox.": "Живой поиск/фильтр по списку. Для обычного ввода - Input; для выбора из готовых опций с фильтром - Combobox.",
  [`import { SearchInput } from '@rukin/ui';

const [q, setQ] = useState('');

<SearchInput value={q} onChange={setQ}
  onSearch={(v) => runSearch(v)} placeholder="Search tasks…" />`]: `import { SearchInput } from '@rukin/ui';

const [q, setQ] = useState('');

<SearchInput value={q} onChange={setQ}
  onSearch={(v) => runSearch(v)} placeholder="Поиск задач…" />`,
  "Live filter": "Живой фильтр",
  "Search tasks…": "Поиск задач…",
  "Search results": "Результаты поиска",
  "Nothing found": "Ничего не найдено",
  "Enter submitted:": "Enter отправил:",
  "(empty)": "(пусто)",
  "Search unavailable": "Поиск недоступен",
  "Prague": "Прага",
  "Vienna": "Вена",
  "Milan": "Милан",
  "Madrid": "Мадрид",
  "Lisbon": "Лиссабон",
  "Stuttgart": "Штутгарт",
  "Dresden": "Дрезден",
  "Leipzig": "Лейпциг",
  "Autocomplete: a text field with a filterable dropdown list. Typing filters the options by substring (case-insensitive), and selecting one commits the value. Keyboard: arrow keys move the highlight, Enter selects, Escape closes and restores the selected label, a click outside closes. input role=combobox + listbox/option, with aria-activedescendant on the highlighted option.": "Автокомплит: текстовое поле с фильтруемым выпадающим списком. Ввод фильтрует опции по подстроке (регистронезависимо), выбор коммитит значение. Клавиатура: стрелки двигают подсветку, Enter выбирает, Escape закрывает и возвращает выбранную подпись, клик вне закрывает. input role=combobox + listbox/option, aria-activedescendant на подсвеченной.",
  "Picking one value from a long list when typing is easier than scrolling: a city, a tag, an assignee. For a short preset list without filtering use Select; for free-form search across data use SearchInput.": "Выбор одного значения из длинного списка, когда удобнее печатать, чем листать: город, тег, исполнитель. Готовый короткий список без фильтра - Select; свободный поиск по данным - SearchInput.",
  [`import { Combobox } from '@rukin/ui';

const [city, setCity] = useState('prague');

<Combobox value={city} onChange={setCity}
  options={[
    { value: 'prague', label: 'Prague' },
    { value: 'vienna', label: 'Vienna' },
  ]} />`]: `import { Combobox } from '@rukin/ui';

const [city, setCity] = useState('prague');

<Combobox value={city} onChange={setCity}
  options={[
    { value: 'prague', label: 'Прага' },
    { value: 'vienna', label: 'Вена' },
  ]} />`,
  "Type to filter": "Печатай, чтобы отфильтровать",
  "City…": "Город…",
  "Selected:": "Выбран:",
  "A date field with a dropdown calendar: it shows the selected date (DD.MM.YYYY) or a placeholder, plus a calendar icon. The calendar is a month grid (weeks start on Monday): the arrows switch the month, today is in the accent colour and the selected day is filled with the accent colour. Clicking a day commits it and closes the calendar; an outside click or Escape closes it too. Keyboard in the grid: arrow keys move between days (across month boundaries), PageUp/Down changes the month, Enter selects. The calendar is built on the plain JS Date, with no third-party libraries.": "Поле даты с выпадающим календарём: показывает выбранную дату (ДД.ММ.ГГГГ) или плейсхолдер + иконку календаря. В календаре - сетка месяца (неделя с понедельника), стрелки переключают месяц, сегодня выделено цветом, выбранный день залит акцентом. Клик по дню коммитит и закрывает; клик вне / Escape закрывают. Клавиатура в сетке: стрелки по дням (через край месяца), PageUp/Down - месяц, Enter выбирает. Календарь на чистом JS Date, без сторонних библиотек.",
  "Picking a single date: a task due date, a meeting date, a reminder day. value accepts a Date or an ISO string 'YYYY-MM-DD'; onChange returns an ISO string.": "Выбор одной даты: срок задачи, дата встречи, день напоминания. value принимает Date или ISO-строку 'YYYY-MM-DD', onChange отдаёт ISO-строку.",
  "With a date selected": "С выбранной датой",
  "Empty + disabled": "Пустой + disabled",
  "Select a date": "Выбрать дату",
  "Title is required": "Заголовок обязателен",
  "A form field wrapper: one frame of label + required mark (*) + control + hint/description + error message (red). It wires up accessibility - generates an id, attaches <label htmlFor>, clones the child control and passes it the id, aria-describedby (pointing to the hint/error), aria-invalid and aria-required. This makes Input/Select/Textarea/DatePicker look and behave consistently in a form.": "Обёртка поля формы: единый каркас label + требуемость (*) + контрол + hint/описание + сообщение об ошибке (красное). Связывает доступность - генерит id, вешает <label htmlFor>, клонирует дочерний контрол и прокидывает в него id, aria-describedby (на hint/ошибку), aria-invalid и aria-required. Так Input/Select/Textarea/DatePicker выглядят и ведут себя на форме единообразно.",
  "Any form with several fields - wrap each control in FormField so that labels, hints and errors look the same. A standalone control with its own label (like Input) does not need the wrapper.": "Любая форма из нескольких полей - оборачивай каждый контрол в FormField, чтобы метки, подсказки и ошибки были одинаковыми. Одиночному контролу со своим label (как у Input) обёртка не нужна.",
  [`import { FormField, Input, Combobox, DatePicker } from '@rukin/ui';

<FormField label="Title" required error={titleErr}>
  <Input value={title} onChange={setTitle} placeholder="What needs doing?" />
</FormField>

<FormField label="City" hint="Where the meeting takes place">
  <Combobox value={city} onChange={setCity} options={cities} />
</FormField>`]: `import { FormField, Input, Combobox, DatePicker } from '@rukin/ui';

<FormField label="Заголовок" required error={titleErr}>
  <Input value={title} onChange={setTitle} placeholder="Что сделать?" />
</FormField>

<FormField label="Город" hint="Где проходит встреча">
  <Combobox value={city} onChange={setCity} options={cities} />
</FormField>`,
  "Task form": "Форма задачи",
  "Title": "Заголовок",
  "City": "Город",
  "Where the meeting takes place": "Где проходит встреча",
  "Due date": "Срок",
  "Note": "Заметка",
  "Details…": "Детали…",
  "* required fields. The title error clears as soon as you type something.": "* обязательные поля. Ошибка заголовка снимается, как только введёшь текст.",
  "Breadcrumbs - the path from the root to the current page. An array of { label, href?, onClick? }: every item except the last is a muted link (accent colour + underline on hover/focus), the last is the current page (ink colour, bolder, not clickable, aria-current). The separator is a chevron. A long path collapses into “…” (a click expands it), keeping the first crumb and the tail.": "Хлебные крошки - путь от корня к текущей странице. Массив { label, href?, onClick? }: все, кроме последнего - приглушённые ссылки (акцент+подчёркивание на hover/focus), последний - текущая страница (инк, жирнее, не кликается, aria-current). Разделитель - шеврон. Длинный путь сворачивается в «…» (клик разворачивает), сохраняя первую крошку и хвост.",
  "A deep hierarchy of pages/sections where you need to show “where am I” and give a quick way back up. For 2-3 tabs of equal weight - Tabs.": "Глубокая иерархия страниц/разделов, где нужно показать «где я» и дать быстрый возврат наверх. Для 2-3 равнозначных вкладок - Tabs.",
  [`import { Breadcrumbs } from '@rukin/ui';

<Breadcrumbs items={[
  { label: 'Home', onClick: goHome },
  { label: 'Tasks', onClick: goTasks },
  { label: 'Renew the lease' },   // last = current
]} />

// long path: collapse the middle
<Breadcrumbs maxItems={4} tailCount={1} items={longTrail} />`]: `import { Breadcrumbs } from '@rukin/ui';

<Breadcrumbs items={[
  { label: 'Главная', onClick: goHome },
  { label: 'Задачи', onClick: goTasks },
  { label: 'Продлить аренду' },   // последний = текущая
]} />

// длинный путь: свернуть середину
<Breadcrumbs maxItems={4} tailCount={1} items={longTrail} />`,
  "Regular path": "Обычный путь",
  "Home": "Главная",
  "Collapsed (maxItems=4, click “…” to expand)": "Свёрнутый (maxItems=4, клик по «…» разворачивает)",
  "Projects": "Проекты",
  "Components": "Компоненты",
  "Navigation": "Навигация",
  "Hover over any crumb except the last one - it gets an underline and the accent colour.": "Наведи на любую крошку кроме последней - появится подчёркивание и акцентный цвет.",
  "A dropdown menu of actions anchored to a trigger. Items are { label, icon?, onClick, danger?, disabled?, divider?, submenu? }. It opens on click and closes on an outside click, Esc or after a selection. Keyboard: arrow keys move the highlight (skipping disabled items), Enter/Space select, the right arrow opens a submenu, the left arrow and Esc close it. A submenu opens on hover with no delay; on the way to it the cursor may cross neighbouring items - a five-point safe zone (the cursor and the four corners of the submenu) keeps it open, and if the cursor stops, the item under it becomes active after 50 ms. Roles menu/menuitem, aria-haspopup/expanded.": "Выпадающее меню действий, привязанное к триггеру. Пункты { label, icon?, onClick, danger?, disabled?, divider?, submenu? }. Открывается кликом, закрывается по клику вне, Esc или после выбора. Клавиатура: стрелки двигают подсветку (пропуская disabled), Enter/Space выбирают, стрелка вправо открывает подменю, влево и Esc закрывают его. Подменю открывается наведением без задержки; по пути к нему курсор может задевать соседние пункты - держит безопасная зона из пяти точек (курсор и четыре угла подменю), а если курсор остановился, через 50 мс оживает пункт под ним. Роли menu/menuitem, aria-haspopup/expanded.",
  "A list of actions on an object that do not fit into a row of buttons: a card's “…” menu, a context menu. For picking one value from a list (in a form) - Select; for navigating between sections - Tabs.": "Список действий над объектом, которые не помещаются в ряд кнопок: «…»-меню карточки, контекстное меню. Для выбора одного значения из списка (форма) - Select; для навигации по разделам - Tabs.",
  [`import { Menu, Button, Icon } from '@rukin/ui';

<Menu
  align="right"
  trigger={<Button variant="icon" tone="muted"><Icon name="more-vertical" /></Button>}
  items={[
    { label: 'Edit', icon: <Icon name="edit" size={16} />, onClick: edit },
    { label: 'Duplicate', icon: <Icon name="copy" size={16} />, onClick: dup },
    { label: 'Delete', icon: <Icon name="trash" size={16} />, onClick: del, danger: true, divider: true },
  ]}
/>`]: `import { Menu, Button, Icon } from '@rukin/ui';

<Menu
  align="right"
  trigger={<Button variant="icon" tone="muted"><Icon name="more-vertical" /></Button>}
  items={[
    { label: 'Редактировать', icon: <Icon name="edit" size={16} />, onClick: edit },
    { label: 'Дублировать', icon: <Icon name="copy" size={16} />, onClick: dup },
    { label: 'Удалить', icon: <Icon name="trash" size={16} />, onClick: del, danger: true, divider: true },
  ]}
/>`,
  "From an icon button (align=right)": "От icon-кнопки (align=right)",
  "Actions": "Действия",
  "Edit": "Редактировать",
  "Editing": "Редактирование",
  "Duplicate": "Дублировать",
  "Duplicated": "Дублировано",
  "Settings": "Настройки",
  "Deleted": "Удалено",
  "From a text button (align=left)": "От текстовой кнопки (align=left)",
  "Mark as done": "Отметить готовым",
  "Mark as in progress": "В работу",
  "In progress": "В работе",
  "Send to archive": "Архивировать",
  "Archived": "В архиве",
  "With a submenu": "С подменю",
  "Move": "Переместить",
  "To project": "В проект",
  "Household": "Дом",
  "Study": "Учёба",
  "Trips": "Поездки",
  "To project “{0}”": "В проект «{0}»",
  "Assign": "Назначить",
  "Assigned to {0}": "Назначено: {0}",
  "Open “To project” and move the cursor diagonally towards the lower items: “Assign” will not steal the submenu on the way. Stop on it - and after 50 ms its own submenu opens.": "Открой «В проект» и веди курсор по диагонали к нижним пунктам: «Назначить» по пути не перехватит подменю. Остановишься на нём - через 50 мс откроется уже его подменю.",
  "Details": "Данные",
  "Who and what": "Кто и что",
  "Review": "Проверка",
  "Payment": "Оплата",
  "Fee": "Пошлина",
  "The steps of a process. An array of { label, description? } + the index of the current step. Completed steps show a tick in a filled accent circle; the current step shows its number in an accent ring; upcoming steps show a muted number. The connector line between markers is accent-coloured up to the current step and track-coloured after it - the same as the ring of an upcoming step. Horizontal by default; orientation=vertical makes it vertical. aria-current is set on the active step.": "Шаги процесса. Массив { label, description? } + индекс текущего шага. Пройденные - галочка в залитом акцентном кружке; текущий - номер в акцентном кольце; будущие - приглушённый номер. Линия-коннектор между маркерами акцентная до текущего шага, цвета track после - как и кольцо будущего шага. Горизонтальный по умолчанию, orientation=vertical - вертикальный. aria-current на активном шаге.",
  "A multi-step wizard/form/onboarding where it matters to show progress and how much is left. For a non-linear set of tabs - Tabs.": "Многошаговый мастер/форма/онбординг, где важно показать прогресс и сколько осталось. Для нелинейного набора вкладок - Tabs.",
  [`import { Stepper } from '@rukin/ui';

<Stepper current={1} steps={[
  { label: 'Details', description: 'Who and what' },
  { label: 'Review' },
  { label: 'Done' },
]} />

<Stepper orientation="vertical" current={step} steps={steps} />`]: `import { Stepper } from '@rukin/ui';

<Stepper current={1} steps={[
  { label: 'Данные', description: 'Кто и что' },
  { label: 'Проверка' },
  { label: 'Готово' },
]} />

<Stepper orientation="vertical" current={step} steps={steps} />`,
  "Horizontal": "Горизонтальный",
  "Back": "Назад",
  "Continue": "Далее",
  "Vertical": "Вертикальный",
  "A floating panel next to its trigger, richer than a tooltip - it holds any content (text, buttons, a mini form). trigger=click (the default) toggles on click and closes on an outside click/Esc; trigger=hover shows it while the cursor is over the trigger/panel. placement picks the side (top/bottom/left/right), with an optional pointer arrow. role=dialog.": "Всплывающая панель у триггера, богаче тултипа - держит любой контент (текст, кнопки, мини-форму). trigger=click (по умолчанию) переключает по клику и закрывается кликом вне/Esc; trigger=hover показывает пока курсор над триггером/панелью. placement выбирает сторону (top/bottom/left/right), опц. стрелка-указатель. role=dialog.",
  "When you need interactive content next to an element without leaving the page: details, quick actions, a popover hint with a button. For a short non-interactive caption - Tooltip; for an interrupting dialog - Modal.": "Нужен интерактивный контент рядом с элементом без ухода со страницы: детали, быстрые действия, поповер-подсказка с кнопкой. Для короткой неинтерактивной подписи - Tooltip; для прерывающего диалога - Modal.",
  [`import { Popover, Button } from '@rukin/ui';

<Popover
  placement="bottom"
  content={<div>
    <b>Filter</b>
    <p>Any content and buttons.</p>
    <Button variant="primary" fullWidth>Apply</Button>
  </div>}
>
  <Button variant="secondary">Open</Button>
</Popover>`]: `import { Popover, Button } from '@rukin/ui';

<Popover
  placement="bottom"
  content={<div>
    <b>Фильтр</b>
    <p>Любой контент и кнопки.</p>
    <Button variant="primary" fullWidth>Применить</Button>
  </div>}
>
  <Button variant="secondary">Открыть</Button>
</Popover>`,
  "On click (bottom)": "По клику (bottom)",
  "On hover (right, hover)": "По наведению (right, hover)",
  "I appear on hover and stay while the cursor is over me or over the panel. I do not close while it crosses the gap, but move it away and I close at once, with no delay.": "Появляюсь по наведению и держусь, пока курсор надо мной или над панелью. По пути через зазор не закрываюсь, а если отвернуть - закрываюсь сразу, без задержки.",
  "Info": "Инфо",
  "Apply": "Применить",
  "A panel that slides in from the side (a side sheet) over a backdrop. It works like Modal/DetailSheet - fixed, a dimmed backdrop, closes on Esc, an outside click and ×; it locks page scroll, traps focus (Tab cycles) and returns focus to the trigger - but the card is pinned to a side (left/right/top/bottom) and slides in from there. Title + scrolling content + an optional sticky footer.": "Выезжающая сбоку панель (side sheet) на подложке. Механика как у Modal/DetailSheet - fixed, затемнённый фон, закрытие по Esc, клику вне и ×; блокирует скролл страницы, запирает фокус (Tab по кругу), возвращает фокус триггеру - но карточка приколота к стороне (left/right/top/bottom) и выезжает оттуда. Заголовок + скроллящийся контент + опц. sticky-футер.",
  "A secondary surface next to the main flow: filters, details, side navigation, a form. For an entity's details at the bottom of a phone screen - DetailSheet; for a decision in the centre - Modal.": "Второстепенная поверхность рядом с основным потоком: фильтры, детали, боковая навигация, форма. Снизу на телефоне для деталей сущности - DetailSheet; по центру для решения - Modal.",
  [`import { Drawer, Button } from '@rukin/ui';

<Drawer open={open} onClose={close} side="right" title="Filters"
  footer={<Button variant="primary" fullWidth onClick={close}>Apply</Button>}>
  Any content - a form, a list, details.
</Drawer>`]: `import { Drawer, Button } from '@rukin/ui';

<Drawer open={open} onClose={close} side="right" title="Фильтры"
  footer={<Button variant="primary" fullWidth onClick={close}>Применить</Button>}>
  Любой контент - форма, список, детали.
</Drawer>`,
  "Slide-in side": "Сторона выезда",
  "Open Drawer": "Открыть Drawer",
  "Filters": "Фильтры",
  "Reset": "Сбросить",
  "Slides in from the": "Выезжает со стороны",
  ". Esc, a click on the backdrop or × closes it. Focus is trapped inside - press Tab to move through the buttons.": ". Esc, клик по фону или × закрывают. Фокус заперт внутри - пройди по кнопкам через Tab.",
  "The content scrolls independently, and the footer sticks to the bottom.": "Контент скроллится независимо, футер прилипает снизу.",
  "A divider - a hairline between blocks. orientation is horizontal (the default, full width) or vertical (for content in a row - give the container a height). A horizontal divider can carry a centred label (“or”): the line splits into two segments with muted text between them. The colour is the theme's hairline, role=separator.": "Разделитель - hairline-линия между блоками. orientation горизонтальный (по умолчанию, во всю ширину) или вертикальный (для контента в ряд - задай высоту контейнеру). Горизонтальный может нести центрированный лейбл («или»): линия разбивается на два сегмента с приглушённым текстом между ними. Цвет - hairline темы, role=separator.",
  "To visually separate groups of content, menu items or form sections. For an accented announcement bar - Banner.": "Визуально отделить группы контента, пункты меню, секции формы. Для акцентной полосы-объявления - Banner.",
  [`import { Divider } from '@rukin/ui';

<Divider />
<Divider label="or" />
<div style={{ display: 'flex', height: 24 }}>
  A <Divider orientation="vertical" /> B
</div>`]: `import { Divider } from '@rukin/ui';

<Divider />
<Divider label="или" />
<div style={{ display: 'flex', height: 24 }}>
  A <Divider orientation="vertical" /> B
</div>`,
  "Block above": "Блок сверху",
  "Block below": "Блок снизу",
  "With a label": "С лейблом",
  "Continue with Google": "Продолжить с Google",
  "or": "или",
  "Sign in with email": "Войти по почте",
  "Profile": "Профиль",
  "Sign out": "Выход",
  "A group of buttons merged into one segmented control: doubled borders collapse and only the outer corners are rounded. Two modes - a wrapper (you pass Button children and the group aligns the edges itself) and a single-choice segmented control (items + value + onChange, the active segment is accent-coloured, role=radiogroup).": "Группа кнопок, слитых в один сегмент-контрол: сдвоенные бордеры схлопываются, скругляются только крайние. Два режима - обёртка (передаёшь Button-детей, группа сама выравнивает края) и сегментный single-choice (items + value + onChange, активный сегмент акцентный, role=radiogroup).",
  "A mutually exclusive choice between 2-4 short options on one line (list/grid view, period, filter). For multiple selection - Chip; for a long list - Select; for navigating between sections - Tabs.": "Взаимоисключающий выбор из 2-4 коротких вариантов в одну строку (вид списка/сетки, период, фильтр). Для множественного выбора - Chip; для длинного списка - Select; для навигации по разделам - Tabs.",
  [`import { ButtonGroup, Button } from '@rukin/ui';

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
</ButtonGroup>`]: `import { ButtonGroup, Button } from '@rukin/ui';

// сегментный (один активный)
<ButtonGroup
  value={view} onChange={setView}
  items={[
    { value: 'list', label: 'Список' },
    { value: 'grid', label: 'Сетка' },
  ]}
/>

// обёртка над Button
<ButtonGroup>
  <Button variant="secondary">Копировать</Button>
  <Button variant="secondary">Вставить</Button>
</ButtonGroup>`,
  "Segmented (one active)": "Сегментный (один активный)",
  "List": "Список",
  "Grid": "Сетка",
  "Board": "Доска",
  "Wrapper around Button": "Обёртка над Button",
  "Forward": "Вперёд",
  "A text link in the accent colour. It is underlined on hover/focus (via state, without pseudo-classes). external adds an external-link glyph and open-in-new behaviour (target=_blank rel=noopener). It can be a real anchor (href) or an action (onClick, rendered as a button styled as a link). disabled mutes it and removes interactivity.": "Текстовая ссылка в акцентном цвете. Подчёркивается на hover/focus (через состояние, без псевдоклассов). external добавляет глиф внешней ссылки и open-in-new (target=_blank rel=noopener). Может быть настоящим якорем (href) или действием (onClick, рендерится как button-как-ссылка). disabled приглушает и снимает интерактив.",
  "An inline link within text, or a secondary action for which a button would be too much. For the main action - Button.": "Инлайн-переход в тексте или второстепенное действие, которому кнопка избыточна. Для главного действия - Button.",
  [`import { Link } from '@rukin/ui';

<Link href="/tasks">Go to tasks</Link>
<Link href="https://example.com" external>External site</Link>
<Link onClick={doThing}>Link-style action</Link>
<Link disabled>Unavailable</Link>`]: `import { Link } from '@rukin/ui';

<Link href="/tasks">К задачам</Link>
<Link href="https://example.com" external>Внешний сайт</Link>
<Link onClick={doThing}>Действие-ссылка</Link>
<Link disabled>Недоступно</Link>`,
  "Variants": "Варианты",
  "Regular link": "Обычная ссылка",
  "External link": "Внешняя ссылка",
  "Action link clicked": "Клик по ссылке-действию",
  "Action link": "Ссылка-действие",
  "Unavailable": "Недоступна",
  "Inline in text": "Инлайн в тексте",
  "The kit is modelled on": "Референс кита -",
  ", recoloured to match our tokens. See the details on the": ", перекрашенный под наши токены. Подробности - на",
  "tokens page": "странице токенов",
  "A wide announcement bar that spans the full width of its container. Unlike Alert (an inline block sized to its content), Banner stretches across the full width - a system notice at the top of a page/section. Four tones (info/success/warning/error) from tokens: a soft fill, a tone icon, text, an optional inline action and an optional × to close. square=true gives square corners for a bar that sits flush with the page edge.": "Широкая полоса-объявление во всю ширину контейнера. В отличие от Alert (инлайн-блок по контенту), Banner тянется на всю ширину - системное уведомление вверху страницы/секции. Четыре тона (info/success/warning/error) из токенов: мягкая заливка, тон-иконка, текст, опц. инлайн-действие и опц. закрытие ×. square=true - прямые углы для флеш-полосы у края страницы.",
  "A system-wide, full-width message: maintenance, subscription status, an important warning at the top of the screen. For a targeted note within the content flow - Alert; for a temporary “done” - Toast.": "Общесистемное сообщение на всю ширину: техработы, статус подписки, важное предупреждение вверху экрана. Для точечной заметки в потоке контента - Alert; для временного «сделано» - Toast.",
  [`import { Banner, Link } from '@rukin/ui';

<Banner tone="warning"
  action={<Link href="#" onClick={renew}>Renew</Link>}
  onClose={dismiss}>
  Your subscription expires in 3 days.
</Banner>

<Banner tone="info" square>Scheduled maintenance at 02:00.</Banner>`]: `import { Banner, Link } from '@rukin/ui';

<Banner tone="warning"
  action={<Link href="#" onClick={renew}>Продлить</Link>}
  onClose={dismiss}>
  Подписка истекает через 3 дня.
</Banner>

<Banner tone="info" square>Плановые техработы в 02:00.</Banner>`,
  "Scheduled maintenance today at 02:00 - there may be interruptions.": "Плановые техработы сегодня в 02:00 - возможны перебои.",
  "All changes are saved and synced.": "Все изменения сохранены и синхронизированы.",
  "Your subscription expires in 3 days.": "Подписка истекает через 3 дня.",
  "Could not reach the server - working offline.": "Не удалось связаться с сервером - работаем офлайн.",
  "With a close control": "С закрытием",
  "You can close this announcement with the cross on the right.": "Это объявление можно закрыть крестиком справа.",
  "Show the banner again": "Вернуть баннер",
  "Lightweight layout primitives. Grid is a CSS grid: cols (a fixed number of columns) OR minColWidth (self-reflowing via auto-fit, each column at least N px wide), with gap from the SP scale. Stack is a flex row/column with a token gap (direction, gap, align, justify, wrap) - so you do not have to hand-write inline flex+gap. The wrappers own layout only, not colour.": "Лёгкие layout-примитивы. Grid - CSS-сетка: cols (фиксированное число колонок) ИЛИ minColWidth (само-рефлоу через auto-fit, каждая колонка не уже N px), gap из шкалы SP. Stack - flex-ряд/колонка с токен-гэпом (direction, gap, align, justify, wrap) - чтобы не городить flex+gap инлайн вручную. Обёртки владеют только раскладкой, не цветом.",
  "To quickly lay out cards/fields in a grid or line up elements with even spacing. For complex asymmetric layouts - plain CSS.": "Быстро разложить карточки/поля в сетку или выстроить элементы с ровными отступами. Сложные ассиметричные макеты - обычный CSS.",
  [`import { Grid, Stack } from '@rukin/ui';

<Grid cols={3} gap="4">{cards}</Grid>
<Grid minColWidth={160} gap="3">{cards}</Grid>  // self-reflowing

<Stack gap="2">{rows}</Stack>                    // column
<Stack direction="horizontal" gap="3" wrap>{tags}</Stack>`]: `import { Grid, Stack } from '@rukin/ui';

<Grid cols={3} gap="4">{cards}</Grid>
<Grid minColWidth={160} gap="3">{cards}</Grid>  // само-рефлоу

<Stack gap="2">{rows}</Stack>                    // колонка
<Stack direction="horizontal" gap="3" wrap>{tags}</Stack>`,
  "Grid minColWidth=140 (self-reflowing by width)": "Grid minColWidth=140 (само-рефлоу по ширине)",
  "Stack (horizontal, wrap)": "Stack (горизонтальный, wrap)",
  "design": "дизайн",
  "code": "код",
  "languages": "языки",
  "Health summary": "Сводка здоровья",
  "A morning sleep summary from an Apple Health frame (keynote, September 2026), rebuilt on our kit. The background and card colours were picked from the frame with an eyedropper: ECEBF1 under the content, F5F3FD in the card. The shadow on top of them is ours, from the theme token: tone and radius were enough for the card to read, but gave no depth. The font, sizes, spacing, radii and accent colour are ours. The dark theme runs on the kit's tokens: the arrangement there is the same anyway, with the card lighter than the background.": "Утренняя сводка сна с кадра Apple Health (keynote, сентябрь 2026), собранная на нашем ките. Фон и карточка взяты с кадра пипеткой: ECEBF1 под контентом, F5F3FD в карточке. Тень поверх них наша, из токена темы: тона и радиуса хватало, чтобы карточка читалась, но глубины не давало. Шрифт, размеры, отступы, радиусы и цвет акцента наши. Тёмная тема идёт на токенах кита: там расклад и так такой же, карточка светлее фона.",
  "Look at this when you are deciding how to separate layers on a dense screen, or when you need an example of laying out a card with a chart. The surface colours here are NOT tokens - do not copy them into apps; this is a try-on of someone else's layout. Live sleep data is in apps/vitals; the numbers here are made up.": "Смотреть, когда решаешь, как разводить слои на плотном экране, и когда нужен пример вёрстки карточки с графиком. Цвета поверхностей здесь НЕ токены - в приложения их не копировать, это примерка чужой раскладки. Живые данные сна - в apps/vitals, тут цифры выдуманы.",
  [`import { Card, useTheme, FS, FW, R, SP } from '@rukin/ui';

// The surfaces are sampled from the original frame and live in one function,
// useSurface() in screens.tsx - a deliberate exception to the tokens,
// not permission to write hex values in place.
<div style={{ background: S.page }}>
  <Card style={{ background: S.card, boxShadow: C.shadow }}>...</Card>
</div>`]: `import { Card, useTheme, FS, FW, R, SP } from '@rukin/ui';

// Поверхности сняты с оригинального кадра и живут одной функцией
// useSurface() в screens.tsx - это осознанное исключение из токенов,
// а не разрешение писать hex по месту.
<div style={{ background: S.page }}>
  <Card style={{ background: S.card, boxShadow: C.shadow }}>...</Card>
</div>`,
  "Whole screen": "Экран целиком",
  "Screens": "Экраны",
  "Awake": "Бодрствование",
  "14 min": "14 мин",
  "REM": "Быстрый",
  "1 h 3 min": "1 ч 3 мин",
  "Core": "Основной",
  "5 h 33 min": "5 ч 33 мин",
  "Deep": "Глубокий",
  "36 min": "36 мин",
  "Sleep": "Сон",
  "Readiness": "Готовность",
  "Ready": "Готов",
  "Activity": "Активность",
  "Below normal": "Ниже нормы",
  "A good night": "Ночь вышла хорошая",
  "You slept an hour longer than the night before, and that raised your sleep score.": "Ты спал на час дольше, чем в предыдущую ночь, и это подняло балл сна.",
  "High score": "Высокий балл",
  "Duration": "Длительность",
  "7 h 12 min": "7 ч 12 мин",
  "You hardly woke up during the night - hence the high score.": "Ночь прошла почти без пробуждений - отсюда и высокий балл.",
  "Your load has been lower than usual over the last few days, and the other metrics are within the normal range. Looks like you can add a bit more.": "Нагрузка последние дни ниже обычной, остальные показатели в норме. Похоже, можно прибавить.",
  "Summary": "Сводка",
  "Trends": "Тренды",
  "Everything": "Всё",
  "Theme": "Тема",
  "Close menu": "Закрыть меню",
  "Find a component": "Найти компонент",
  "No matches": "Ничего не нашлось",
  "Open menu": "Открыть меню",
  "When to use:": "Когда:",
  "Usage": "Как подключить",
  "in progress": "в работе",
  "review": "ревью",
  "done": "готово",
};
