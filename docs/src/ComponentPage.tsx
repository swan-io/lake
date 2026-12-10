import type { MDXComponents } from "mdx/types";
import { type ReactNode, useEffect, useRef, useState } from "react";
import docStyles from "./doc.css?inline";
import type { DocPage } from "./docs";
import { mdxComponents } from "./mdx";
import pageStyles from "./page.css?inline";
import { useStyles } from "./styles";

type Link = { id: string; label: string };

// Sticky section nav: a row of links, a section picker under 760px.
const SectionNav = ({ links }: { links: Link[] }) => {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const current = useRef<HTMLButtonElement>(null);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(links.findIndex(link => link.id === entry.target.id));
          }
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const link of links) {
      const element = document.getElementById(link.id);
      if (element != null) {
        observer.observe(element);
      }
    }
    return () => observer.disconnect();
  }, [links]);

  const mobile = () =>
    current.current != null && getComputedStyle(current.current).display !== "none";

  const toggle = (value: boolean, back = false) => {
    setOpen(value);
    document.body.classList.toggle("navopen", value);
    if (value) {
      requestAnimationFrame(() =>
        (box.current?.querySelector<HTMLElement>("a.on") ?? box.current?.querySelector("a"))?.focus(
          { preventScroll: true },
        ),
      );
    } else if (back) {
      current.current?.focus({ preventScroll: true });
    }
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && document.body.classList.contains("navopen")) {
        toggle(false, true);
      }
    };
    const onResize = () => {
      if (!mobile() && document.body.classList.contains("navopen")) {
        toggle(false);
      }
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  });

  // Leaving the page closes the picker: only on unmount, not on every render.
  useEffect(() => () => document.body.classList.remove("navopen"), []);

  // Keep the active link in view when the row scrolls.
  useEffect(() => {
    const row = box.current;
    const link = row?.querySelectorAll<HTMLElement>("a")[active];
    const picker = current.current != null && getComputedStyle(current.current).display !== "none";
    if (row == null || link == null || picker || row.scrollWidth <= row.clientWidth) {
      return;
    }
    const left = link.offsetLeft - row.offsetLeft;
    if (left < row.scrollLeft || left + link.offsetWidth > row.scrollLeft + row.clientWidth) {
      row.scrollTo({ left: left - 24 });
    }
  }, [active]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (!open) {
      return;
    }
    const all = [...(box.current?.querySelectorAll<HTMLElement>("a") ?? [])];
    const index = all.indexOf(document.activeElement as HTMLElement);
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const next = (index + (event.key === "ArrowDown" ? 1 : -1) + all.length) % all.length;
      all[next]?.focus();
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      all[event.key === "Home" ? 0 : all.length - 1]?.focus();
    } else if (event.key === "Tab") {
      toggle(false);
    }
  };

  const label = links[active]?.label ?? "";

  return (
    <>
      <nav
        ref={nav}
        className={open ? "scroll open" : "scroll"}
        aria-label="Sections"
        style={
          { "--p": `${((active + 1) / Math.max(links.length, 1)) * 100}%` } as React.CSSProperties
        }
      >
        <button
          ref={current}
          type="button"
          className="navcur"
          aria-expanded={open}
          aria-controls="navlinks"
          aria-haspopup="true"
          onClick={() => toggle(!open)}
        >
          <span className="idx" aria-hidden="true">
            {active + 1}
          </span>
          <span className="lbl">{label}</span>
          <span className="of" aria-hidden="true">
            of {links.length}
          </span>
          <span className="chev">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </span>
          <span className="navprog" aria-hidden="true" />
        </button>
        {/* biome-ignore lint/a11y/noStaticElementInteractions: arrow keys move through the links */}
        <div className="navlinks" id="navlinks" ref={box} onKeyDown={onKeyDown}>
          <div className="navhead" aria-hidden="true">
            On this page
          </div>
          {links.map((link, index) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={index === active ? "on" : undefined}
              aria-current={index === active ? "true" : undefined}
              onClick={event => {
                // The hash holds the page, so scroll by hand.
                event.preventDefault();
                document.getElementById(link.id)?.scrollIntoView();
                if (mobile()) {
                  toggle(false);
                }
              }}
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>
      <div className="navscrim" aria-hidden="true" onClick={() => toggle(false)} />
    </>
  );
};

export const ComponentPage = ({ page }: { page: DocPage }) => {
  useStyles(docStyles, pageStyles);
  const { frontmatter: meta, default: Content, note } = page.module;
  const content = useRef<HTMLDivElement>(null);
  const [links, setLinks] = useState<Link[]>([]);

  useEffect(() => {
    document.title = meta.title;
    const sections = [
      ...(content.current?.querySelectorAll<HTMLElement>("section[data-nav]") ?? []),
    ];
    setLinks(sections.map(section => ({ id: section.id, label: section.dataset.nav ?? "" })));
  }, [meta.title]);

  return (
    <>
      <header className="band" style={{ paddingBlock: "var(--spacing-48) var(--spacing-32)" }}>
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <a href="#/">Components</a>
            <span className="sep" aria-hidden="true">
              /
            </span>
            <span aria-current="page">{meta.title}</span>
          </nav>
          <div className="meta-line">
            <span className={meta.status === "Stable" ? "status ok" : "status"}>{meta.status}</span>
            <span>{meta.kind}</span>
          </div>
          <h1>{meta.title}</h1>
          <p className="desc">{meta.description}</p>
          {note != null && (
            <p className="small" style={{ color: "var(--color-gray-600)", maxWidth: "76ch" }}>
              {note as ReactNode}
            </p>
          )}
        </div>
      </header>
      <SectionNav links={links} />
      <div className="sections" ref={content}>
        <Content components={mdxComponents as MDXComponents} />
      </div>
    </>
  );
};
