const path = require("node:path");
const { randomUUID } = require("node:crypto");
const mustacheRawPlugin = require("./vite-plugins/mustache-raw");

const PROJECT_ROOT = __dirname;

module.exports = {
  root: PROJECT_ROOT,
  base: "./",
  plugins: [mustacheRawPlugin()],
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
