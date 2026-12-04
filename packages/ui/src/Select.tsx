/**
 * Select - a dropdown choice list, single or multi.
 *
 * A trigger button shows the current value(s); clicking (or Space/Enter/Arrow)
 * opens a floating list of options. Arrow keys move a highlight, Enter/Space
 * selects, Escape closes, and a click outside dismisses it. States: closed /
 * open / disabled. Options come from an array of { value, label }.
 *
 * `multiple` switches to multi-select: `value` is a string[], choosing an option
 * toggles it (the list stays open), selected options carry a check in the list
 * and show as tags in the trigger. Single mode is unchanged (`value` a string,
 * choosing closes the list). Colours from the theme, radii/sizes from tokens;
 * both themes.
 *
 * A custom (non-native) control is used so the visual matches the kit in both
 * themes; keyboard and outside-click behaviour are handled explicitly, and the
 * listbox/option roles are set for assistive tech.
 */
import { useEffect, useId, useRef, useState } from "react";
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

export type SelectOption = { value: string; label: string };

type SelectBaseProps = FieldAria & {
  options: SelectOption[];
  placeholder?: string;
  disabled?: boolean;
  /** Trigger width; defaults to fit content within its container. */
  width?: number | string;
  id?: string;
  style?: CSSProperties;
};

type SingleSelectProps = SelectBaseProps & {
  multiple?: false;
  value?: string;
  onChange?: (value: string) => void;
};

type MultiSelectProps = SelectBaseProps & {
  multiple: true;
  value?: string[];
  onChange?: (value: string[]) => void;
};

export type SelectProps = SingleSelectProps | MultiSelectProps;

