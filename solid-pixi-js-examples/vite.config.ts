import { defineConfig } from 'vite';
import solidPlugin from 'vite-plugin-solid';

export default defineConfig({
  resolve: {
    dedupe: ['solid-js', 'pixi.js'],
  },
  plugins: [
    solidPlugin({
      include: /App.tsx|index.tsx/,
    }),
    solidPlugin({
      solid: {
        moduleName: "solid-pixi-js",
        generate: "universal",
      }
    }),
  ],
  server: {
    port: 3000,
  },
  build: {
    target: 'esnext',
  },
});
