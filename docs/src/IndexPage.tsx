import { useEffect } from "react";
import type { Doc } from "./types";

const REPO = "https://github.com/swan-io/lake";

// The index: documented components from their Markdown, then every other component of the folder.
export const IndexPage = ({ docs, components }: { docs: Doc[]; components: string[] }) => {
  useEffect(() => {
    document.title = "Lake components";
  }, []);

  const documented = new Set(docs.map(doc => doc.name));
  const others = components.filter(name => !documented.has(name));

  return (
    <>
      <header className="band" style={{ paddingBlock: "var(--spacing-48) var(--spacing-32)" }}>
        <div className="wrap">
          <h1>Lake components</h1>
          <p className="desc">
            What each component is for, how to use it, and how it really works: written next to the
            code, rendered with the real components.
          </p>
          <div className="meta-line">
            <span>
              {docs.length} documented of {components.length} files in{" "}
              <code>packages/lake/src/components</code>
            </span>
          </div>
        </div>
      </header>
      <section className="band alt">
        <div className="wrap">
          <h2>Documented</h2>
          <div className="cards">
            {docs.map(doc => (
              <a key={doc.slug} className="card" href={`#/${doc.slug}`}>
                <span className={doc.meta.status === "stable" ? "status ok" : "status"}>
                  {doc.meta.status === "stable" ? "Stable" : (doc.meta.status ?? "Draft")}
                </span>
                <b>{doc.meta.title ?? doc.name}</b>
                <span className="small">{doc.meta.description}</span>
                <span className="small">{doc.meta.group}</span>
              </a>
            ))}
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <h2>Not documented yet</h2>
          <p className="small">
            Add a <code>.md</code> file next to the component to give it a page.
          </p>
          <div className="chips">
            {others.map(name => (
              <a key={name} href={`${REPO}/blob/main/packages/lake/src/components/${name}.tsx`}>
                {name}
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
