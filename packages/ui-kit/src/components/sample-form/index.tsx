import {Box, Heading, Section, TextField, Flex} from "@radix-ui/themes";
import {UiButton} from "../ui-button";

type SampleFormProps = {
  onSubmit?: (e: React.SyntheticEvent) => void;
  submitButtonText?: string;
};

export const SampleNameEmailForm = ({onSubmit, submitButtonText = "Submit"}: SampleFormProps) => {
  const handleSubmit = (e: React.SyntheticEvent) => {
    e.preventDefault();
    console.log("Form submitted");
    onSubmit?.(e);
  };
  return (
    // add flex & justify center for section using radix ui themes Section component
    <Section width={"500px"}>
      <Heading size="6" as="h2">
        Sample Name-Email Form
      </Heading>

      <form onSubmit={(e) => handleSubmit(e)}>
        <Flex direction="column" gap="3" m="3">
          <Box>
            <TextField.Root id="name" name="name" placeholder="Enter your name" />
          </Box>
          <Box>
            <TextField.Root id="email" name="email" type="email" placeholder="Enter your email" />
          </Box>
          <UiButton
            props={{
              type: "submit",
              onClick: (e: React.SyntheticEvent) => handleSubmit(e),
            }}
          >
            {submitButtonText}
          </UiButton>
        </Flex>
      </form>
    </Section>
  );
};
