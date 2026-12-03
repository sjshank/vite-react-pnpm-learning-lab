import type {Meta, StoryObj} from "@storybook/react-vite";
import {SampleNameEmailForm} from ".";

const meta: Meta<typeof SampleNameEmailForm> = {
  title: "Components/SampleNameEmailForm",
  component: SampleNameEmailForm,
  decorators: [
    (Story) => (
      <div style={{padding: "2rem"}}>
        <Story />
      </div>
    ),
  ],
  args: {
    submitButtonText: "Submit",
    onSubmit: (e: React.SyntheticEvent) => {
      e.preventDefault();
      console.log("Default Form submitted");
    },
  },
};

export default meta;

type Story = StoryObj<typeof SampleNameEmailForm>;

export const Default: Story = {};

export const WithCustomSubmitText: Story = {
  args: {
    submitButtonText: "Send",
    onSubmit: (e: React.SyntheticEvent) => {
      e.preventDefault();
      alert("Communication sent");
    },
  },
};
