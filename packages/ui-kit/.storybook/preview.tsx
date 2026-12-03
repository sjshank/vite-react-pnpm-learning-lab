import {definePreview} from "@storybook/react-vite";
import addonA11y from "@storybook/addon-a11y";
import addonDocs from "@storybook/addon-docs";
import {Theme} from "@radix-ui/themes";
// @ts-expect-error Vite handles this CSS asset, while the local TypeScript config has no CSS module declaration.
import "@radix-ui/themes/styles.css";

// Configure global preview settings
export default definePreview({
  // Addons to enhance Storybook functionality, such as accessibility checks and documentation support
  addons: [addonA11y(), addonDocs()],
  // Tags provide metadata for the stories, such as enabling automatic documentation generation
  tags: ["autodocs"],
  // Global parameters for Storybook, such as controls and matchers for color and date fields
  // behavior and appearance settings for Storybook components
  parameters: {
    layout: "centered",

    controls: {
      // Enable controls for all props, allowing interactive editing of component properties in the Storybook UI
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
  // Decorators allow you to wrap stories with additional markup or context, such as theming or layout adjustments
  decorators: [
    (Story, context) => (
      // Wrap the story with the Radix UI Theme provider to apply consistent theming across all stories
      <Theme appearance={context.globals.appearance} accentColor="teal" grayColor="slate" radius="medium" scaling="100%" className="app-theme">
        <Story />
      </Theme>
    ),
  ],
  // Initial global settings for Storybook, such as the default appearance (light or dark)
  initialGlobals: {
    appearance: "light",
  },
  // Define global types for Storybook, such as theme or locale settings
  globalTypes: {
    // Global type for appearance (light or dark theme)
    appearance: {
      name: "Theme",
      description: "Global theme for all stories",
      // Toolbar configuration for selecting the appearance (light or dark)
      toolbar: {
        icon: "circlehollow",
        items: ["light", "dark"],
      },
    },
  },
});
