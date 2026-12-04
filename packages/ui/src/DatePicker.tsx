/**
 * DatePicker - a date field with a dropdown month calendar.
 *
 * A trigger button (Select-styled) shows the chosen date (DD.MM.YYYY) or a
 * placeholder plus a calendar icon. Opening reveals a month grid: prev/next
 * chevrons step the month, a Monday-first week, today in accent, the selected day
 * filled with the accent. Picking a day commits it and closes; a click outside
 * or Escape closes. Keyboard inside the grid: arrows move day-by-day (crossing
 * month edges), PageUp/PageDown change month, Enter selects, Escape closes.
 *
 * `value` accepts a Date or an ISO "YYYY-MM-DD" string; `onChange` emits an ISO
 * "YYYY-MM-DD" string. Built on plain JS Date - no third-party date library.
 *
 * All colours from the theme; sizes/radii from tokens; both themes.
 */
import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent } from "react";
import { FS, FW, R, SP, SIZE } from "@rukin/tokens";
import { useTheme } from "./theme";
import { glassSurface } from "./glass";
import { useHover } from "./useHover";
import { FIELD_PAD_X, fieldBorder, focusRing } from "./styles";
import { Icon } from "./Icon";
import { useFloatingClamp } from "./useFloatingClamp";
import type { FieldAria } from "./FormField";
import { useLang } from "./i18n";
import { KIT_MONTHS, KIT_WEEKDAYS, useKitT } from "./strings";

export type DatePickerProps = FieldAria & {
  value?: Date | string;
  onChange?: (iso: string) => void;
  placeholder?: string;
  disabled?: boolean;
  width?: number | string;
  id?: string;
  style?: CSSProperties;
};


const pad = (n: number) => String(n).padStart(2, "0");
const toISO = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const fmt = (d: Date) => `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()}`;
const dayOf = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const sameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

function parseValue(v?: Date | string): Date | null {
  if (!v) return null;
  if (v instanceof Date) return isNaN(v.getTime()) ? null : dayOf(v);
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(v);
  if (m) return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  const d = new Date(v);
  return isNaN(d.getTime()) ? null : dayOf(d);
}

/** 42 dates (6 weeks) starting from the Monday on/before the 1st of the month. */
function monthGrid(year: number, month: number): Date[] {
  const first = new Date(year, month, 1);
  const mondayIdx = (first.getDay() + 6) % 7; // Mon=0 … Sun=6
  const start = addDays(first, -mondayIdx);
  return Array.from({ length: 42 }, (_, i) => addDays(start, i));
}

