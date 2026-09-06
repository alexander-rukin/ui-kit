/**
 * Tabs - a horizontal tab bar with an active underline indicator.
 *
 * Controlled (`value` + `onChange`) or uncontrolled (`defaultValue`). Tabs are
 * real buttons with role="tab"; arrow keys move focus/selection along the bar.
 * The active tab takes the accent colour and an accent underline; the rest are
 * muted. Colours from the theme, sizes from tokens; both themes.
 */
import { useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent, ReactNode } from "react";
import { FS, FW, SP } from "@rukin/tokens";
import { useTheme } from "./theme";

export type TabItem = { value: string; label: ReactNode; disabled?: boolean };

export type TabsProps = {
  items: TabItem[];
  /** Controlled active value. */
  value?: string;
  /** Uncontrolled initial value. */
  defaultValue?: string;
  onChange?: (value: string) => void;
  style?: CSSProperties;
};

export function Tabs({ items, value, onChange, defaultValue, style }: TabsProps) {
  const { C } = useTheme();
  const [internal, setInternal] = useState(defaultValue ?? items[0]?.value ?? "");
  const active = value ?? internal;
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (v: string) => {
    if (value === undefined) setInternal(v);
    onChange?.(v);
  };

  const onKeyDown = (e: KeyboardEvent, idx: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const dir = e.key === "ArrowRight" ? 1 : -1;
    // step to the next non-disabled tab, wrapping around
    for (let step = 1; step <= items.length; step++) {
      const j = (idx + dir * step + items.length * step) % items.length;
      const it = items[j];
      if (it && !it.disabled) {
        select(it.value);
        refs.current[j]?.focus();
        break;
      }
    }
  };

  return (
    <div
      role="tablist"
      style={{
        display: "flex",
        gap: SP[1],
        borderBottom: `1px solid ${C.hairline}`,
        ...style,
      }}
    >
      {items.map((it, i) => {
        const on = it.value === active;
        return (
          <button
            key={it.value}
            ref={(el) => {
              refs.current[i] = el;
            }}
            role="tab"
            type="button"
            aria-selected={on}
            tabIndex={on ? 0 : -1}
            disabled={it.disabled}
            onClick={() => !it.disabled && select(it.value)}
            onKeyDown={(e) => onKeyDown(e, i)}
            style={{
              position: "relative",
              border: "none",
              background: "transparent",
              padding: `10px ${SP[3]}px 12px`,
              marginBottom: -1,
              fontSize: FS.base,
              fontWeight: on ? FW.semibold : FW.medium,
              fontFamily: "inherit",
              color: it.disabled ? C.muted : on ? C.accent : C.body,
              cursor: it.disabled ? "not-allowed" : "pointer",
              opacity: it.disabled ? 0.55 : 1,
              transition: "color .15s",
            }}
          >
            {/*
              Reserve the bold width up front: a hidden semibold ghost stacked
              under the visible label (via inline-grid, same cell) fixes the box
              width to the bold measurement, so toggling weight never shifts the
              layout.
            */}
            <span style={{ display: "inline-grid" }}>
              <span
                aria-hidden
                style={{ gridArea: "1 / 1", fontWeight: FW.semibold, visibility: "hidden", height: 0 }}
              >
                {it.label}
              </span>
              <span style={{ gridArea: "1 / 1" }}>{it.label}</span>
            </span>
            <span
              style={{
                position: "absolute",
                left: SP[2],
                right: SP[2],
                bottom: 0,
                height: 2,
                borderRadius: 2,
                background: on ? C.accent : "transparent",
                transition: "background .15s",
              }}
            />
          </button>
        );
      })}
    </div>
  );
}
