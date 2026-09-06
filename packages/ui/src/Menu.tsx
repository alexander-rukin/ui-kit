/**
 * Menu - a dropdown action menu anchored to a trigger.
 *
 * `trigger` is any element (usually a Button); clicking it toggles the list.
 * `items` are { label, icon?, onClick, danger?, disabled?, divider? }. The panel
 * opens below the trigger (aligned left or right), closes on outside pointerdown,
 * Escape, or after choosing an item. Keyboard: ArrowUp/Down move the highlight
 * (skipping disabled/dividers), Enter/Space activate, Home/End jump, Esc closes
 * and restores focus to the trigger.
 *
 * role="menu" on the panel, role="menuitem" on each item, aria-haspopup /
 * aria-expanded on the trigger wrapper. Colours from the theme; sizing from
 * tokens; both themes.
 */
import { useEffect, useId, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent, ReactNode } from "react";
import { FS, FW, R, SP } from "@rukin/tokens";
import { useTheme } from "./theme";
import { keyframes, ANIM } from "./styles";

export type MenuItem = {
  label: ReactNode;
  icon?: ReactNode;
  onClick?: () => void;
  danger?: boolean;
  disabled?: boolean;
  /** Render a separator ABOVE this item. */
  divider?: boolean;
};

export type MenuProps = {
  trigger: ReactNode;
  items: MenuItem[];
  /** Which edge of the trigger the panel aligns to. Default "left". */
  align?: "left" | "right";
  style?: CSSProperties;
};

export function Menu({ trigger, items, align = "left", style }: MenuProps) {
  const { C, PRIO } = useTheme();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const menuId = useId();

  const enabledIdx = items.map((it, i) => (it.disabled ? -1 : i)).filter((i) => i >= 0);

  // Close on outside pointerdown.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  // Focus the active item when it changes.
  useEffect(() => {
    if (open && active >= 0) itemRefs.current[active]?.focus();
  }, [open, active]);

  const openMenu = () => {
    setOpen(true);
    setActive(enabledIdx[0] ?? -1);
  };
  const close = (restore = true) => {
    setOpen(false);
    setActive(-1);
    if (restore) triggerRef.current?.focus();
  };

  const choose = (it: MenuItem) => {
    if (it.disabled) return;
    it.onClick?.();
    close();
  };

  const move = (dir: 1 | -1) => {
    if (enabledIdx.length === 0) return;
    const pos = enabledIdx.indexOf(active);
    const next = pos < 0 ? (dir === 1 ? 0 : enabledIdx.length - 1) : (pos + dir + enabledIdx.length) % enabledIdx.length;
    setActive(enabledIdx[next]!);
  };

  const onPanelKey = (e: KeyboardEvent) => {
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        move(1);
        break;
      case "ArrowUp":
        e.preventDefault();
        move(-1);
        break;
      case "Home":
        e.preventDefault();
        setActive(enabledIdx[0] ?? -1);
        break;
      case "End":
        e.preventDefault();
        setActive(enabledIdx[enabledIdx.length - 1] ?? -1);
        break;
      case "Escape":
        e.preventDefault();
        close();
        break;
      case "Tab":
        setOpen(false);
        break;
    }
  };

  const onTriggerKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openMenu();
    }
  };

  return (
    <div ref={rootRef} style={{ position: "relative", display: "inline-flex", ...style }}>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => (open ? close(false) : openMenu())}
        onKeyDown={onTriggerKey}
        style={{ border: "none", background: "none", padding: 0, font: "inherit", cursor: "pointer", display: "inline-flex" }}
      >
        {trigger}
      </button>

      {open && (
        <div
          id={menuId}
          role="menu"
          onKeyDown={onPanelKey}
          style={{
            position: "absolute",
            top: "calc(100% + 6px)",
            left: align === "left" ? 0 : undefined,
            right: align === "right" ? 0 : undefined,
            zIndex: 1000,
            minWidth: 180,
            padding: SP[1],
            background: C.card,
            border: `1px solid ${C.hairline}`,
            borderRadius: R.md,
            boxShadow: "0 12px 32px rgba(0,0,0,.18)",
            animation: ANIM.popIn,
          }}
        >
          <style>{keyframes}</style>
          {items.map((it, i) => {
            const on = i === active;
            const color = it.disabled ? C.muted : it.danger ? PRIO.high.fg : C.body;
            return (
              <div key={i}>
                {it.divider && <div style={{ height: 1, background: C.hairline, margin: `${SP[1]}px 0` }} />}
                <button
                  ref={(el) => {
                    itemRefs.current[i] = el;
                  }}
                  role="menuitem"
                  type="button"
                  disabled={it.disabled}
                  tabIndex={on ? 0 : -1}
                  onClick={() => choose(it)}
                  onPointerEnter={() => !it.disabled && setActive(i)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: SP[2],
                    width: "100%",
                    textAlign: "left",
                    border: "none",
                    borderRadius: R.sm,
                    padding: `9px ${SP[3]}px`,
                    fontSize: FS.base,
                    fontWeight: FW.medium,
                    fontFamily: "inherit",
                    color,
                    background: on && !it.disabled ? (it.danger ? `${PRIO.high.dot}18` : C.canvas) : "transparent",
                    cursor: it.disabled ? "not-allowed" : "pointer",
                    opacity: it.disabled ? 0.6 : 1,
                    transition: "background .12s",
                  }}
                >
                  {it.icon && <span style={{ display: "inline-flex", color }}>{it.icon}</span>}
                  <span style={{ flex: 1 }}>{it.label}</span>
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
