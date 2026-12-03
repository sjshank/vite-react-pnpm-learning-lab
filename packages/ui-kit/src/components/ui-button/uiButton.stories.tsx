import type {Meta, StoryObj} from "@storybook/react-vite";
import {UiButton} from ".";
import {expect, fn, userEvent, within} from "storybook/test";

const meta: Meta<typeof UiButton> = {
  // The title of the component in the Storybook sidebar
  title: "UI/UiButton",
  // Tags for the Storybook documentation
  tags: ["autodocs"],
  // The component to be documented in Storybook
  component: UiButton, // Replace with the actual button component import
  argTypes: {
    children: {control: "text"},
    props: {control: "object"},
  },
  // Default arguments for the component
  args: {
    props: {
      type: "button",
    },
    children: "Click Me",
  },
};

// Export the metadata for the Storybook component
// why we export default meta: Storybook uses this to know which component and metadata to display in the sidebar and for rendering the stories correctly
export default meta;

// Define the type for the stories based on the meta object
type Story = StoryObj<typeof meta>;

// Define the default story for the component which uses the default args specified in the meta object
export const Default: Story = {};

export const Cancel: Story = {
  args: {
    children: "Cancel",
    props: {
      type: "button",
      onClick: fn(),
    },
  },
  play: async ({canvasElement, args}) => {
    // You can add interaction tests here if needed
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button", {name: /cancel/i});
    // You can perform interactions with the button here, e.g., click it
    await userEvent.click(button);
    await expect(button).toBeVisible();
    await expect(args.props.onClick).toHaveBeenCalledTimes(1);
  },
};

export const Disabled: Story = {
  // Parameters for the Disabled story, such as layout or backgrounds
  parameters: {
    layout: "padded",
    backgrounds: {
      default: "light",
    },
  },
  args: {
    children: "Disabled with Padded Layout",
    props: {
      type: "button",
      disabled: true,
    },
  },
};

export const LongLabel: Story = {
  args: {
    children: "Continue to review your order and confirm the delivery details",
  },
};
