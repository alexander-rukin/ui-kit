/**
 * Sheet - the bottom-sheet container (grabber + dimmed backdrop + slide-up).
 *
 * Verbatim from the canon shared sheet styles: card background, top corners
 * radius lg, maxHeight 88% (FilterSheet uses 82%), backdrop rgba(0,0,0,.4),
 * "0 -8px 32px" shadow, and the sheetUp/fadeIn timings from MOTION tokens.
 * Content (task detail, filter sections, ...) is composed as children.
 */
import type { CSSProperties, ReactNode } from "react";
import { R } from "@rukin/tokens";
import { useTheme } from "./theme";
import { GlassLayer } from "./glass";
import type { Theme } from "./theme";
import { keyframes, ANIM } from "./styles";
import { usePullToClose } from "./usePullToClose";

export type SheetProps = {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  /** Canon default 88%; FilterSheet passes "82%". */
  maxHeight?: string;
};

export function Sheet({ open, onClose, children, maxHeight = "88%" }: SheetProps) {
  const { C } = useTheme();
  // Pull-to-close lives in the kit hook, same gesture DetailSheet uses: one
  // interaction, one implementation (added 15.08 - these sheets had none).
  const { ref, handlers } = usePullToClose({ onClose });
  if (!open) return null;
  return (
    <>
      <div onClick={onClose} style={overlay} />
      <div ref={ref} style={sheet(maxHeight)} {...handlers}>
        <style>{keyframes}</style>
        <GlassLayer kind="sheet" />
        <div style={grabberWrap}>
          <div style={grabber(C)} />
        </div>
        {children}
      </div>
    </>
  );
}

const overlay: CSSProperties = {
  position: "absolute",
  inset: 0,
  background: "rgba(0,0,0,.4)",
  zIndex: 9,
  animation: ANIM.fadeIn,
};

const sheet = (maxHeight: string): CSSProperties => ({
  position: "absolute",
  left: 0,
  right: 0,
  bottom: 0,
  zIndex: 10,
  borderRadius: `${R.lg}px ${R.lg}px 0 0`,
  maxHeight,
  display: "flex",
  flexDirection: "column",
  animation: ANIM.sheetUp,
  boxShadow: "0 -8px 32px rgba(0,0,0,.24)",
});

const grabberWrap: CSSProperties = {
  padding: "10px 0 2px",
  display: "flex",
  justifyContent: "center",
};

const grabber = (C: Theme["C"]): CSSProperties => ({
  width: 36,
  height: 4.5,
  borderRadius: R.pill,
  background: C.faintLine,
});
