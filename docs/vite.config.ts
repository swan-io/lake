import mdx from "@mdx-js/rollup";
import react from "@vitejs/plugin-react-swc";
import remarkFrontmatter from "remark-frontmatter";
import remarkGfm from "remark-gfm";
import remarkMdxFrontmatter from "remark-mdx-frontmatter";
import { defineConfig } from "vite";

// The Lake components docs: `pnpm start-docs` to work on it, `pnpm build-docs` to build it in docs/dist.
// Each page is a <Component>.mdx file next to the component: Markdown for the words, the real component for the rest.
export default defineConfig({
  root: import.meta.dirname,
  base: "./",
  plugins: [
    {
      enforce: "pre",
      ...mdx({ remarkPlugins: [remarkGfm, remarkFrontmatter, remarkMdxFrontmatter] }),
    },
    react(),
  ],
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
