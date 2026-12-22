module.exports = {
  stories: ["../stories/**/*.stories.ts"],
  staticDirs: ["../src/resources"],
  framework: {
    name: "@storybook/react-vite",
    options: {
      builder: {
        viteConfigPath: null,
      },
    },
  },
  addons: [],
  features: {
    backgroundsStoryGlobals: true,
  },
};
