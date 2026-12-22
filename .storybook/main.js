const mustacheRawPlugin = require("../vite-plugins/mustache-raw");

module.exports = {
  stories: ["../stories/**/*.stories.ts"],
  staticDirs: ["../src/resources"],
  viteFinal: async (config) => {
    return {
      ...config,
      plugins: [...(config.plugins ?? []), mustacheRawPlugin()],
    };
  },
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
  addons: [],
  features: {
    backgroundsStoryGlobals: true,
  },
};
