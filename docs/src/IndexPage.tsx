import { useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import { LakeButton } from "../../packages/lake/src/components/LakeButton";
import type { DocPage } from "./docs";
import styles from "./index/index.css?inline";
import markup from "./index/index.html?raw";
import { mount } from "./index/mount.js";
import { useStyles } from "./styles";

// The index, as the "Lake components" index page: same markup, styles and script.
// The Button card shows the real LakeButton.
export const IndexPage = ({ pages }: { pages: DocPage[] }) => {
  useStyles(styles);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = "Components";
    const unmount = mount(
      pages.map(page => ({
        title: page.module.frontmatter.title,
        slug: page.module.frontmatter.slug,
      })),
    );
    const illustration = root.current?.querySelector('article[data-k^="button "] .sc');
    const real = illustration == null ? null : createRoot(illustration);
    real?.render(
      <div className="row">
        <LakeButton mode="secondary" color="gray" size="small">
          Cancel
        </LakeButton>
        <LakeButton color="current" size="small">
          Save
        </LakeButton>
      </div>,
    );
    return () => {
      unmount();
      setTimeout(() => real?.unmount());
    };
  }, [pages]);

  // biome-ignore lint/security/noDangerouslySetInnerHtml: the index markup is a file of this repo
  return <div ref={root} dangerouslySetInnerHTML={{ __html: markup }} />;
};
