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
  // The stylesheets from @lumina-ui/react are bundled as strings for `lumina-ui init`
  loader: { '.css': 'text' },
})
