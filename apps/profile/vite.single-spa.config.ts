import {resolve} from "node:path";
import {defineConfig, loadEnv, mergeConfig} from "vite";
import baseConfig from "./vite.config.ts";

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");
  const base = env.VITE_PROFILE_BASE_URL;

  if (!base || !base.endsWith("/")) {
    throw new Error("VITE_PROFILE_BASE_URL must be set and end with /");
  }

  return mergeConfig(
    baseConfig,
    defineConfig({
      define: {
        "process.env.NODE_ENV": JSON.stringify("production"),
      },
      base: "http://localhost:7001/",
      preview: {
        port: 7001,
        strictPort: true,
        cors: {origin: "http://localhost:5173"},
      },
      build: {
        outDir: "dist-single-spa",
        cssCodeSplit: false,
        lib: {
          entry: resolve(process.cwd(), "src/single-spa.tsx"),
          formats: ["es"],
          fileName: () => "profile.js",
          cssFileName: "profile",
        },
      },
    }),
  );
});
