import {StrictMode} from "react";
import {createRoot} from "react-dom/client";
import "@radix-ui/themes/styles.css";
import "./index.css";
import {Theme} from "@radix-ui/themes";
import App from "./App.tsx";
import {useTheme} from "./hooks/use-theme.ts";

export const Root = () => {
  const {appearance, toggleAppearance} = useTheme();

  return (
    <Theme appearance={appearance} accentColor="teal" grayColor="slate" radius="medium" scaling="100%" className="app-theme">
      <App appearance={appearance} onToggleAppearance={toggleAppearance} />
    </Theme>
  );
};

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Root />
  </StrictMode>,
);
