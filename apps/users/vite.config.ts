import react from "@vitejs/plugin-react";
import {resolve} from "node:path";
import {defineConfig} from "vite";

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: "serve",
  },
  server: {
    port: 8000,
    strictPort: true,
    host: "localhost",
    proxy: {
      "/api": {
        target: "http://localhost:5001",
        changeOrigin: true,
      },
    },
    cors: {
      origin: "*",
    },
  },
  resolve: {
    alias: {
      "@components": resolve(import.meta.dirname, "src/components"),
    },
  },
  plugins: [react()],
});
