import type { MDXContent } from "mdx/types";
import type { ReactNode } from "react";

export type DocMeta = {
  title: string;
  slug: string;
  status: string;
  kind: string;
  description: string;
};

export type DocPage = {
  path: string;
  module: { default: MDXContent; frontmatter: DocMeta; note?: ReactNode };
};

// Every <Component>.mdx file next to a Lake component is a page.
const modules = import.meta.glob<DocPage["module"]>("../../packages/*/src/components/*.mdx", {
  eager: true,
});

export const pages: DocPage[] = Object.entries(modules).map(([path, module]) => ({
  path: path.replace(/^(\.\.\/)+/, ""),
  module,
}));
