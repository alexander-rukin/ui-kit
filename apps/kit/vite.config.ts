import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Showcase for the UI kit. It consumes packages/ui and packages/tokens as
// workspace dependencies. No PWA and no proxy - this is a plain static display
// of the components.
export default defineConfig({
  // The showcase is published to GitHub Pages under /ui-kit/, so the base is
  // pinned here: a bare `vite build` with base=/ would request /assets/... and
  // break on a project page. Override with BASE_URL when hosting elsewhere.
  base: process.env.BASE_URL ?? '/ui-kit/',
  plugins: [react()],
  server: { port: 5175 },
});
