import {Box, Heading} from "@radix-ui/themes";

type HelloWorldProps = {
  message?: string;
};

export const HelloWorld = ({message}: HelloWorldProps) => {
  return (
    <Box m="4">
      <Heading size="4">Hello - {message}</Heading>
    </Box>
  );
};
