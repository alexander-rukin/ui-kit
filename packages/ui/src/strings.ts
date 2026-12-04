/**
 * The kit's own interface strings: placeholders, aria-labels, month names.
 *
 * Every component reads them through useKitT(), so they follow the language of
 * the nearest LangProvider; without a provider the language is DEFAULT_LANG
 * (see i18n.tsx). A prop always wins over the built-in string:
 * `placeholder`, `ariaLabel`, `confirmLabel` and the like are only filled from
 * here when the caller left them out.
 *
 * This file and the showcase dictionary are the only places where the kit keeps
 * non-English text.
 */
import { useLang } from "./i18n";
import type { Lang } from "./i18n";

const RU = {
  close: "Закрыть",
  breadcrumbs: "Хлебные крошки",
  showHidden: "Показать скрытые",
  carousel: "карусель",
  slideN: "Слайд {n}",
  previous: "Предыдущий",
  next: "Следующий",
  startTyping: "Начни вводить…",
  nothingFound: "Ничего не найдено",
  pickDate: "Выбрать дату",
  datePicker: "Выбор даты",
  prevMonth: "Предыдущий месяц",
  nextMonth: "Следующий месяц",
  details: "Подробности",
  // The toggle names the language it switches TO, in that language.
  switchLang: "Switch to English",
  confirm: "Подтвердить",
  cancel: "Отмена",
  unread: "Непрочитано",
  pagination: "Пагинация",
  pageOf: "Страница {current} из {total}",
  prevPage: "Назад",
  nextPage: "Вперёд",
  progress: "Прогресс",
  loading: "Загрузка",
  searchPlaceholder: "Поиск…",
  search: "Искать",
  clear: "Очистить",
  selectPlaceholder: "Выбрать…",
  allCount: "Все ({n})",
  remove: "Убрать {name}",
  selectAll: "Выделить все",
  minimum: "Минимум",
  maximum: "Максимум",
  minOf: "{label} (мин)",
  maxOf: "{label} (макс)",
  theme: "Тема",
  soon: "скоро",
};

export type KitStringKey = keyof typeof RU;

const EN: Record<KitStringKey, string> = {
  close: "Close",
  breadcrumbs: "Breadcrumbs",
  showHidden: "Show hidden items",
  carousel: "carousel",
  slideN: "Slide {n}",
  previous: "Previous",
  next: "Next",
  startTyping: "Start typing…",
  nothingFound: "Nothing found",
  pickDate: "Pick a date",
  datePicker: "Date picker",
  prevMonth: "Previous month",
  nextMonth: "Next month",
  details: "Details",
  switchLang: "Переключить на русский",
  confirm: "Confirm",
  cancel: "Cancel",
  unread: "Unread",
  pagination: "Pagination",
  pageOf: "Page {current} of {total}",
  prevPage: "Previous page",
  nextPage: "Next page",
  progress: "Progress",
  loading: "Loading",
  searchPlaceholder: "Search…",
  search: "Search",
  clear: "Clear",
  selectPlaceholder: "Select…",
  allCount: "All ({n})",
  remove: "Remove {name}",
  selectAll: "Select all",
  minimum: "Minimum",
  maximum: "Maximum",
  minOf: "{label} (min)",
  maxOf: "{label} (max)",
  theme: "Theme",
  soon: "soon",
};

export const KIT_STRINGS: Record<Lang, Record<KitStringKey, string>> = { ru: RU, en: EN };

/** Month names, January first. */
export const KIT_MONTHS: Record<Lang, readonly string[]> = {
  ru: ["Январь", "Февраль", "Март", "Апрель", "Май", "Июнь", "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"],
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
};

/** Two-letter weekday names, Monday first (the calendar grid starts on Monday). */
export const KIT_WEEKDAYS: Record<Lang, readonly string[]> = {
  ru: ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"],
  en: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"],
};

export type KitT = (key: KitStringKey, vars?: Record<string, string | number>) => string;

/** One built-in string in the current language; `{name}` marks are filled from `vars`. */
export function useKitT(): KitT {
  const lang = useLang();
  return (key, vars) => {
    const s = KIT_STRINGS[lang][key];
    return vars ? s.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m)) : s;
  };
}
