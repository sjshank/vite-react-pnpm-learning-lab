import {StrictMode} from "react";
import {createRoot} from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";

// Create a new instance of QueryClient for React Query
const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  // Provide the QueryClient to the application via QueryClientProvider
  // Wrap the application with QueryClientProvider to enable React Query functionality throughout the app

  <QueryClientProvider client={queryClient}>
    <StrictMode>
      <App />
    </StrictMode>
  </QueryClientProvider>,
);
