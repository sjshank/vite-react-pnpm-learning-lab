import {useEffect, useState, lazy, Suspense, useSyncExternalStore} from "react";
import "./App.css";
import {SampleNameEmailForm, UiButton} from "@learning/ui-kit";
import type {Task} from "@learning/types";
import {useDisclosure} from "./hooks/use-disclousre";
import {PolymorphicPatternExample} from "./components/polymorphic-pattern";
import {Section, Box, Heading, Text, Button, Link} from "@radix-ui/themes";
import {AuthContext} from "@learning/shared/context";
import {navigateToUrl} from "single-spa";
import {UserSummaryWidget} from "./components/user-summary-widget";

const Task = lazy(() => import("app-tasks/components").then((module) => ({default: module.Tasks})));
const HelloWorld = lazy(() =>
  import("app-tasks/components").then((module) => ({
    default: module.HelloWorld,
  })),
);

const subscribeToRoute = (callback: () => void) => {
  window.addEventListener("single-spa:routing-event", callback);
  return () => window.removeEventListener("single-spa:routing-event", callback);
};

const getPathname = () => {
  return window.location.pathname;
};

type AppProps = {
  appearance: "dark" | "light";
  onToggleAppearance: () => void;
};

const App = ({appearance, onToggleAppearance}: AppProps) => {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const {isOpen, onToggle} = useDisclosure();
  const [count, setCount] = useState(0);
  const [tasks] = useState<Task[]>([
    {
      id: "1",
      title: "Sample Task",
      status: "todo",
    },
  ]);

  const pathname = useSyncExternalStore(subscribeToRoute, getPathname);
  const isProfile = pathname === "/profile" || pathname.startsWith("/profile/");
  const isUsers = pathname === "/users" || pathname.startsWith("/users/");

  useEffect(() => {
    fetch("/api/tasks")
      .then((response) => response.json())
      .then((data) => console.log(data));
  }, []);

  return (
    <>
      <Box className="theme-control">
        <Button variant="soft" onClick={onToggleAppearance}>
          Switch to {appearance === "dark" ? "light" : "dark"} mode
        </Button>
      </Box>
      <Section id="center">
        <Box>
          <Heading as="h2">Get started with React + Radix UI + RHF</Heading>
        </Box>
        <UiButton
          props={{
            type: "button",
            className: "counter",
            onClick: () => setCount((count) => count + 1),
          }}
        >
          Count is {count}
        </UiButton>
      </Section>

      <Section>
        <UserSummaryWidget />
      </Section>

      {/* Headless and accessible components
Separate interaction and accessibility behavior from visuals. Build a reusable dialog or menu that manages keyboard interaction and focus, while allowing different styling. */}
      <Button id="disclosure-toggle" onClick={onToggle}>
        {isOpen ? "Close Disclosure" : "Open Disclosure"}
      </Button>
      <Section aria-expanded={isOpen} aria-controls={"disclosure-toggle"} hidden={!isOpen}>
        Disclosure Section - Headless hook example
      </Section>
      <AuthContext.Provider value={{isLoggedIn, logout: () => setIsLoggedIn(!isLoggedIn)}}>
        <Suspense fallback={<div>Loading components...</div>}>
          <Task />
          <HelloWorld message="Hello from Web" />
        </Suspense>
      </AuthContext.Provider>
      <Box>
        {tasks.map((task) => (
          <Box key={task.id}>
            <Heading as="h2">{task.title}</Heading>
            <Text as="p">Status: {task.status}</Text>
          </Box>
        ))}
      </Box>
      <PolymorphicPatternExample />
      <SampleNameEmailForm submitButtonText="Save" />
      <div style={{display: "flex", gap: "1rem", justifyContent: "center"}}>
        {!isProfile && (
          <Link
            m="4"
            href="/profile"
            onClick={(event) => {
              if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              navigateToUrl("/profile");
            }}
          >
            Route to Profile
          </Link>
        )}
        {!isUsers && (
          <Link
            m="4"
            href="/users"
            onClick={(event) => {
              if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              navigateToUrl("/users");
            }}
          >
            Route to Users
          </Link>
        )}
      </div>
      {isProfile && <Box p="4">Profile Section will Rendered below</Box>}
      {isUsers && <Box p="4">Users Section will Rendered below</Box>}
    </>
  );
};

export default App;
