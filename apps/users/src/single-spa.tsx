import singleSpaReact from "single-spa-react";
import React from "react";
import ReactDOMClient from "react-dom/client";
import App, {type AppProps} from "./App";
import {MutationCache, QueryCache, QueryClient, QueryClientProvider} from "@tanstack/react-query";

// Create a new instance of QueryClient for React Query
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      gcTime: 1000 * 60 * 1, // Garbage collection time for the query cache, in milliseconds (1 minutes),
      staleTime: 1000 * 60, // Time in milliseconds before the query is considered stale (1 minute)
      retry: 1, // Number of times to retry the query in case of failure
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000), // Delay between retry attempts, exponential backoff with a maximum of 30 seconds
      networkMode: "online", // Ensure the query only runs when the network is online
      // Meta information for the query, can be used to store custom data related to the query
      meta: {},
      refetchOnMount: true, // Refetch the query when the component mounts
      refetchOnWindowFocus: false, // Do not refetch the query when the window regains focus
      refetchOnReconnect: false, // Do not refetch the query when the network reconnects
      throwOnError: false, // Do not throw an error when the query fails, instead handle it gracefully
    },
  },
  queryCache: new QueryCache({
    // Global query cache event handlers for React Query.
    // onError is called whenever a query encounters an error.
    onError: (error, query) => {
      console.error("Query error:", error, "Query:", query);
    },
    // onSuccess is called whenever a query successfully fetches data.
    onSuccess: (data, query) => {
      console.log("Query success:", data, "Query:", query);
    },
    // onSettled is called whenever a query is either successfully fetched or encounters an error.
    onSettled: (data, error, query) => {
      console.log("Query settled:", data, "Error:", error, "Query:", query);
    },
  }),
  mutationCache: new MutationCache({
    onMutate: (variables, context) => {
      console.log("Mutation started with variables:", variables, "Context:", context);
    },
    onError: (error, variables, context) => {
      console.error("Mutation error:", error, "Variables:", variables, "Context:", context);
    },
    onSuccess: (data, variables, context) => {
      console.log("Mutation success:", data, "Variables:", variables, "Context:", context);
    },
    onSettled: (data, error, variables, context) => {
      console.log("Mutation settled:", data, "Error:", error, "Variables:", variables, "Context:", context);
    },
  }),
});

// Root component that wraps the App with QueryClientProvider for React Query
/* eslint-disable-next-line react-refresh/only-export-components */
const Root = (props: AppProps) => {
  return (
    <QueryClientProvider client={queryClient}>
      <App theme={props.theme} />
    </QueryClientProvider>
  );
};

const reactLifecycles = singleSpaReact({
  React,
  ReactDOMClient,
  rootComponent: Root,
  // Mount into the element provided by the hub via customProps.
  domElementGetter: (props) => {
    const getter = (props as unknown as Record<string, unknown>).domElementGetter;
    if (typeof getter === "function") return (getter as () => HTMLElement)();
    throw new Error("@learning/users: domElementGetter not provided");
  },
  errorBoundary(error) {
    console.error("Users failed to render:", error);
    return <p>Unable to display Users.</p>;
  },
});

export const {bootstrap, mount, unmount} = reactLifecycles;
