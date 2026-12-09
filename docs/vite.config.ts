import react from "@vitejs/plugin-react-swc";
import { defineConfig } from "vite";
import { lakeDocs } from "./plugin/lakeDocs";

// The Lake components docs: `pnpm start-docs` to work on it, `pnpm build-docs` to build it in docs/dist.
export default defineConfig({
  root: import.meta.dirname,
  base: "./",
  plugins: [react(), lakeDocs()],
  resolve: {
    alias: {
      "react-native": "react-native-web",
    },
  },
  define: {
    // Read by a few Lake components (address search); the docs don't need it.
    PLACEKIT_API_KEY: "undefined",
  },
  server: {
    port: 6007,
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
});
