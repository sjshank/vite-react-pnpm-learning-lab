import type {ComponentProps, ReactNode} from "react";

export const UiButton = ({children, props}: {children: ReactNode; props: ComponentProps<"button">}) => {
  return <button {...props}>{children}</button>;
};
