import { useEffect, useState } from "react";
import { Anatomy, Modes, Props, StatesMatrix, Tokens } from "./Generated";
import { Markdown, Subsections } from "./Markdown";
import { Playground } from "./Playground";
import { type Doc, getSection } from "./types";

const REPO = "https://github.com/swan-io/lake";

// The page layout of "Lake components": every section in this order, when it has content.
const LAYOUT: { id: string; label: string; generated?: (doc: Doc) => boolean }[] = [
  { id: "overview", label: "Overview" },
  { id: "playground", label: "Playground", generated: () => true },
  { id: "modes", label: "Modes", generated: doc => doc.meta.variants != null },
  { id: "anatomy", label: "Anatomy", generated: doc => doc.meta.anatomy != null },
  { id: "states", label: "States", generated: doc => doc.meta.states != null },
  { id: "behaviour", label: "Behaviour" },
  { id: "rules", label: "Rules" },
  { id: "content", label: "Content" },
  { id: "tokens", label: "Tokens", generated: doc => doc.tokens.length > 0 },
  { id: "props", label: "Props", generated: doc => doc.props.length > 0 },
  { id: "tracking", label: "Tracking" },
  { id: "known-issues", label: "Known issues" },
];

const SectionBody = ({ doc, id }: { doc: Doc; id: string }) => {
  const section = getSection(doc, id);
  const intro = section != null && <Markdown html={section.intro} doc={doc} />;
  const subsections = <Subsections section={section} doc={doc} />;

  switch (id) {
    case "playground":
      return (
        <>
          <p>
            The real <code>{doc.meta.component ?? doc.name}</code>, with controls read from its
            props.
          </p>
          {intro}
          <Playground doc={doc} />
        </>
      );
    case "modes":
      return <Modes doc={doc} />;
    case "anatomy":
      return (
        <>
          <Anatomy doc={doc} />
          {subsections}
        </>
      );
    case "states":
      return (
        <>
          <p>Every {doc.meta.variants} in each state, rendered by the real component.</p>
          <StatesMatrix doc={doc} />
          {intro}
          {subsections}
        </>
      );
    case "tokens":
      return (
        <>
          {intro}
          <Tokens doc={doc} />
        </>
      );
    case "props":
      return (
        <>
          <p>
            Read from the types in <code>{doc.source}</code>.
          </p>
          {intro}
          <Props doc={doc} />
          {subsections}
        </>
      );
    default:
      return (
        <>
          {intro}
          {subsections}
        </>
      );
  }
};

const visibleSections = (doc: Doc) =>
  LAYOUT.filter(item => item.generated?.(doc) === true || getSection(doc, item.id) != null);

export const ComponentPage = ({ doc }: { doc: Doc }) => {
  const sections = visibleSections(doc);
  const [active, setActive] = useState(sections[0]?.id);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.title = `${doc.meta.title ?? doc.name} · Lake components`;
    const observer = new IntersectionObserver(
      entries => {
        const visible = entries.find(entry => entry.isIntersecting);
        if (visible != null) {
          setActive(visible.target.id);
        }
      },
      { rootMargin: "-80px 0px -70% 0px" },
    );
    for (const item of visibleSections(doc)) {
      const element = document.getElementById(item.id);
      if (element != null) {
        observer.observe(element);
      }
    }
    return () => observer.disconnect();
  }, [doc]);

  const current = sections.findIndex(item => item.id === active);
  const markdownPath = doc.source.replace(/\.tsx$/, ".md");

  return (
    <>
      <header className="band" style={{ paddingBlock: "var(--spacing-48) var(--spacing-32)" }}>
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <a href="#/">Components</a>
            <span className="sep" aria-hidden="true">
              /
            </span>
            <span aria-current="page">{doc.meta.title ?? doc.name}</span>
          </nav>
          <div className="meta-line">
            <span className={doc.meta.status === "stable" ? "status ok" : "status"}>
              {doc.meta.status === "stable" ? "Stable" : (doc.meta.status ?? "Draft")}
            </span>
            <span>{doc.meta.group}</span>
            <a href={`${REPO}/blob/main/${doc.source}`}>Code</a>
            <a href={`${REPO}/edit/main/${markdownPath}`}>Edit this page</a>
          </div>
          <h1>{doc.meta.title ?? doc.name}</h1>
          <p className="desc">{doc.meta.description}</p>
        </div>
      </header>

      <nav className={open ? "scroll open" : "scroll"} aria-label="Sections">
        <button
          type="button"
          className="navcur"
          aria-expanded={open}
          onClick={() => setOpen(value => !value)}
        >
          <span className="idx" aria-hidden="true">
            {current + 1}
          </span>
          <span className="lbl">{sections[current]?.label}</span>
          <span className="of" aria-hidden="true">
            of {sections.length}
          </span>
        </button>
        <div className="navlinks">
          {sections.map(item => (
            <a
              key={item.id}
              href={`#/${doc.slug}/${item.id}`}
              className={item.id === active ? "on" : undefined}
              onClick={event => {
                event.preventDefault();
                setOpen(false);
                document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      {sections.map((item, index) => (
        <section key={item.id} id={item.id} className={index % 2 === 1 ? "band alt" : "band"}>
          <div className="wrap">
            <h2>{getSection(doc, item.id)?.title ?? item.label}</h2>
            <SectionBody doc={doc} id={item.id} />
          </div>
        </section>
      ))}

      <footer className="band alt">
        <div className="wrap small">
          Written in <code>{markdownPath}</code>. Playground, states, tokens and props are read from{" "}
          <code>{doc.source}</code>, so they follow the code.
        </div>
      </footer>
    </>
  );
};
