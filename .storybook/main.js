module.exports = {
  stories: ["../stories/**/*.stories.ts"],
  staticDirs: ["../src/resources"],
  viteFinal: async (config) => {
    return {
      ...config,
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
