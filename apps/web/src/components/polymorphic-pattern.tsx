import {Section} from "@radix-ui/themes";

type PolymorphicComponentProps = {
  as?: React.ElementType;
  children?: React.ReactNode;
};

export const PolymorphicPattern = ({as: Component = "div", children}: PolymorphicComponentProps) => {
  return <Component>{children}</Component>;
};

export const PolymorphicPatternExample = () => {
  return <PolymorphicPattern as={Section}>This is a polymorphic section</PolymorphicPattern>;
};
