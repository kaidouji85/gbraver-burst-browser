import path from "node:path";
import { fileURLToPath } from "node:url";

const PROJECT_ROOT = path.dirname(fileURLToPath(import.meta.url));
const SOURCE_ROOT = path.join(PROJECT_ROOT, "src");

export default {
  root: SOURCE_ROOT,
  base: "./",
  build: {
    target: "es2018",
    outDir: path.join(PROJECT_ROOT, "build/production"),
    emptyOutDir: false,
    rollupOptions: {
      input: path.join(SOURCE_ROOT, "clear.html"),
      output: {
        entryFileNames: "clear.js",
        assetFileNames: "assets/[name]-[hash][extname]",
      },
    },
  },
};
