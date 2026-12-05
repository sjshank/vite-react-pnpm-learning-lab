import react from "@vitejs/plugin-react";
import {resolve} from "node:path";
import {defineConfig} from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 7000,
    strictPort: true,
    proxy: {
      "/api": {
        target: "http://localhost:5001",
        changeOrigin: true,
        secure: false,
      },
    },
  },
  build: {
    outDir: "dist",
    minify: "esbuild",
    sourcemap: true,
    cssCodeSplit: true,
    cssMinify: "esbuild",
    manifest: true,
  },
  resolve: {
    alias: {
      "@components": resolve(import.meta.dirname, "src/components"),
    },
  },
});
