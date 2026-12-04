import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Showcase for the UI kit. It consumes packages/ui and packages/tokens as
// workspace dependencies. No PWA and no proxy - a plain static display of the
// components.
export default defineConfig({
  // The showcase is served from a sub-path, so the base is pinned here: a bare
  // `vite build` with base=/ would request /assets/... from the site root and
  // the page would come up blank. Set KIT_BASE to host it somewhere else.
  base: process.env.KIT_BASE ?? '/ui-kit/',
  plugins: [react()],
  server: { port: 5175 },
});
