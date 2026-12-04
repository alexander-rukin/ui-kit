/**
 * Menu - a dropdown action menu anchored to a trigger, with optional submenus.
 *
 * `trigger` is any element (usually a Button); clicking it toggles the list.
 * `items` are { label, icon?, onClick, danger?, disabled?, divider?, submenu? }.
 * The panel opens below the trigger (aligned left or right), closes on outside
 * pointerdown, Escape, or after choosing an item. Keyboard: ArrowUp/Down move the
 * highlight (skipping disabled/dividers), Enter/Space activate, Home/End jump,
 * ArrowRight opens a submenu, ArrowLeft/Esc close it, Esc on the root closes and
 * restores focus to the trigger.
 *
 * Submenus open on hover with no delay and use the five-point safe area
 * (useSafeArea): on the way to an open submenu the pointer can cross other items
 * without switching; stop for 50 ms and the item under the pointer wakes up. On
 * touch, tapping an item with a submenu opens it.
 *
 * role="menu" on each panel, role="menuitem" on each item, aria-haspopup /
 * aria-expanded on the trigger and on items with a submenu. Colours from the
 * theme; sizing from tokens; both themes.
 */
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent, ReactNode, RefObject } from "react";
import { FS, FW, R, SP } from "@rukin/tokens";
import { useTheme } from "./theme";
import { GlassLayer } from "./glass";
import { keyframes, ANIM, firstLineBox } from "./styles";
import { Icon } from "./Icon";

/** Label line height; the icon box is exactly one line tall so it centres on line one. */
const LINE = 1.35;
const firstLine = firstLineBox(LINE);
import { useSafeArea } from "./useSafeArea";
import { useFloatingClamp } from "./useFloatingClamp";

export type MenuItem = {
  label: ReactNode;
  icon?: ReactNode;
  onClick?: () => void;
  danger?: boolean;
  disabled?: boolean;
  /** Render a separator ABOVE this item. */
  divider?: boolean;
  /** Nested items: the item opens a submenu to the side instead of acting. */
  submenu?: MenuItem[];
};

export type MenuProps = {
  trigger: ReactNode;
  items: MenuItem[];
  /** Which edge of the trigger the panel aligns to. Default "left". */
  align?: "left" | "right";
  style?: CSSProperties;
};

export function Menu({ trigger, items, align = "left", style }: MenuProps) {
  const [open, setOpen] = useState(false);
  // Bumped on every keyboard open: remounts the panel so focus lands on the
  // first item even when the menu was already open.
  const [openKey, setOpenKey] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  // Close on outside pointerdown.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  const close = (restore = true) => {
    setOpen(false);
    if (restore) triggerRef.current?.focus();
  };

  const onTriggerKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setOpen(true);
      setOpenKey((k) => k + 1);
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
        onClick={() => (open ? close(false) : setOpen(true))}
        onKeyDown={onTriggerKey}
        style={{ border: "none", background: "none", padding: 0, font: "inherit", cursor: "pointer", display: "inline-flex" }}
      >
        {trigger}
      </button>

      {open && (
        <MenuPanel
          key={openKey}
          id={menuId}
          items={items}
          depth={0}
          focusFirst
          position={{
            top: "calc(100% + 6px)",
            left: align === "left" ? 0 : undefined,
            right: align === "right" ? 0 : undefined,
          }}
          onChoose={() => close()}
          onBack={() => close()}
          onTab={() => setOpen(false)}
        />
      )}

    </div>
  );
}

type PanelProps = {
  id?: string;
  items: MenuItem[];
  depth: number;
  /** Highlight + focus the first enabled item on open (keyboard / root open). */
  focusFirst: boolean;
  position: CSSProperties;
  /** An action item was chosen: close the whole menu. */
  onChoose: () => void;
  /** Esc / ArrowLeft: close this panel and return focus to its opener. */
  onBack: () => void;
  onTab: () => void;
  /** The parent's handle on this panel's box (its safe-area target). */
  panelRef?: RefObject<HTMLDivElement>;
  onPointerEnter?: () => void;
};

