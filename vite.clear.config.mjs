import path from "node:path";

/** プロジェクトルートの絶対パス */
const PROJECT_ROOT = import.meta.dirname;
/** srcの絶対パス */
const SOURCE_ROOT = path.join(PROJECT_ROOT, "src");

/** vite設定 */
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
