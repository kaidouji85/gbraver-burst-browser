import { randomUUID } from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";

const PROJECT_ROOT = path.dirname(fileURLToPath(import.meta.url));

export default {
  root: PROJECT_ROOT,
  base: "./",
  define: {
    GBRAVER_BURST_SW_BUILD_HASH: JSON.stringify(randomUUID()),
  },
  build: {
    target: "es2018",
    outDir: path.join(PROJECT_ROOT, "build/production"),
    emptyOutDir: false,
    rollupOptions: {
      input: path.join(PROJECT_ROOT, "src/js/sw.ts"),
      output: {
        format: "iife",
        name: "GBraverBurstServiceWorker",
        entryFileNames: "sw.js",
        inlineDynamicImports: true,
      },
    },
  },
};
