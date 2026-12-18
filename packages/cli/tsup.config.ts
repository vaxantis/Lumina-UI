import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  dts: false,
  splitting: false,
  sourcemap: false,
  clean: true,
  banner: {
    js: '#!/usr/bin/env node',
  },
  external: [],
  // tokens.css from @lumina-ui/react is bundled as a string for `lumina-ui init`
  loader: { '.css': 'text' },
})