function MenuPanel({ id, items, depth, focusFirst, position, onChoose, onBack, onTab, panelRef, onPointerEnter }: PanelProps) {
  const { C, PRIO, GLASS } = useTheme();
  const enabledIdx = items.map((it, i) => (it.disabled ? -1 : i)).filter((i) => i >= 0);
  const [active, setActive] = useState(focusFirst ? enabledIdx[0] ?? -1 : -1);
  // `n` grows on every keyboard entry: the submenu remounts and takes focus even
  // when it was already open (re-click, ArrowRight after ArrowLeft-free return).
  const [sub, setSub] = useState<{ index: number; focusFirst: boolean; n: number } | null>(null);
  const entries = useRef(0);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const subRef = useRef<HTMLDivElement>(null);
  const ownRef = useRef<HTMLDivElement>(null);
  const boxRef = panelRef ?? ownRef;
  const safe = useSafeArea(subRef, sub !== null);
  // Which item a deferred hover belongs to: leaving that item drops it, so the
  // timer never wakes an item the pointer is no longer over.
  const pendingIdx = useRef(-1);
  // A submenu opens to the right; without room there, to the left; without room
  // on either side (a phone), over its parent, kept inside the window.
  const [side, setSide] = useState<CSSProperties | null>(null);
  useLayoutEffect(() => {
    const box = boxRef.current;
    const host = box?.parentElement;
    if (depth === 0 || !box || !host) return;
    const w = box.getBoundingClientRect().width;
    const h = host.getBoundingClientRect();
    const W = window.innerWidth;
    const EDGE = 8;
    if (h.right + w + EDGE <= W) return;
    if (h.left - w - EDGE >= 0) setSide({ left: "auto", right: `calc(100% + ${SP[1] + 2}px)` });
    else setSide({ left: Math.max(EDGE, W - w - EDGE) - h.left, right: "auto", top: h.height });
  }, [depth, boxRef]);
  // The root panel opens under its trigger and turns upward when there is no
  // room below; every panel, submenus included, is kept inside the window.
  const flipped = useFloatingClamp(boxRef, true, { flip: depth === 0, dep: side });

  // Focus the active item when it changes (keyboard and hover both move it).
  useEffect(() => {
    if (active >= 0 && !(sub && sub.index === active && sub.focusFirst)) itemRefs.current[active]?.focus();
  }, [active, sub]);

  const openSub = (i: number, kb: boolean) => {
    safe.cancel();
    pendingIdx.current = -1;
    setActive(i);
    setSub({ index: i, focusFirst: kb, n: kb ? ++entries.current : entries.current });
  };

  // A parent item that becomes disabled must not leave its submenu reachable.
  useEffect(() => {
    if (sub && items[sub.index]?.disabled) {
      safe.cancel();
      setSub(null);
    }
  }, [items, sub, safe]); // safe is memoised by the hook

  const choose = (it: MenuItem, i: number) => {
    if (it.disabled) return;
    if (it.submenu) {
      openSub(i, true);
      return;
    }
    it.onClick?.();
    onChoose();
  };

  const move = (dir: 1 | -1) => {
    if (enabledIdx.length === 0) return;
    const pos = enabledIdx.indexOf(active);
    const next = pos < 0 ? (dir === 1 ? 0 : enabledIdx.length - 1) : (pos + dir + enabledIdx.length) % enabledIdx.length;
    setSub(null);
    setActive(enabledIdx[next]!);
  };

  const onKey = (e: KeyboardEvent) => {
    // A submenu is a DOM child of this panel: its keys bubble here, ignore them.
    if (e.target instanceof Node && subRef.current?.contains(e.target)) return;
    const it = items[active];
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
        setSub(null);
        setActive(enabledIdx[0] ?? -1);
        break;
      case "End":
        e.preventDefault();
        setSub(null);
        setActive(enabledIdx[enabledIdx.length - 1] ?? -1);
        break;
      case "ArrowRight":
        if (it?.submenu && !it.disabled) {
          e.preventDefault();
          openSub(active, true);
        }
        break;
      case "ArrowLeft":
        if (depth > 0) {
          e.preventDefault();
          onBack();
        }
        break;
      case "Escape":
        e.preventDefault();
        onBack();
        break;
      case "Tab":
        onTab();
        break;
    }
  };

  return (
    <div
      ref={boxRef}
      id={id}
      role="menu"
      onKeyDown={onKey}
      onPointerEnter={onPointerEnter}
      style={{
        position: "absolute",
        ...position,
        ...(flipped ? { top: "auto", bottom: "calc(100% + 6px)" } : null),
        ...side,
        zIndex: 1000 + depth,
        minWidth: 180,
        padding: SP[1],
        borderRadius: R.md,
        animation: ANIM.popIn,
      }}
    >
      <GlassLayer />
      <style>{keyframes}</style>
      {items.map((it, i) => {
        const on = i === active;
        // The label is ink: on the highlighted row body text read weak. The
        // icon stays one step quieter than the label.
        const color = it.disabled ? C.muted : it.danger ? PRIO.high.fg : C.ink;
        const iconColor = it.disabled ? C.muted : it.danger ? PRIO.high.fg : C.body;
        const subOpen = sub?.index === i && !!it.submenu;
        return (
          <div key={i} style={{ position: "relative" }}>
            {it.divider && <div style={{ height: 1, background: C.hairline, margin: `${SP[1]}px 0` }} />}
            <button
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              role="menuitem"
              type="button"
              disabled={it.disabled}
              aria-haspopup={it.submenu ? "menu" : undefined}
              aria-expanded={it.submenu ? subOpen : undefined}
              tabIndex={on ? 0 : -1}
              onClick={() => choose(it, i)}
              onPointerEnter={(e) => {
                // Touch: a scroll that starts on an item must not open its
                // submenu - taps go through onClick instead.
                if (it.disabled || e.pointerType === "touch") return;
                // Heading for an open submenu? Wait; otherwise switch at once.
                pendingIdx.current = i;
                safe.request(() => {
                  pendingIdx.current = -1;
                  setActive(i);
                  setSub(it.submenu ? { index: i, focusFirst: false, n: entries.current } : null);
                }, e);
              }}
              onPointerLeave={() => {
                if (pendingIdx.current === i) {
                  safe.cancel();
                  pendingIdx.current = -1;
                }
              }}
              style={{
                display: "flex",
                // Icon and chevron sit on the FIRST line of a wrapped label, not
                // in the middle of the block: each gets the height of
                // one text line and centres inside it.
                alignItems: "flex-start",
                lineHeight: LINE,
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
                background: (on || subOpen) && !it.disabled ? (it.danger ? `${PRIO.high.dot}1A` : GLASS.hover) : "transparent",
                cursor: it.disabled ? "not-allowed" : "pointer",
                opacity: it.disabled ? 0.6 : 1,
                transition: "background .12s",
              }}
            >
              {it.icon && <span style={{ ...firstLine, color: iconColor }}>{it.icon}</span>}
              <span style={{ flex: 1 }}>{it.label}</span>
              {it.submenu && (
                <span style={{ ...firstLine, color: C.muted }}>
                  <Icon name="chevron-right" size={16} />
                </span>
              )}
            </button>
            {subOpen && it.submenu && (
              <MenuPanel
                  key={`${i}-${sub!.n}`}
                  panelRef={subRef}
                  onPointerEnter={() => safe.cancel()}
                  items={it.submenu}
                  depth={depth + 1}
                  focusFirst={sub!.focusFirst}
                  position={{ top: -SP[1] - 1, left: `calc(100% + ${SP[1] + 2}px)` }}
                  onChoose={onChoose}
                  onBack={() => {
                    setSub(null);
                    itemRefs.current[i]?.focus();
                  }}
                  onTab={onTab}
                />
            )}
          </div>
        );
      })}
    </div>
  );
}
