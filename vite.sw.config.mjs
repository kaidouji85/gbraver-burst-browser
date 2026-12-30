import { randomUUID } from "node:crypto";
import path from "node:path";

/** プロジェクトルートの絶対パス */
const PROJECT_ROOT = import.meta.dirname;

/** vite設定 */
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
