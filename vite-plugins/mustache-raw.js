const fs = require("node:fs");

module.exports = function mustacheRawPlugin() {
  return {
    name: "mustache-raw",
    enforce: "pre",
    load(id) {
      const filePath = id.split("?")[0];
      if (!filePath.endsWith(".mustache")) {
        return null;
      }

      const source = fs.readFileSync(filePath, "utf-8");
      return `export default ${JSON.stringify(source)};`;
    },
  };
};