export function Select(props: SelectProps) {
  const t = useKitT();
  const { options, disabled, width, id, style } = props;
  const placeholder = props.placeholder ?? t("selectPlaceholder");
  const multiple = props.multiple === true;
  const invalid = Boolean(props["aria-invalid"]);
  const theme = useTheme();
  const { C, PRIO } = theme;
  const autoId = useId();
  const listId = `${id ?? autoId}-list`;
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  // No room under the field: the list opens above it; it never leaves the window.
  const listRef = useRef<HTMLUListElement>(null);
  const up = useFloatingClamp(listRef, open, { flip: true });
  const [highlight, setHighlight] = useState(0);
  const [allHover, setAllHover] = useState(false);

  const selectedValues: string[] = multiple
    ? Array.isArray(props.value)
      ? props.value
      : []
    : props.value != null
      ? [props.value]
      : [];
  const isSelected = (v: string) => selectedValues.includes(v);
  const selectedIdx = options.findIndex((o) => isSelected(o.value));
  const selectedOptions = options.filter((o) => isSelected(o.value));

  // Close on outside click.
  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open]);

  const openList = () => {
    if (disabled) return;
    setHighlight(selectedIdx >= 0 ? selectedIdx : 0);
    setOpen(true);
  };

  const choose = (i: number) => {
    const o = options[i];
    if (!o) return;
    if (multiple) {
      const next = isSelected(o.value)
        ? selectedValues.filter((v) => v !== o.value)
        : [...selectedValues, o.value];
      props.onChange?.(next);
      // stay open so more items can be toggled
    } else {
      props.onChange?.(o.value);
      setOpen(false);
    }
  };

  // Remove one value straight from a trigger tag, without opening the list.
  const removeValue = (v: string) => {
    if (!props.multiple) return;
    props.onChange?.(selectedValues.filter((x) => x !== v));
  };

  // "Select all" affordance for multi mode: toggles every option at once.
  const allSelected =
    multiple && options.length > 0 && options.every((o) => isSelected(o.value));
  // Partial selection (some but not all) drives the indeterminate indicator.
  const someSelected = multiple && selectedValues.length > 0 && !allSelected;
  const toggleAll = () => {
    if (!props.multiple) return;
    props.onChange?.(allSelected ? [] : options.map((o) => o.value));
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (disabled) return;
    if (!open) {
      if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") {
        e.preventDefault();
        openList();
      }
      return;
    }
    if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlight((h) => Math.min(options.length - 1, h + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlight((h) => Math.max(0, h - 1));
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      choose(highlight);
    }
  };

  // By the options that matched, not by the raw value: `value=""` (the usual
  // "nothing chosen yet" state) is a value but selects nothing, and the trigger
  // came out empty instead of showing the placeholder.
  const hasValue = selectedOptions.length > 0;

  const { hover, hoverProps } = useHover(disabled);
  const trigger: CSSProperties = {
    width: width ?? "100%",
    boxSizing: "border-box",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: SP[2],
    // Same order as Input: disabled < default < focus; error (from a wrapping
    // FormField) wins over all of them.
    border: `1.5px solid ${fieldBorder(C, { invalid, focused: open, disabled, hover }, PRIO.high.dot)}`,
    borderRadius: R.md,
    padding: `10px ${FIELD_PAD_X}px`,
    minHeight: SIZE.field,
    // The field size: a value reads the same in a Select and in an Input.
    fontSize: FS.field,
    fontWeight: FW.medium,
    fontFamily: "inherit",
    background: disabled ? C.canvas : C.card,
    color: hasValue ? (disabled ? C.muted : C.ink) : C.muted,
    cursor: disabled ? "not-allowed" : "pointer",
    boxShadow: open && !invalid ? `0 0 0 3px ${C.accentSoft}` : "none",
    transition: "border-color .2s, box-shadow .2s",
  };

  const tag: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    gap: 4,
    padding: "2px 8px",
    borderRadius: R.pill,
    background: C.accentSoft,
    color: C.accentOnSoft,
    fontSize: FS.xs,
    fontWeight: FW.semibold,
    maxWidth: 140,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  };

  // Summary chip shown when every option is selected ("All (N)").
  const allChip: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    padding: "3px 11px",
    borderRadius: R.pill,
    background: C.accentFill,
    color: C.onAccent,
    fontSize: FS.xs,
    fontWeight: FW.semibold,
    whiteSpace: "nowrap",
  };

  // Overflow counter ("+K") when more than MAX_TAGS values are selected.
  const moreChip: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    padding: "3px 8px",
    borderRadius: R.pill,
    // hover, not canvas: canvas on the white trigger is 1.08:1. Body text,
    // because muted on the hover fill is under 4.5:1.
    background: C.hover,
    color: C.body,
    fontSize: FS.xs,
    fontWeight: FW.semibold,
    whiteSpace: "nowrap",
  };

  const MAX_TAGS = 2;

  const renderTriggerLabel = () => {
    if (!hasValue) return <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{placeholder}</span>;
    if (multiple) {
      // Every option selected -> collapse to a single "All (N)" summary chip.
      if (allSelected) {
        return <span style={allChip}>{t("allCount", { n: options.length })}</span>;
      }
      // Otherwise: up to MAX_TAGS removable tags, then a "+K" overflow chip.
      const shown = selectedOptions.slice(0, MAX_TAGS);
      const overflow = selectedOptions.length - shown.length;
      return (
        <span style={{ display: "flex", flexWrap: "wrap", gap: 6, minWidth: 0 }}>
          {shown.map((o) => (
            <span key={o.value} style={tag}>
              <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", minWidth: 0 }}>
                {o.label}
              </span>
              <span
                role="button"
                aria-label={t("remove", { name: o.label })}
                onPointerDown={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  removeValue(o.value);
                }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  // The Tag rule: the ink of the × ends as far from the chip's
                  // edge as the text starts from the other one (8px). The
                  // glyph is 6px in this 12px box, so the box goes 3px out.
                  // (Tag itself cannot stand here: its × is a <button>, and
                  // this chip lives inside the trigger button.)
                  marginRight: -3,
                  cursor: "pointer",
                  borderRadius: R.pill,
                }}
              >
                <Icon name="x" size={12} color={C.accentOnSoft} strokeWidth={2} />
              </span>
            </span>
          ))}
          {overflow > 0 && <span style={moreChip}>+{overflow}</span>}
        </span>
      );
    }
    return (
      <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
        {selectedOptions[0]?.label}
      </span>
    );
  };

  return (
    <div ref={rootRef} style={{ position: "relative", width: width ?? "100%", ...style }}>
      <button
        type="button"
        id={id}
        // A select-only combobox (ARIA 1.2), not a plain button: the button
        // role does not support aria-required, and the browser dropped it
        // from the accessibility tree. The role also exposes the chosen value.
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-invalid={invalid || undefined}
        aria-describedby={props["aria-describedby"]}
        aria-required={props["aria-required"]}
        disabled={disabled}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
        {...hoverProps}
        style={trigger}
      >
        {renderTriggerLabel()}
        <Icon
          name="chevron-down"
          size={16}
          color={C.muted}
          style={{
            flexShrink: 0,
            transform: open ? "rotate(180deg)" : "none",
            transition: "transform .2s",
          }}
        />
      </button>

      {open && (
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          aria-multiselectable={multiple || undefined}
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
          {multiple && (
            <li
              role="option"
              aria-selected={allSelected}
              onMouseEnter={() => setAllHover(true)}
              onMouseLeave={() => setAllHover(false)}
              onClick={toggleAll}
              style={{
                display: "flex",
                alignItems: "center",
                gap: SP[2],
                padding: "10px 12px",
                marginBottom: SP[1],
                paddingBottom: SP[3],
                borderBottom: `1px solid ${C.hairline}`,
                borderRadius: R.sm,
                fontSize: FS.base,
                fontWeight: FW.semibold,
                color: C.ink,
                background: allHover ? theme.GLASS.hover : "transparent",
                cursor: "pointer",
              }}
            >
              <span
                aria-hidden
                style={{
                  width: 18,
                  height: 18,
                  flexShrink: 0,
                  borderRadius: R.sm - 4,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: `1.5px solid ${allSelected || someSelected ? C.accentFill : C.controlBorder}`,
                  background: allSelected || someSelected ? C.accentFill : C.card,
                  color: C.onAccent,
                }}
              >
                {allSelected ? (
                  <Icon name="check" size={13} color={C.onAccent} strokeWidth={2.4} />
                ) : someSelected ? (
                  <Icon name="minus" size={13} color={C.onAccent} strokeWidth={2.4} />
                ) : null}
              </span>
              <span style={{ flex: 1 }}>{t("selectAll")}</span>
            </li>
          )}
          {options.map((o, i) => {
            const isSel = isSelected(o.value);
            const isHi = i === highlight;
            return (
              <li
                key={o.value}
                role="option"
                aria-selected={isSel}
                onMouseEnter={() => setHighlight(i)}
                onClick={() => choose(i)}
                style={{
                  display: "flex",
                  alignItems: "center",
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
                {multiple && (
                  <span
                    aria-hidden
                    style={{
                      width: 18,
                      height: 18,
                      flexShrink: 0,
                      borderRadius: R.sm - 4,
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: `1.5px solid ${isSel ? C.accentFill : C.controlBorder}`,
                      background: isSel ? C.accentFill : C.card,
                      color: C.onAccent,
                    }}
                  >
                    {isSel && <Icon name="check" size={13} color={C.onAccent} strokeWidth={2.4} />}
                  </span>
                )}
                <span style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {o.label}
                </span>
                {!multiple && isSel && <Icon name="check" size={15} color={C.accent} strokeWidth={2} />}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
