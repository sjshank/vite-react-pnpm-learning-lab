import {useEffect, useState, lazy, Suspense} from "react";
import "./App.css";
import {SampleNameEmailForm, UiButton} from "@learning/ui-kit";
import type {Task} from "@learning/types";
import {useDisclosure} from "./hooks/use-disclousre";
import {PolymorphicPatternExample} from "./components/polymorphic-pattern";
import {Section, Box, Heading, Text, Button} from "@radix-ui/themes";
import {ProfileForm} from "./components/rhf-demo/form";
import {ControlledForm} from "./components/rhf-demo/controlled-form";
import {ProfileWizard} from "./components/rhf-demo/profile-wizard";
import {AuthContext} from "@learning/shared/context";

const Task = lazy(() => import("app-tasks/components").then((module) => ({default: module.Tasks})));
const HelloWorld = lazy(() =>
  import("app-tasks/components").then((module) => ({
    default: module.HelloWorld,
  })),
);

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
      <ProfileForm />
      <ControlledForm />
      <ProfileWizard />
      <SampleNameEmailForm submitButtonText="Save" />
    </>
  );
};

export default App;
