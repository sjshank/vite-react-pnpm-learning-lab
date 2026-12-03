import {defineMain} from "@storybook/react-vite/node";

// Main configuration for Storybook, defining stories, addons, and framework settings
export default defineMain({
  // Configure where stories live within the project, specifying the file patterns to include as Storybook stories
  stories: ["../src/**/*.mdx", "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"],
  // Addons to enhance Storybook functionality, such as accessibility checks and documentation support
  // Addons are listed here to extend Storybook's capabilities with additional features
  addons: ["@chromatic-com/storybook", "@storybook/addon-vitest", "@storybook/addon-a11y", "@storybook/addon-docs"],
  // Specify the framework to use for Storybook, in this case React with Vite integration
  framework: "@storybook/react-vite",
});
