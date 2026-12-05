import react from "@vitejs/plugin-react";
import {defineConfig} from "vite";
import {federation} from "@module-federation/vite";

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: "serve",
  },
  plugins: [
    // plugin for module federation
    // This allows the application to expose and consume modules dynamically at runtime, enabling micro-frontend architecture.
    federation({
      // Name of the remote module as it will be referenced by the host application
      name: "app-tasks",
      // Filename of the remote entry point that will be generated for this module
      // The remote entry file is the main entry point for the module federation setup
      filename: "remoteEntry.js",
      // Modules that this application exposes to other federated modules
      // The key is the module name as it will be referenced by the host application
      // The value is the local path to the module file within this application
      exposes: {
        "./components": "./src/index.ts",
      },
      // Shared dependencies that should be treated as singletons to avoid multiple instances
      // This helps prevent issues with multiple versions of React being loaded in different parts of the application
      shared: {
        // Shared context from the shared package, ensuring only one instance is used across federated modules.
        // The shared context module from the shared package should be treated as a singleton to ensure consistent state across federated modules.
        "@learning/shared/context": {singleton: true},
        react: {
          singleton: true,
        },
        "react/": {
          singleton: true,
        },
        "react-dom": {
          singleton: true,
        },
        "react-dom/": {
          singleton: true,
        },
      },
      // why do we need this ?
      // The `dts` option is used to generate TypeScript declaration files for the exposed modules.
      // This helps with type safety and autocompletion when consuming the federated modules in other applications.
      // dts: {
      //   generateTypes: {
      //     abortOnError: true,
      //     // Path to the TypeScript configuration file used for generating declaration files
      //     tsConfigPath: "./tsconfig.app.json",
      //   },
      // },
    }),
    react(),
  ],
  // what happens if I comment the `base` property? The application might not correctly resolve the paths for assets and modules, especially when served from a different base URL.
  base: "http://localhost:4174/",
  server: {
    port: 4174,
    strictPort: true,
    origin: "http://localhost:4174",
    // Allow CORS requests from the Vite development server running on port 5173
    // This is necessary for the remote module to be accessible from the host application running on port 5173 during development
    cors: {origin: "http://localhost:5173"},
  },
  preview: {
    port: 4174,
    strictPort: true,
    cors: {origin: "http://localhost:5173"},
  },
  // Build configuration for the Vite project specifying the target browser version
  // why specify the target browser version? This ensures that the build output is compatible with the specified browser, in this case, Chrome 89.
  build: {
    target: "chrome89",
  },
});
