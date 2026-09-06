/**
 * FormField - a labelled wrapper that gives any control the same label /
 * requirement / hint / error scaffolding and wires up the a11y relationships.
 *
 * It generates an id, renders a <label htmlFor> above the control, and clones
 * the single child control to inject that `id`, `aria-describedby` (pointing at
 * the hint and/or error text) and `aria-invalid` when in error. A `*` marks
 * required fields; `error` (a string) replaces the hint with a red message.
 *
 * Wrap Input / Textarea / Select / Combobox / DatePicker etc. so they present
 * consistently on a form. Colours from the theme; sizes from tokens.
 */
import { cloneElement, isValidElement, useId } from "react";
import type { CSSProperties, ReactElement, ReactNode } from "react";
import { FS, FW, SP } from "@rukin/tokens";
import { useTheme } from "./theme";

export type FormFieldProps = {
  label?: string;
  /** Marks the field required: appends a red * and sets aria-required on the control. */
  required?: boolean;
  /** Helper text under the control (hidden when `error` is set). */
  hint?: ReactNode;
  /** Error message under the control (red) + red control via aria-invalid. */
  error?: ReactNode;
  /** The control element (Input, Select, …). Cloned to receive id + aria wiring. */
  children: ReactNode;
  /** Override the generated control id. */
  id?: string;
  style?: CSSProperties;
};

export function FormField({ label, required, hint, error, children, id, style }: FormFieldProps) {
  const { C, PRIO } = useTheme();
  const autoId = useId();
  const controlId = id ?? `${autoId}-control`;
  const hintId = `${autoId}-hint`;
  const errId = `${autoId}-err`;
  const hasError = Boolean(error);
  const danger = PRIO.high.dot;

  const describedBy = [hasError ? errId : null, hint ? hintId : null].filter(Boolean).join(" ") || undefined;

  // Inject id + aria onto the single control child (no-op for children that
  // don't forward these; native inputs pick them up directly).
  const control = isValidElement(children)
    ? cloneElement(children as ReactElement<Record<string, unknown>>, {
        id: (children.props as Record<string, unknown>).id ?? controlId,
        "aria-describedby": describedBy,
        "aria-invalid": hasError || undefined,
        "aria-required": required || undefined,
      })
    : children;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: SP[2], ...style }}>
      {label && (
        <label htmlFor={controlId} style={{ fontSize: FS.sm, fontWeight: FW.semibold, color: C.body }}>
          {label}
          {required && <span style={{ color: danger, marginLeft: 3 }} aria-hidden="true">*</span>}
        </label>
      )}
      {control}
      {hasError ? (
        <span id={errId} style={{ fontSize: FS.xs, fontWeight: FW.medium, color: danger }}>
          {error}
        </span>
      ) : (
        hint && (
          <span id={hintId} style={{ fontSize: FS.xs, fontWeight: FW.medium, color: C.muted }}>
            {hint}
          </span>
        )
      )}
    </div>
  );
}
