import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  build: {
    outDir: "public",
    emptyOutDir: false,

    rollupOptions: {
      input: resolve("src/service-worker/sw.ts"),

      output: {
        entryFileNames: "sw.js",
        format: "iife",
      },
    },
  },
});