export function DatePicker({
  value,
  onChange,
  placeholder: placeholderProp,
  disabled,
  width,
  id,
  style,
  "aria-invalid": ariaInvalid,
  "aria-describedby": ariaDescribedBy,
  "aria-required": ariaRequired,
}: DatePickerProps) {
  const t = useKitT();
  const lang = useLang();
  const placeholder = placeholderProp ?? t("pickDate");
  const theme = useTheme();
  const { C, PRIO } = theme;
  const autoId = useId();
  const baseId = id ?? autoId;
  const dialogId = `${autoId}-dialog`;
  const invalid = Boolean(ariaInvalid);
  const rootRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const selected = useMemo(() => parseValue(value), [value]);
  const today = useMemo(() => dayOf(new Date()), []);

  const [open, setOpen] = useState(false);
  // No room under the field: the calendar opens above it; it never leaves the window.
  const up = useFloatingClamp(panelRef, open, { flip: true });
  // The month currently shown, as {year, month}.
  const [view, setView] = useState(() => {
    const base = selected ?? today;
    return { year: base.getFullYear(), month: base.getMonth() };
  });
  // The keyboard-focused day (roving focus target inside the grid).
  const [focus, setFocus] = useState<Date>(selected ?? today);
  // Its ring shows to the keyboard only. Not `:focus-visible`: the day is
  // focused from code, and Safari then shows the ring after a mouse click too.
  const [byKey, setByKey] = useState(false);

  // On open, sync view + focus to the selection (or today) and move focus in.
  useEffect(() => {
    if (!open) return;
    const base = selected ?? today;
    setView({ year: base.getFullYear(), month: base.getMonth() });
    setFocus(base);
  }, [open, selected, today]);

  // Move DOM focus to the focused day's button whenever it changes while open.
  useEffect(() => {
    if (!open) return;
    const el = gridRef.current?.querySelector<HTMLButtonElement>(`[data-iso="${toISO(focus)}"]`);
    el?.focus();
  }, [focus, open]);

  // Close on outside click.
  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open]);

  const shiftMonth = (delta: number) =>
    setView((v) => {
      const d = new Date(v.year, v.month + delta, 1);
      return { year: d.getFullYear(), month: d.getMonth() };
    });

  const commit = (d: Date) => {
    onChange?.(toISO(d));
    setOpen(false);
  };

  const moveFocus = (next: Date) => {
    if (next.getFullYear() !== view.year || next.getMonth() !== view.month) {
      setView({ year: next.getFullYear(), month: next.getMonth() });
    }
    setFocus(next);
  };

  const onGridKeyDown = (e: KeyboardEvent) => {
    setByKey(true);
    switch (e.key) {
      case "ArrowLeft": e.preventDefault(); moveFocus(addDays(focus, -1)); break;
      case "ArrowRight": e.preventDefault(); moveFocus(addDays(focus, 1)); break;
      case "ArrowUp": e.preventDefault(); moveFocus(addDays(focus, -7)); break;
      case "ArrowDown": e.preventDefault(); moveFocus(addDays(focus, 7)); break;
      case "PageUp": e.preventDefault(); moveFocus(new Date(focus.getFullYear(), focus.getMonth() - 1, focus.getDate())); break;
      case "PageDown": e.preventDefault(); moveFocus(new Date(focus.getFullYear(), focus.getMonth() + 1, focus.getDate())); break;
      case "Enter": case " ": e.preventDefault(); commit(focus); break;
      case "Escape": e.preventDefault(); setOpen(false); break;
    }
  };

  const grid = monthGrid(view.year, view.month);

  const { hover, hoverProps } = useHover(disabled);
  const trigger: CSSProperties = {
    width: "100%",
    boxSizing: "border-box",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: SP[2],
    // Same order as Input: disabled < default < focus; error (from a wrapping
    // FormField) wins over all of them.
    border: `1.5px solid ${fieldBorder(C, { invalid, focused: open, disabled, hover }, PRIO.high.dot)}`,
    borderRadius: R.md,
    padding: `12px ${FIELD_PAD_X}px`,
    // Without it the trigger was 44px with a value and 45px with the
    // placeholder, next to 46px fields.
    minHeight: SIZE.field,
    fontSize: FS.field,
    fontWeight: FW.medium,
    fontFamily: "inherit",
    background: disabled ? C.canvas : C.card,
    color: selected ? (disabled ? C.muted : C.ink) : C.muted,
    cursor: disabled ? "not-allowed" : "pointer",
    boxShadow: open && !invalid ? `0 0 0 3px ${C.accentSoft}` : "none",
    transition: "border-color .2s, box-shadow .2s",
  };

  return (
    <div ref={rootRef} style={{ position: "relative", width: width ?? "100%", ...style }}>
      <button
        type="button"
        id={baseId}
        // Combobox with a dialog popup (ARIA 1.2): the plain button role does
        // not support aria-required, the browser dropped it.
        role="combobox"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? dialogId : undefined}
        aria-invalid={invalid || undefined}
        aria-describedby={ariaDescribedBy}
        aria-required={ariaRequired}
        disabled={disabled}
        onClick={(e) => {
          // A click made by Enter or Space has no click count.
          setByKey(e.detail === 0);
          setOpen((o) => !o);
        }}
        {...hoverProps}
        style={trigger}
      >
        <span>{selected ? fmt(selected) : placeholder}</span>
        <Icon name="calendar" size={17} color={C.muted} />
      </button>

      {open && (
        <div
          ref={panelRef}
          id={dialogId}
          role="dialog"
          aria-label={t("datePicker")}
          style={{
            position: "absolute",
            top: "calc(100% + 6px)",
            ...(up ? { top: "auto", bottom: "calc(100% + 6px)" } : null),
            left: 0,
            zIndex: 20,
            width: 280,
            maxWidth: "calc(100vw - 32px)",
            boxSizing: "border-box",
            padding: SP[3],
            ...glassSurface(theme),
            borderRadius: R.md,
          }}
        >
          {/* month header */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: SP[2] }}>
            <NavBtn C={C} label={t("prevMonth")} onClick={() => shiftMonth(-1)} icon="chevron-left" />
            <span style={{ fontSize: FS.base, fontWeight: FW.bold, color: C.ink }}>
              {KIT_MONTHS[lang][view.month] ?? ""} {view.year}
            </span>
            <NavBtn C={C} label={t("nextMonth")} onClick={() => shiftMonth(1)} icon="chevron-right" />
          </div>

          {/* weekday row */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", marginBottom: 2 }}>
            {KIT_WEEKDAYS[lang].map((w) => (
              <span key={w} style={{ textAlign: "center", fontSize: FS.xs, fontWeight: FW.semibold, color: C.muted, padding: "4px 0" }}>
                {w}
              </span>
            ))}
          </div>

          {/* day grid */}
          <div
            ref={gridRef}
            role="grid"
            onKeyDown={onGridKeyDown}
            style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 2 }}
          >
            {grid.map((d) => {
              const outside = d.getMonth() !== view.month;
              const isSel = selected ? sameDay(d, selected) : false;
              const isToday = sameDay(d, today);
              const isFocus = sameDay(d, focus);
              return (
                <button
                  key={toISO(d)}
                  type="button"
                  data-iso={toISO(d)}
                  role="gridcell"
                  aria-selected={isSel}
                  aria-current={isToday ? "date" : undefined}
                  tabIndex={isFocus ? 0 : -1}
                  onClick={() => commit(d)}
                  style={{
                    height: 34,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "none",
                    borderRadius: R.sm,
                    fontSize: FS.sm,
                    fontWeight: isSel || isToday ? FW.bold : FW.medium,
                    fontFamily: "inherit",
                    background: isSel ? C.accentFill : "transparent",
                    // Today is an accent number. A frame around it read as a
                    // selected day or a field in focus.
                    color: isSel ? C.onAccent : isToday ? C.accentOnSoft : outside ? C.muted : C.ink,
                    opacity: outside && !isSel ? 0.5 : 1,
                    cursor: "pointer",
                    ...(isFocus && byKey ? { ...focusRing(C), outlineOffset: 0 } : { outline: "none" }),
                    transition: "background .15s",
                  }}
                >
                  {d.getDate()}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function NavBtn({
  C,
  label,
  onClick,
  icon,
}: {
  C: Record<string, string>;
  label: string;
  onClick: () => void;
  icon: "chevron-left" | "chevron-right";
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: 30,
        height: 30,
        border: "none",
        borderRadius: R.sm,
        // hover, not canvas: canvas is darker than the card in the dark theme.
        background: C.hover,
        color: C.body,
        cursor: "pointer",
      }}
    >
      <Icon name={icon} size={16} />
    </button>
  );
}
