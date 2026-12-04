import singleSpaReact from "single-spa-react";
import React from "react";
import ReactDOMClient from "react-dom/client";
import "@radix-ui/themes/styles.css";
import App from "./App";

// Configure the single-spa React lifecycles for the Profile app.
// This setup allows single-spa to manage the mounting and unmounting of the Profile app within a microfrontend architecture.
// what is single-spa: single-spa is a framework for bringing together multiple JavaScript microfrontends in a frontend application.
// It allows each microfrontend to be developed, deployed, and updated independently while still being part of a cohesive application.
// In this file, we configure the React lifecycles for the Profile app to work with single-spa.
const reactLifecycles = singleSpaReact({
  React,
  ReactDOMClient,
  rootComponent: App,
  renderType: "createRoot",
  // Provide a custom error boundary to handle rendering errors within the Profile app.
  errorBoundary(error) {
    console.error("Profile failed to render:", error);
    return <p>Unable to display Profile.</p>;
  },
});
reactLifecycles.bootstrap = async (...args) => {
  console.log("Profile app is bootstrapping, args:", args);
};

/**
 * Export the single-spa lifecycle functions for the Profile app.
 * bootstrap, mount, and unmount are exported from reactLifecycles.
 * These functions are used by single-spa to manage the lifecycle of the Profile app.
 * bootstrap: prepares the app once.
mount: renders Profile into a container supplied by the host.
unmount: removes Profile when leaving its route.
 */
export const {bootstrap, mount, unmount} = reactLifecycles;
