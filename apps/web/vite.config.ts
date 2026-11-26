import react, {reactCompilerPreset} from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import {defineConfig} from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), babel({presets: [reactCompilerPreset()]})],
  // Configure the development server to proxy API requests to the backend server running on localhost:5001
  server: {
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
