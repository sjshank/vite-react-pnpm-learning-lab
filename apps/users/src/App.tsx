import {useEffect, useSyncExternalStore} from "react";
import "./App.css";
import {Box, Container, Heading, Theme} from "@radix-ui/themes";
import {useMutation, useQueryClient} from "@tanstack/react-query";
import {UiButton} from "@learning/ui-kit";
import type {User} from "@learning/types";
import {LikeButton} from "@components/like-button";

type ThemeAccess = {
  getSnapshot: () => "light" | "dark";
  subscribe: (callback: () => void) => () => void;
};

const standaloneTheme: ThemeAccess = {
  getSnapshot: () => "dark",
  subscribe: () => () => {},
};

export type AppProps = {
  theme?: ThemeAccess;
};

function App({theme = standaloneTheme}: AppProps) {
  // why useSyncExternalStore? It ensures the component subscribes to theme changes and re-renders when the theme updates.
  // general use of useSyncExternalStore is to subscribe to external stores (like theme) and get their current snapshot for rendering.
  const appearanceFromStore = useSyncExternalStore(theme.subscribe, theme.getSnapshot);
  // Get the QueryClient instance from the context to interact with the cache and perform queries programmatically
  const qc = useQueryClient();
  /** @type {*} */
  const {mutateAsync: addUser} = useMutation({
    mutationKey: ["users", "addUser"],
    mutationFn: async () => {
      try {
        const response = await fetch("/api/users", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: "New User",
            email: "newuser@example.com",
          }),
        }).then((res) => res.json());
        return response;
      } catch (error) {
        console.error(error);
        throw new Error("Failed to add user", {cause: error});
      }
    },
    onMutate: async (variables, context) => {
      console.log("Mutation started with variables:", variables);
      console.log("Context:", context);

      // cancel all outgoing queries for the "users" query key to prevent race conditions
      await context.client.cancelQueries({queryKey: ["users"]});

      // Get the current list of users from the cache before making any changes
      const previousUsers = context.client.getQueryData(["users"]);

      // Optimistically update the cache with the new user before the mutation completes
      context.client.setQueryData(["users"], (oldData: User[]) => [...(oldData || []), {id: "temp-id", name: "New User", email: "newuser@example.com"}]);

      console.log("Updated cached users:", context.client.getQueryData(["users"]));

      // Return the previous users to allow rollback in case of an error
      return {previousUsers};
    },
    // @ts-expect-error context might not have the expected type
    onError: (error, variables, context) => {
      console.error("Mutation failed:", error);
      // Rollback the cache to the previous users if available
      if (context?.previousUsers) {
        qc.setQueryData(["users"], context.previousUsers);
      }
    },
    // @ts-expect-error context might not have the expected type
    onSettled: (data, error, variables, result, context) => {
      // Invalidate the "users" query to refetch the latest data after the mutation settles
      context.client.invalidateQueries({queryKey: ["users"]});
    },
  });

  useEffect(() => {
    // Use the QueryClient instance to prefetch or manipulate queries if needed
    qc.query({
      // queryKey for the query, used to identify and cache the query result
      queryKey: ["users"],
      // queryFn is the function that fetches the data for the query, should return the data or throw an error if fetching fails
      queryFn: async () => {
        try {
          const response = await fetch("/api/users").then((res) => res.json());
          return response;
        } catch (error) {
          console.error(error);
        }
      },
      // Ensure the query only runs when the network is online
      networkMode: "online",
      gcTime: 1000 * 60 * 5, // Garbage collection time for the query cache, in milliseconds (5 minutes)
      staleTime: 1000, // Time in milliseconds before the query is considered stale (1 minute)
      retry: 2, // Number of times to retry the query in case of failure
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000), // Delay between retry attempts, exponential backoff with a maximum of 30 seconds
      queryHash: JSON.stringify(["users"]), // Unique hash for the query, used to identify and cache the query result
    });
  }, [qc]);

  const handleClick = async () => {
    try {
      // now qc.muatate ?
      // QueryClient does not have a mutate method, we should use useMutation hook instead.
      const newUser = await addUser(undefined, {
        onSuccess: (data) => {
          console.log("User added successfully:", data);
        },
        onError: (error) => {
          console.error("Error adding user:", error);
        },
      });
      console.log("New user added:", newUser);
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <Theme appearance={appearanceFromStore} accentColor="teal" grayColor="slate" radius="medium" scaling="100%" className="app-theme">
      <Box p="4" m="4">
        <Container m="4">
          <Heading size="2">Users</Heading>
          <Box m="2" style={{display: "flex", gap: "1rem", justifyContent: "center"}}>
            <UiButton
              props={{
                type: "button",
                onClick: handleClick,
              }}
            >
              Add User
            </UiButton>
            <LikeButton />
          </Box>
        </Container>
      </Box>
    </Theme>
  );
}

export default App;
