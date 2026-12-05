import {addErrorHandler, getAppNames, navigateToUrl, registerApplication, removeErrorHandler, start} from "single-spa";
import {StrictMode} from "react";
import {createRoot} from "react-dom/client";
import "@radix-ui/themes/styles.css";
import "./index.css";
import {Theme} from "@radix-ui/themes";
import App from "./App.tsx";
import {useTheme} from "./hooks/use-theme.ts";

const mfeRoot = document.getElementById("mfe-root");

if (!mfeRoot) {
  throw new Error("MFE mount container is missing");
}

const profileBaseUrl = import.meta.env.VITE_PROFILE_BASE_URL;

if (!profileBaseUrl || !profileBaseUrl.endsWith("/")) {
  throw new Error("VITE_PROFILE_BASE_URL must be set and end with /");
}

const profileUrl = new URL("profile.js", profileBaseUrl).href;

const profileTheme = {
  getSnapshot: (): "light" | "dark" => (localStorage.getItem("appearance") === "light" ? "light" : "dark"),

  subscribe: (callback: () => void) => {
    window.addEventListener("app:appearance-change", callback);
    return () => window.removeEventListener("app:appearance-change", callback);
  },
};

if (getAppNames().indexOf("profile") === -1) {
  registerApplication({
    name: "profile",
    app: () => import(/* @vite-ignore */ profileUrl),
    activeWhen: (location) => {
      return location.pathname === "/profile" || location.pathname.startsWith("/profile");
    },
    customProps: {domElement: mfeRoot, navigate: navigateToUrl, theme: profileTheme},
  });
  start();
}
if (getAppNames().indexOf("users") === -1) {
  // single-spa decides when to load, mount, and unmount the application.
  // Declaratively register the users application with single-spa so it can be loaded and mounted when needed based on the URL path
  const usersModule = "@learning/users";
  registerApplication({
    name: "users",
    app: () => import(/* @vite-ignore */ usersModule),
    // activity function determines when the application should be active based on the current URL path
    activeWhen: (location) => {
      return location.pathname === "/users" || location.pathname.startsWith("/users");
    },
    customProps: {domElementGetter: () => mfeRoot, navigate: navigateToUrl, theme: profileTheme},
  });
}

const errorPanel = document.getElementById("mfe-error");
const retryButton = document.getElementById("mfe-retry");

if (!errorPanel || !retryButton) {
  throw new Error("MFE error controls are missing");
}

const handleError: Parameters<typeof addErrorHandler>[0] = (error) => {
  console.error("single-spa application failed:", error);

  const path = window.location.pathname;
  const isCurrentApp = (error.appOrParcelName === "profile" && (path === "/profile" || path.startsWith("/profile/"))) || (error.appOrParcelName === "users" && (path === "/users" || path.startsWith("/users/")));

  if (isCurrentApp) errorPanel.hidden = false;
};

const reload = () => window.location.reload();

let previousPath = window.location.pathname;
const clearErrorOnNavigation = () => {
  if (window.location.pathname !== previousPath) {
    errorPanel.hidden = true;
    previousPath = window.location.pathname;
  }
};

addErrorHandler(handleError);
retryButton.addEventListener("click", reload);
window.addEventListener("single-spa:before-routing-event", clearErrorOnNavigation);

// Hot module replacement cleanup for single-spa error handling and event listeners
// This ensures that when the module is replaced during HMR, the error handler and event listeners are properly removed to avoid duplicate handling.
import.meta.hot?.dispose(() => {
  removeErrorHandler(handleError);
  retryButton.removeEventListener("click", reload);
  window.removeEventListener("single-spa:before-routing-event", clearErrorOnNavigation);
});

if (getAppNames().indexOf("react") === -1) {
  registerApplication({
    name: "react",
    // Dynamically import the single-spa-react-app module for the React microfrontend application
    // @ts-expect-error This package does not provide TypeScript declarations.
    app: () => import("single-spa-react-app"),
    // activity function determines when the application should be active based on the current URL path
    activeWhen: (location) => {
      return location.pathname === "/react" || location.pathname.startsWith("/react/");
    },
    customProps: {domElementGetter: () => mfeRoot, navigate: navigateToUrl, theme: profileTheme},
  });
}

export const Root = () => {
  const {appearance, toggleAppearance} = useTheme();

  return (
    <Theme appearance={appearance} accentColor="teal" grayColor="slate" radius="medium" scaling="100%" className="app-theme">
      <App appearance={appearance} onToggleAppearance={toggleAppearance} />
    </Theme>
  );
};

const container = document.getElementById("root");

if (!container) {
  throw new Error("Web root container is missing");
}

const root = import.meta.hot?.data.reactRoot ?? createRoot(container);

if (import.meta.hot) {
  import.meta.hot.data.reactRoot = root;
}

root.render(
  <StrictMode>
    <Root />
  </StrictMode>,
);
