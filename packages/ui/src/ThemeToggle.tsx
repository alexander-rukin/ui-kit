/**
 * ThemeToggle - the light/dark theme button. It used to be copied into seven apps
 * as standalone SVGs (one of them on a hand-rolled button instead of the kit's),
 * so the same pair of icons lived in seven places. The theme state stays with the
 * app - this component only renders the button.
 */
import { Button } from "./Button";

export type ThemeToggleProps = {
  dark: boolean;
  onToggle: () => void;
  title?: string;
};

export function ThemeToggle({ dark, onToggle, title = "Theme" }: ThemeToggleProps) {
  return (
    <Button variant="icon" tone="surface" onClick={onToggle} title={title}>
      {dark ? (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <circle cx="12" cy="12" r="4.5" />
          <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
        </svg>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z" />
        </svg>
      )}
    </Button>
  );
}
