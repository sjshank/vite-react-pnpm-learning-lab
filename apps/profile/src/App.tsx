import {Container, Heading, Theme, Link} from "@radix-ui/themes";
import "./App.css";
import {ProfileForm} from "@components/rhf-demo/form";
import {ControlledForm} from "@components/rhf-demo/controlled-form";
import {ProfileWizard} from "@components/rhf-demo/profile-wizard";
import {useSyncExternalStore} from "react";

type ThemeAccess = {
  getSnapshot: () => "light" | "dark";
  subscribe: (callback: () => void) => () => void;
};

const standaloneTheme: ThemeAccess = {
  getSnapshot: () => "dark",
  subscribe: () => () => {},
};

type AppProps = {
  navigate?: (url: string) => void;
  theme?: ThemeAccess;
};

function App({navigate, theme = standaloneTheme}: AppProps) {
  const appearance = useSyncExternalStore(theme.subscribe, theme.getSnapshot);
  return (
    <Theme appearance={appearance} accentColor="teal">
      <Container p="4" m="4">
        <Heading size="2">Profile Page</Heading>
        <p>This is the profile page content.</p>
        <ProfileForm />
        <ControlledForm />
        <ProfileWizard />
        <Link
          m="4"
          href="/"
          onClick={(event) => {
            if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            navigate?.("/");
          }}
        >
          Back to Home
        </Link>
      </Container>
    </Theme>
  );
}

export default App;
