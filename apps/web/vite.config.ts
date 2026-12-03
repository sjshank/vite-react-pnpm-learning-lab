import react, {reactCompilerPreset} from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import {defineConfig} from "vite";
import {federation} from "@module-federation/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    federation({
      name: "web",
      remotes: {
        // Remote module for app-tasks
        // This allows the web application to dynamically import components from the app-tasks module at runtime.
        "app-tasks": {
          type: "module",
          name: "app-tasks",
          entry: "http://localhost:4174/remoteEntry.js",
        },
      },
      shared: {
        // Shared context from the shared package, ensuring only one instance is used across federated modules.
        // The shared context module from the shared package should be treated as a singleton to ensure consistent state across federated modules.
        "@learning/shared/context": {singleton: true},
        react: {singleton: true},
        "react/": {singleton: true},
        "react-dom": {singleton: true},
        "react-dom/": {singleton: true},
      },
    }),
    react(),
    babel({presets: [reactCompilerPreset()]}),
  ],
  // Configure the development server to proxy API requests to the backend server running on localhost:5001
  server: {
    port: 5173,
    strictPort: true,
    proxy: {
      // Proxy requests starting with /api to the backend server running on localhost:5001
      "/api": {
        // The target backend server to which API requests will be proxied
        target: "http://localhost:5001",
        // Enable changing the origin of the host header to the target URL
        changeOrigin: true,
      },
    },
  },
});
