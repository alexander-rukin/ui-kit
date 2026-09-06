/**
 * Showcase chrome - layout helpers used only by the showcase itself (not part of
 * the kit). They read the same theme so the shell tracks light/dark too.
 */
import type { CSSProperties, ReactNode } from "react";
import { FS, FW, R, SP, FONT, useTheme } from "@rukin/ui";

/** Section heading + "what it is / when to use it" doc + live stage + snippet. */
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
    // The section title lives in the showcase's sticky header (App.tsx). It is no
    // longer rendered here to avoid duplication - we only label the section for a11y.
    <section aria-label={title} style={{ maxWidth: 860 }}>
      <p style={{ fontSize: FS.base, color: C.body, lineHeight: 1.55, marginTop: 0 }}>
        {what}
      </p>
      {when && (
        <p style={{ fontSize: FS.sm, color: C.muted, lineHeight: 1.5, marginTop: SP[2] }}>
          <b style={{ color: C.body }}>When:</b> {when}
        </p>
      )}

      <div style={{ marginTop: SP[6] }}>{children}</div>

      <h3 style={{ fontSize: FS.lg, fontWeight: FW.bold, color: C.ink, marginTop: SP[7] }}>
        How to use it
      </h3>
      <CodeBlock code={code} />
    </section>
  );
}

/** A labelled panel that hosts one group of live examples. */
export function Stage({
  label,
  children,
  align = "flex-start",
  padded = true,
}: {
  label?: string;
  children: ReactNode;
  align?: CSSProperties["alignItems"];
  padded?: boolean;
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
          border: `1px solid ${C.hairline}`,
          borderRadius: R.md,
          background: C.canvas,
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

export function CodeBlock({ code }: { code: string }) {
  const { C } = useTheme();
  return (
    <pre
      style={{
        marginTop: SP[3],
        padding: SP[4],
        borderRadius: R.md,
        background: C.dark ? C.canvas : "#0C0C0D",
        color: C.dark ? C.ink : "#E3E3E8",
        border: `1px solid ${C.hairline}`,
        fontSize: FS.sm,
        lineHeight: 1.6,
        fontFamily: "'SF Mono', ui-monospace, Menlo, Consolas, monospace",
        overflowX: "auto",
        whiteSpace: "pre",
      }}
    >
      <code>{code}</code>
    </pre>
  );
}

export const SANS = FONT.sans;
