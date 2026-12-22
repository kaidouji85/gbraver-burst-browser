const path = require("node:path");
const mustacheRawPlugin = require("./vite-plugins/mustache-raw");

const PROJECT_ROOT = __dirname;
const SOURCE_ROOT = path.join(PROJECT_ROOT, "src");

module.exports = {
  root: SOURCE_ROOT,
  base: "./",
  plugins: [mustacheRawPlugin()],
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
