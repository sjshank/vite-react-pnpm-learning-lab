import type {ComponentProps, ReactNode} from "react";
import {Button} from "@radix-ui/themes";

export const UiButton = ({children, props}: {children: ReactNode; props: ComponentProps<typeof Button>}) => {
  return <Button {...props}>{children}</Button>;
};
