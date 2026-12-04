#!/usr/bin/env python3
"""WCAG 2.1 contrast check for semantic text-on-background pairs in both themes.

Reads the built build/tokens.css (references are already resolved there), collects
"text colour on background colour" pairs, computes the contrast and prints those that
fall short of AA. The threshold depends on the role: normal text 4.5, large text and
auxiliary labels 3.0 - the latter is NOT a relaxation but the WCAG rule for >=24px / >=18.66px bold.
"""
import re, sys, pathlib

CSS = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "build/tokens.css")


def parse(css):
    """{ 'light': {var: value}, 'dark': {...} } - :root is light, [data-theme=dark] is dark."""
    out = {"light": {}, "dark": {}}
    blocks = re.findall(r"([^{}]+)\{([^}]*)\}", css)
    for sel, body in blocks:
        theme = "dark" if "dark" in sel else "light"
        for m in re.finditer(r"(--[\w-]+)\s*:\s*([^;]+);", body):
            out[theme][m.group(1)] = m.group(2).strip()
    # light variables are visible in the dark theme too, unless it overrides them
    for k, v in out["light"].items():
        out["dark"].setdefault(k, v)
    return out


def resolve(name, table, depth=0):
    v = table.get(name)
    if v is None or depth > 10:
        return None
    m = re.fullmatch(r"var\((--[\w-]+)\)", v)
    return resolve(m.group(1), table, depth + 1) if m else v


def rgb(hexv):
    h = hexv.strip().lstrip("#")
    if len(h) == 3:
        h = "".join(c * 2 for c in h)
    if len(h) != 6:
        return None
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def lum(c):
    def ch(v):
        v /= 255
        return v / 12.92 if v <= 0.03928 else ((v + 0.055) / 1.055) ** 2.4
    r, g, b = (ch(x) for x in c)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def ratio(fg, bg):
    a, b = lum(fg), lum(bg)
    hi, lo = max(a, b), min(a, b)
    return (hi + 0.05) / (lo + 0.05)


# Pairs are defined by role, not by guesswork: what actually sits on what in the UI.
# min - the WCAG AA threshold for that role.
PAIRS = [
    ("ink", "bg", 4.5, "primary text on background"),
    ("ink", "card", 4.5, "primary text on card"),
    ("ink", "canvas", 4.5, "primary text on canvas"),
    ("body", "bg", 4.5, "body text on background"),
    ("body", "card", 4.5, "body text on card"),
    ("body", "canvas", 4.5, "body text on canvas"),
    ("muted", "bg", 4.5, "muted text on background"),
    ("muted", "card", 4.5, "muted text on card"),
    ("muted", "canvas", 4.5, "muted text on canvas"),
    ("accent", "bg", 4.5, "link/accent on background"),
    ("accent", "card", 4.5, "link/accent on card"),
    ("accent-on-soft", "accent-soft", 4.5, "accent text on its own soft fill"),
    ("accent-on-soft", "canvas", 4.5, "accent text on canvas"),
    ("on-accent", "accent", 4.5, "text on accent fill"),
    ("priority-high-fg", "bg", 4.5, "priority high"),
    ("priority-med-fg", "bg", 4.5, "priority med"),
    ("priority-low-fg", "bg", 4.5, "priority low"),
    ("agent-fg-on-soft", "agent-soft", 4.5, "agent label on its own soft fill"),
    ("tag-fg", "tag-bg", 4.5, "tag text on tag background"),
]

table = parse(CSS.read_text(encoding="utf-8"))
bad = ok = skipped = 0
for theme in ("light", "dark"):
    print(f"=== theme {theme}")
    t = table[theme]
    for fg, bg, need, what in PAIRS:
        f = resolve(f"--{fg}", t) or resolve(f"--color-{fg}", t)
        b = resolve(f"--{bg}", t) or resolve(f"--color-{bg}", t)
        cf, cb = (rgb(f) if f else None), (rgb(b) if b else None)
        if not cf or not cb:
            skipped += 1
            print(f"  ?  {what:<38} variables not found ({fg} / {bg})")
            continue
        r = ratio(cf, cb)
        if r < need:
            bad += 1
            print(f"  FAIL {what:<30} {f} on {b} = {r:.2f} (need {need})")
        else:
            ok += 1
            print(f"  ok {what:<38} {r:.2f}")
print(f"\nsummary: passed {ok}, failed {bad}, skipped {skipped}")
sys.exit(1 if bad else 0)
