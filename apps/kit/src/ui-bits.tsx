/**
 * Showcase chrome - layout helpers used only by the showcase itself (not part of
 * the kit). They read the same theme so the shell tracks light/dark too.
 */
import type { CSSProperties, ReactNode } from "react";
import { FS, FW, R, SP, FONT, useTheme } from "@rukin/ui";
import { tr } from "./i18n";

/** Section heading + "what it is / when" doc + live stage + connect snippet. */
export function Section({
  title,
  what,
  when,
  children,
  code,
}: {
  title: string;
  what: string;
  when?: string;
  children: ReactNode;
  code: string;
}) {
  const { C } = useTheme();
  return (
    // The section title has moved to the showcase's sticky header (App.tsx). It is no
    // longer rendered here, to avoid a duplicate - we only label the section for a11y.
    <section aria-label={title} style={{ maxWidth: 860 }}>
      <p style={{ fontSize: FS.base, color: C.body, lineHeight: 1.55, marginTop: 0 }}>
        {what}
      </p>
      {when && (
        <p style={{ fontSize: FS.sm, color: C.muted, lineHeight: 1.5, marginTop: SP[2] }}>
          <b style={{ color: C.body }}>{tr("When to use:")}</b> {when}
        </p>
      )}

      <div style={{ marginTop: SP[6] }}>{children}</div>

      <h3 style={{ fontSize: FS.lg, fontWeight: FW.bold, color: C.ink, marginTop: SP[7] }}>
        {tr("Usage")}
      </h3>
      <CodeBlock code={code} />
    </section>
  );
}

/**
 * A labelled panel that hosts one group of live examples.
 *
 * `surface` is what the examples stand on:
 *   card (default) - a card with a visible outline. Controls are tuned for a
 *                    card, so this is where their borders and fills are judged.
 *                    The panel used to be canvas on the canvas page: the same
 *                    colour, a 1.06:1 outline - no visible area at all.
 *   canvas         - the page colour, for things that ARE cards (Card, Tile,
 *                    Notification): on a card they would have nothing to stand
 *                    out from.
 */
export function Stage({
  label,
  children,
  align = "flex-start",
  padded = true,
  surface = "card",
}: {
  label?: string;
  children: ReactNode;
  align?: CSSProperties["alignItems"];
  padded?: boolean;
  surface?: "card" | "canvas";
}) {
  const { C } = useTheme();
  return (
    <div style={{ marginBottom: SP[5] }}>
      {label && (
        <div
          style={{
            fontSize: FS.xs,
            fontWeight: FW.bold,
            letterSpacing: ".04em",
            textTransform: "uppercase",
            color: C.muted,
            marginBottom: SP[2],
          }}
        >
          {label}
        </div>
      )}
      <div
        style={{
          border: `1px solid ${C.faintLine}`,
          borderRadius: R.md,
          background: surface === "card" ? C.card : C.canvas,
          padding: padded ? SP[5] : 0,
          display: "flex",
          flexWrap: "wrap",
          gap: SP[4],
          alignItems: align,
        }}
      >
        {children}
      </div>
    </div>
  );
}

/** Extra indent of a wrapped line's continuation, in characters. */
const HANG = 2;

/**
 * A snippet to copy. Long lines WRAP (with a hanging indent, so a continuation
 * reads as one), they do not scroll: an unmarked horizontal scroll looked like
 * a line cut off at the edge. Every line keeps its own text, leading spaces
 * included, so what is copied is the code as written.
 */
export function CodeBlock({ code }: { code: string }) {
  // The flag comes from the theme, not from C: `C.dark` does not exist, so the
  // dark theme used to take the light theme's branch here.
  const { C, dark } = useTheme();
  return (
    <pre
      style={{
        marginTop: SP[3],
        padding: SP[4],
        borderRadius: R.md,
        // Dark theme: a card, not canvas - canvas is the page colour and the
        // block had no area of its own.
        background: dark ? C.card : "#0C0C0D",
        color: dark ? C.ink : "#E3E3E8",
        border: `1px solid ${C.faintLine}`,
        fontSize: FS.sm,
        lineHeight: 1.6,
        fontFamily: "'SF Mono', ui-monospace, Menlo, Consolas, monospace",
        whiteSpace: "pre-wrap",
        overflowWrap: "anywhere",
      }}
    >
      <code>
        {code.split("\n").map((line, i) => {
          const hang = line.length - line.trimStart().length + HANG;
          return (
            <span
              key={i}
              style={{ display: "block", minHeight: "1.6em", paddingLeft: `${hang}ch`, textIndent: `-${hang}ch` }}
            >
              {line}
            </span>
          );
        })}
      </code>
    </pre>
  );
}

export const SANS = FONT.sans;
