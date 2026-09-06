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
import { FS, FW, R, SP } from "@rukin/tokens";
import { useTheme } from "./theme";
import { Icon } from "./Icon";

export type SelectOption = { value: string; label: string };

type SelectBaseProps = {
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
  const { options, placeholder = "Select…", disabled, width, id, style } = props;
  const multiple = props.multiple === true;
  const { C } = useTheme();
  const autoId = useId();
  const listId = `${id ?? autoId}-list`;
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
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

  const hasValue = selectedValues.length > 0;

  const trigger: CSSProperties = {
    width: width ?? "100%",
    boxSizing: "border-box",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: SP[2],
    border: `1.5px solid ${open ? C.accent : C.hairline}`,
    borderRadius: R.md,
    padding: "10px 14px",
    minHeight: 46,
    fontSize: FS.base,
    fontWeight: FW.medium,
    fontFamily: "inherit",
    background: disabled ? C.canvas : C.card,
    color: hasValue ? (disabled ? C.muted : C.ink) : C.muted,
    cursor: disabled ? "not-allowed" : "pointer",
    boxShadow: open ? `0 0 0 3px ${C.accentSoft}` : "none",
    transition: "border-color .2s, box-shadow .2s",
  };

  const tag: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    gap: 4,
    padding: "2px 8px",
    borderRadius: R.pill,
    background: C.accentSoft,
    color: C.accent,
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
    background: C.accent,
    color: "#fff",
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
    background: C.canvas,
    color: C.muted,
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
        return <span style={allChip}>All ({options.length})</span>;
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
                aria-label={`Remove ${o.label}`}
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
                  marginRight: -2,
                  cursor: "pointer",
                  borderRadius: R.pill,
                }}
              >
                <Icon name="x" size={13} color={C.accent} strokeWidth={2.4} />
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
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        disabled={disabled}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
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
          id={listId}
          role="listbox"
          aria-multiselectable={multiple || undefined}
          style={{
            position: "absolute",
            top: "calc(100% + 6px)",
            left: 0,
            right: 0,
            zIndex: 20,
            margin: 0,
            padding: SP[1],
            listStyle: "none",
            background: C.card,
            border: `1px solid ${C.hairline}`,
            borderRadius: R.md,
            boxShadow: "0 8px 24px rgba(0,0,0,.16)",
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
                background: allHover ? C.canvas : "transparent",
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
                  border: `1.5px solid ${allSelected || someSelected ? C.accent : C.hairline}`,
                  background: allSelected || someSelected ? C.accent : C.card,
                  color: "#fff",
                }}
              >
                {allSelected ? (
                  <Icon name="check" size={13} color="#fff" strokeWidth={2.4} />
                ) : someSelected ? (
                  <Icon name="minus" size={13} color="#fff" strokeWidth={2.4} />
                ) : null}
              </span>
              <span style={{ flex: 1 }}>Select all</span>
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
                  color: isSel ? C.accent : C.ink,
                  background: isHi ? C.canvas : "transparent",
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
                      border: `1.5px solid ${isSel ? C.accent : C.hairline}`,
                      background: isSel ? C.accent : C.card,
                      color: "#fff",
                    }}
                  >
                    {isSel && <Icon name="check" size={13} color="#fff" strokeWidth={2.4} />}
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
