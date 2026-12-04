/**
 * Combobox (Autocomplete) - a text input with a filterable dropdown of options.
 *
 * Like Select, but the trigger is a real text field: typing filters the option
 * list by label (case-insensitive substring), and picking an option (click,
 * Enter on the highlight) commits its value. Arrow keys move the highlight,
 * Enter selects, Escape closes (restoring the committed label), and a click
 * outside dismisses it. Roles: input role="combobox" + a role="listbox" of
 * role="option" rows with aria-activedescendant on the highlighted one.
 *
 * Controlled by `value` (the committed option value); the visible query text is
 * managed internally and re-synced to the committed label on close.
 *
 * All colours from the theme; sizes/radii from tokens; both themes.
 */
import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent } from "react";
import { FS, FW, R, SP, SIZE } from "@rukin/tokens";
import { useTheme } from "./theme";
import { glassSurface } from "./glass";
import { useHover } from "./useHover";
import { FIELD_PAD_X, fieldBorder } from "./styles";
import { Icon } from "./Icon";
import { useFloatingClamp } from "./useFloatingClamp";
import type { FieldAria } from "./FormField";
import { useKitT } from "./strings";

export type ComboboxOption = { value: string; label: string };

export type ComboboxProps = FieldAria & {
  value?: string;
  onChange?: (value: string) => void;
  options: ComboboxOption[];
  placeholder?: string;
  disabled?: boolean;
  /** Text shown in the empty dropdown when nothing matches. */
  emptyText?: string;
  width?: number | string;
  id?: string;
  style?: CSSProperties;
};

export function Combobox({
  value,
  onChange,
  options,
  placeholder: placeholderProp,
  disabled,
  emptyText: emptyTextProp,
  width,
  id,
  style,
  "aria-invalid": ariaInvalid,
  "aria-describedby": ariaDescribedBy,
  "aria-required": ariaRequired,
}: ComboboxProps) {
  const t = useKitT();
  const placeholder = placeholderProp ?? t("startTyping");
  const emptyText = emptyTextProp ?? t("nothingFound");
  const theme = useTheme();
  const { C, PRIO } = theme;
  const autoId = useId();
  const baseId = id ?? autoId;
  const listId = `${baseId}-list`;
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const committedLabel = useMemo(
    () => options.find((o) => o.value === value)?.label ?? "",
    [options, value],
  );

  const [query, setQuery] = useState(committedLabel);
  const [open, setOpen] = useState(false);
  // No room under the field: the list opens above it; it never leaves the window.
  const up = useFloatingClamp(listRef, open, { flip: true });
  const [highlight, setHighlight] = useState(0);

  // Keep the field text in sync when the committed value changes from outside.
  useEffect(() => {
    if (!open) setQuery(committedLabel);
  }, [committedLabel, open]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter((o) => o.label.toLowerCase().includes(q));
  }, [options, query]);

  // Close on outside click; restore the committed label.
  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
        setQuery(committedLabel);
      }
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open, committedLabel]);

  const choose = (i: number) => {
    const o = filtered[i];
    if (!o) return;
    onChange?.(o.value);
    setQuery(o.label);
    setOpen(false);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (disabled) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        setHighlight(0);
      } else {
        setHighlight((h) => Math.min(filtered.length - 1, h + 1));
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlight((h) => Math.max(0, h - 1));
    } else if (e.key === "Enter") {
      if (open) {
        e.preventDefault();
        choose(highlight);
      }
    } else if (e.key === "Escape") {
      if (open) {
        e.preventDefault();
        setOpen(false);
        setQuery(committedLabel);
      }
    }
  };

  // Same order as Input: disabled < default < focus; error (from a wrapping
  // FormField) wins over all of them.
  const invalid = Boolean(ariaInvalid);
  const { hover, hoverProps } = useHover(disabled);
  const borderColor = fieldBorder(C, { invalid, focused: open, disabled, hover }, PRIO.high.dot);

  return (
    <div ref={rootRef} style={{ position: "relative", width: width ?? "100%", ...style }}>
      <div
        {...hoverProps}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: SP[2],
          width: "100%",
          boxSizing: "border-box",
          border: `1.5px solid ${borderColor}`,
          borderRadius: R.md,
          padding: `0 ${FIELD_PAD_X}px`,
          minHeight: SIZE.field,
          background: disabled ? C.canvas : C.card,
          // Same as Input: the error state keeps its ring, in the error colour.
          boxShadow: open && !disabled ? `0 0 0 3px ${invalid ? `${PRIO.high.dot}33` : C.accentSoft}` : "none",
          transition: "border-color .2s, box-shadow .2s",
        }}
      >
        <input
          ref={inputRef}
          id={baseId}
          role="combobox"
          aria-expanded={open}
          aria-controls={open ? listId : undefined}
          aria-autocomplete="list"
          aria-invalid={invalid || undefined}
          aria-describedby={ariaDescribedBy}
          aria-required={ariaRequired}
          aria-activedescendant={open && filtered[highlight] ? `${baseId}-opt-${highlight}` : undefined}
          type="text"
          value={query}
          placeholder={placeholder}
          disabled={disabled}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
            setHighlight(0);
          }}
          onFocus={() => !disabled && setOpen(true)}
          onKeyDown={onKeyDown}
          style={{
            flex: 1,
            minWidth: 0,
            border: "none",
            outline: "none",
            background: "transparent",
            padding: "12px 0",
            fontSize: FS.field,
            fontWeight: FW.medium,
            fontFamily: "inherit",
            color: disabled ? C.muted : C.ink,
            // explicit caret: left on auto, iOS paints it with the webview tint Telegram sets for
            // its own theme, so a light app in a dark Telegram got a white caret (the owner, 23.09)
            caretColor: C.accent,
          }}
        />
        <Icon
          name="chevron-down"
          size={16}
          color={C.muted}
          style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform .2s" }}
        />
      </div>

      {open && (
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          style={{
            position: "absolute",
            top: "calc(100% + 6px)",
            ...(up ? { top: "auto", bottom: "calc(100% + 6px)" } : null),
            left: 0,
            right: 0,
            zIndex: 20,
            margin: 0,
            padding: SP[1],
            listStyle: "none",
            ...glassSurface(theme),
            borderRadius: R.md,
            maxHeight: 260,
            overflowY: "auto",
          }}
        >
          {filtered.length === 0 && (
            <li style={{ padding: "10px 12px", fontSize: FS.sm, color: C.muted }}>{emptyText}</li>
          )}
          {filtered.map((o, i) => {
            const isSel = o.value === value;
            const isHi = i === highlight;
            return (
              <li
                key={o.value}
                id={`${baseId}-opt-${i}`}
                role="option"
                aria-selected={isSel}
                onMouseEnter={() => setHighlight(i)}
                onMouseDown={(e) => {
                  // keep focus in the input; select before blur closes the list
                  e.preventDefault();
                  choose(i);
                }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: SP[2],
                  padding: "10px 12px",
                  borderRadius: R.sm,
                  fontSize: FS.base,
                  fontWeight: isSel ? FW.semibold : FW.medium,
                  // The label stays ink: the highlighted row sits on the hover fill,
                  // where accent-coloured text falls below 4.5:1. Selection is shown
                  // by the weight and the check mark.
                  color: C.ink,
                  background: isHi ? theme.GLASS.hover : "transparent",
                  cursor: "pointer",
                }}
              >
                <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {o.label}
                </span>
                {isSel && <Icon name="check" size={15} color={C.accent} strokeWidth={2} />}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
