import { type KeyboardEvent, useEffect, useMemo, useRef, useState } from "react";
import type { DocPage } from "./docs";
import { CARDS, GROUPS, Icon } from "./index/cards";
import styles from "./index/index.css?inline";
import { useStyles } from "./styles";

// The index, as the "Lake components" index page: same markup and styles, written in React.
// A component is documented when its .mdx page exists in the repo.

const GITHUB = "https://github.com/swan-io/lake/blob/main/packages/";
const STORAGE_KEY = "lake-components-status";

type Status = "ok" | "ex" | "no";
type Filter = "all" | Status;

const FILTERS: Filter[] = ["all", "ok", "ex", "no"];
const FILTER_LABELS: Record<Filter, string> = {
  all: "All",
  ok: "Documented",
  ex: "Exploration",
  no: "Not documented",
};
const STATUS_LABELS: Record<Status, string> = {
  ok: "Documented",
  ex: "Exploration",
  no: "Not documented",
};

const readFilter = (): Filter => {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return FILTERS.find(filter => filter === value) ?? "all";
  } catch {
    return "all";
  }
};

const Symbols = () => (
  <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
    <defs>
      <symbol id="i-copy" viewBox="0 0 24 24">
        <rect x="8" y="8" width="12" height="12" rx="2.5" />
        <path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8" />
      </symbol>
      <symbol id="i-chev" viewBox="0 0 24 24">
        <path d="m6 9 6 6 6-6" />
      </symbol>
      <symbol id="i-right" viewBox="0 0 24 24">
        <path d="m9 6 6 6-6 6" />
      </symbol>
      <symbol id="i-left" viewBox="0 0 24 24">
        <path d="m15 6-6 6 6 6" />
      </symbol>
      <symbol id="i-check" viewBox="0 0 24 24">
        <path d="m5 12.5 4.5 4.5L19 7.5" />
      </symbol>
      <symbol id="i-info" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 11v5.5" />
        <circle cx="12" cy="7.8" r=".6" fill="currentColor" />
      </symbol>
      <symbol id="i-ok" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="8.5" />
        <path d="m8.5 12.3 2.4 2.4 4.6-4.8" />
      </symbol>
      <symbol id="i-err" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="8.5" />
        <path d="m9.2 9.2 5.6 5.6m0-5.6-5.6 5.6" />
      </symbol>
      <symbol id="i-search" viewBox="0 0 24 24">
        <circle cx="10.5" cy="10.5" r="6" />
        <path d="m15 15 5 5" />
      </symbol>
      <symbol id="i-x" viewBox="0 0 24 24">
        <path d="m6 6 12 12M18 6 6 18" />
      </symbol>
      <symbol id="i-arrow" viewBox="0 0 24 24">
        <path d="M5 12h14m-5-5 5 5-5 5" />
      </symbol>
      <symbol id="i-ext" viewBox="0 0 24 24">
        <path d="M9 6h9v9M18 6 7 17" />
      </symbol>
    </defs>
  </svg>
);

const SwanLogo = () => (
  <svg className="swan" viewBox="0 0 45 10" role="img" aria-label="Swan">
    <path
      fill="currentColor"
      d="M41.01 0c2.2 0 3.66 1.6 3.66 3.82v5.95H42.9V3.9c0-1.28-1-2.19-2.23-2.19a2.33 2.33 0 00-2.37 2.4v5.65h-1.83V.27h1.83v.92A3.4 3.4 0 0141 0zM30.77 9.73H29.2c-2.65 0-4.53-2.27-4.53-4.86A4.81 4.81 0 0129.44 0c2.92 0 4.93 1.74 4.93 4.45v5.32h-1.71V4.45c0-1.72-1.2-2.76-3.22-2.76a3.11 3.11 0 00-3.06 3.18c0 1.72 1.2 3.17 2.82 3.17h1.57v1.7zm-14.37-7l-2.25 7.04h-2.1L9.07.27h1.96l2.11 7.16L15.45.27h1.9l2.3 7.16L21.76.27h1.96l-3 9.5h-2.1zM4.14 10C1.94 10 .54 8.82.36 6.93L.33 6.7h1.79l.02.18c.15.98.84 1.48 2.07 1.48s1.93-.54 1.93-1.38c0-.82-.5-1.1-2.15-1.42l-.43-.09C1.54 5.05.64 4.41.64 2.76.64 1.1 2.1 0 4.18 0 6.06 0 7.5 1.12 7.65 2.83l.02.23H5.9l-.02-.19c-.12-.79-.72-1.25-1.79-1.25-1.03 0-1.68.47-1.68 1.14 0 .68.47.92 1.99 1.2l.6.12c2 .4 2.93 1.1 2.93 2.83C7.93 8.76 6.4 10 4.14 10z"
    />
  </svg>
);

export const IndexPage = ({ pages }: { pages: DocPage[] }) => {
  useStyles(styles);

  const [filter, setFilter] = useState<Filter>(readFilter);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);

  const searchRef = useRef<HTMLInputElement>(null);
  const statusButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const groupsRef = useRef<HTMLDivElement>(null);

  const cards = useMemo(
    () =>
      CARDS.map(card => {
        const page = pages.find(item => item.module.frontmatter.title === card.name);
        const status: Status = page == null ? "no" : "ok";
        return {
          ...card,
          status,
          href: page == null ? undefined : `#/${page.module.frontmatter.slug}`,
          source: GITHUB + (card.src ?? `lake/src/components/${card.file}`),
          key: [card.name, card.file, card.group, card.description].join(" ").toLowerCase(),
        };
      }),
    [pages],
  );

  const count = (value: Filter) =>
    value === "all" ? cards.length : cards.filter(card => card.status === value).length;

  const term = query.trim().toLowerCase();
  const isShown = (card: (typeof cards)[number]) =>
    (filter === "all" || card.status === filter) && (term === "" || card.key.includes(term));
  const groups = GROUPS.map(([id, title, description]) => {
    const items = cards.filter(card => card.group === id);
    return { id, title, description, items, shown: items.filter(isShown).length };
  });
  const firstShown = groups.find(group => group.shown > 0)?.id;
  const total = groups.reduce((sum, group) => sum + group.shown, 0);

  useEffect(() => {
    document.title = "Components";
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, filter);
    } catch {
      // Storage can be off: the filter then lasts for the visit.
    }
  }, [filter]);

  // The filter bar sticks under the header: it gets a hairline once it has left its place.
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (sentinel == null) {
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setStuck(entry != null && !entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  // "/" focuses the search, Esc clears it.
  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      const search = searchRef.current;
      if (search == null) {
        return;
      }
      if (
        event.key === "/" &&
        document.activeElement !== search &&
        !event.metaKey &&
        !event.ctrlKey
      ) {
        event.preventDefault();
        search.focus({ preventScroll: true });
      } else if (event.key === "Escape" && document.activeElement === search && search.value) {
        setQuery("");
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  // Mobile status picker: the page behind gets a scrim, and the picker closes on wide screens.
  useEffect(() => {
    document.body.classList.toggle("fopen", open);
    if (open) {
      panelRef.current
        ?.querySelector<HTMLButtonElement>("[aria-checked=true]")
        ?.focus({ preventScroll: true });
    }
    return () => document.body.classList.remove("fopen");
  }, [open]);

  useEffect(() => {
    const wide = matchMedia("(min-width:761px)");
    const onChange = () => setOpen(false);
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, []);

  // Cards fade in as they enter the viewport, in reading order, once.
  useEffect(() => {
    const root = groupsRef.current;
    if (
      root == null ||
      !("IntersectionObserver" in window) ||
      !matchMedia("(prefers-reduced-motion:no-preference)").matches
    ) {
      return;
    }
    document.documentElement.classList.add("rv");
    const observer = new IntersectionObserver(
      entries => {
        entries
          .filter(entry => entry.isIntersecting)
          .map(entry => entry.target as HTMLElement)
          .sort((a, b) => {
            const ra = a.getBoundingClientRect();
            const rb = b.getBoundingClientRect();
            return ra.top - rb.top || ra.left - rb.left;
          })
          .forEach((card, index) => {
            card.style.setProperty("--d", `${Math.min(index * 60, 300)}ms`);
            card.classList.add("in");
            observer.unobserve(card);
            card.addEventListener("transitionend", () => card.style.removeProperty("--d"), {
              once: true,
            });
          });
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    root.querySelectorAll(".card").forEach(card => observer.observe(card));
    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("rv");
    };
  }, []);

  const pickFilter = (value: Filter) => {
    setFilter(value);
    // When the bar is stuck, go back to the top of the list so the result is in view.
    const sentinel = sentinelRef.current;
    if (stuck && sentinel != null) {
      window.scrollTo({
        top: sentinel.getBoundingClientRect().top + window.scrollY,
        behavior: "instant",
      });
    }
  };

  const onPanelKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const buttons = [...(panelRef.current?.querySelectorAll("button") ?? [])];
    let index = buttons.indexOf(document.activeElement as HTMLButtonElement);
    if (event.key === "ArrowDown") {
      index = (index + 1) % buttons.length;
    } else if (event.key === "ArrowUp") {
      index = (index - 1 + buttons.length) % buttons.length;
    } else if (event.key === "Home") {
      index = 0;
    } else if (event.key === "End") {
      index = buttons.length - 1;
    } else if (event.key === "Escape") {
      setOpen(false);
      statusButtonRef.current?.focus({ preventScroll: true });
      return;
    } else {
      return;
    }
    event.preventDefault();
    buttons[index]?.focus({ preventScroll: true });
  };

  const trimmed = query.trim();
  const emptyText =
    trimmed === ""
      ? "No component has this status yet."
      : `No ${filter === "all" ? "" : `${FILTER_LABELS[filter].toLowerCase()} `}component matches “${trimmed}”.`;

  return (
    <div>
      <Symbols />

      <header className="band">
        <div className="wrap">
          <div className="brand">
            <SwanLogo />
            <span className="bsep" aria-hidden="true" />
            <span className="bname">Lake</span>
            <span className="bsub">Design system</span>
          </div>
          <h1>Components</h1>
          <p className="desc">
            The building blocks of Swan’s apps. Each card shows the component as Lake renders it,
            and leads to its documentation when there is one.
          </p>
          <div className="cov">
            <dl className="stats">
              <div>
                <dt>Components</dt>
                <dd>{count("all")}</dd>
              </div>
              <div>
                <dt>
                  <i className="sd ok" />
                  Documented
                </dt>
                <dd>{count("ok")}</dd>
              </div>
              <div>
                <dt>
                  <i className="sd ex" />
                  In exploration
                </dt>
                <dd>{count("ex")}</dd>
              </div>
              <div>
                <dt>
                  <i className="sd no" />
                  Not documented yet
                </dt>
                <dd>{count("no")}</dd>
              </div>
            </dl>
          </div>
        </div>
      </header>

      <div className="fsent" aria-hidden="true" ref={sentinelRef} />
      <div className={["fbar", stuck ? "stuck" : "", open ? "open" : ""].filter(Boolean).join(" ")}>
        <div className="fin">
          <div className="seg" role="group" aria-label="Filter by status">
            {FILTERS.map(value => (
              <button
                key={value}
                type="button"
                aria-pressed={value === filter}
                onClick={() => pickFilter(value)}
              >
                {FILTER_LABELS[value]} <span className="n">{count(value)}</span>
              </button>
            ))}
          </div>

          <div className="search">
            <Icon name="search" />
            <input
              ref={searchRef}
              type="search"
              placeholder="Search components"
              autoComplete="off"
              aria-label="Search components"
              value={query}
              onChange={event => setQuery(event.target.value)}
            />
            {/* biome-ignore lint/a11y/noAriaHiddenOnFocusable: a kbd hint, not focusable */}
            <kbd aria-hidden="true">/</kbd>
            <button
              className="clr"
              type="button"
              aria-label="Clear search"
              onClick={() => {
                setQuery("");
                searchRef.current?.focus({ preventScroll: true });
              }}
            >
              <Icon name="x" />
            </button>
          </div>

          <button
            ref={statusButtonRef}
            className="stbtn"
            type="button"
            aria-haspopup="true"
            aria-expanded={open}
            aria-controls="fpanel"
            aria-label={`Status: ${FILTER_LABELS[filter]}`}
            onClick={() => setOpen(value => !value)}
          >
            <span className={`d ${filter}`} />
            {filter === "all" ? "All" : FILTER_LABELS[filter]}{" "}
            <span className="n">{count(filter)}</span>
            <Icon name="chev" />
          </button>

          <div
            ref={panelRef}
            className="fpanel"
            id="fpanel"
            role="radiogroup"
            aria-label="Filter by status"
            onKeyDown={onPanelKeyDown}
          >
            <div className="fphead">Filter by status</div>
            {FILTERS.map(value => (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={value === filter}
                tabIndex={value === filter ? 0 : -1}
                onClick={() => {
                  pickFilter(value);
                  setOpen(false);
                  statusButtonRef.current?.focus({ preventScroll: true });
                }}
              >
                <span className={`dw ${value}`} />
                <span>{FILTER_LABELS[value]}</span>
                <span className="n">{count(value)}</span>
                <Icon name="check" className="ck" />
              </button>
            ))}
          </div>
        </div>
      </div>
      {/* biome-ignore lint/a11y/noStaticElementInteractions: the scrim only closes the picker, Esc does it by keyboard */}
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: the picker handles Esc */}
      <div className="fscrim" onClick={() => setOpen(false)} />

      <main className="band" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div id="groups" ref={groupsRef}>
            {groups.map(group => (
              <section
                key={group.id}
                className={group.id === firstShown ? "group first" : "group"}
                id={group.id}
                hidden={group.shown === 0}
              >
                <div className="ghead">
                  <h2>{group.title}</h2>
                  <span className="gc">{group.shown}</span>
                  <p>{group.description}</p>
                </div>
                <div className="grid">
                  {group.items.map(card => {
                    const isDoc = card.href != null;
                    return (
                      <article
                        key={card.name}
                        className={isDoc ? "card doc" : "card"}
                        data-s={card.status}
                        hidden={!isShown(card)}
                      >
                        <div className={card.dim === true ? "ill dim" : "ill"} aria-hidden="true">
                          <div className="sc">{card.render}</div>
                        </div>
                        <div className="cb">
                          <div className="ct">
                            <h3>
                              <a
                                className="cl"
                                href={card.href ?? card.source}
                                aria-label={isDoc ? undefined : `${card.name}, source on GitHub`}
                              >
                                {card.name}
                              </a>
                            </h3>
                            <span className={`st ${card.status}`}>
                              {STATUS_LABELS[card.status]}
                            </span>
                          </div>
                          <p>{card.description}</p>
                          <div className="cf">
                            <code>{card.file.replace(".tsx", "")}</code>
                            <span className={isDoc ? "go" : "go ext"} aria-hidden="true">
                              <Icon name={isDoc ? "arrow" : "ext"} />
                            </span>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>

          <div className={total === 0 ? "empty on" : "empty"}>
            <div className="bico">
              <Icon name="search" />
            </div>
            <b>No results</b>
            <p>{emptyText}</p>
            <button
              className="lbt"
              type="button"
              onClick={() => {
                setQuery("");
                pickFilter("all");
              }}
            >
              Clear filters
            </button>
          </div>

          <footer>
            <p>
              Chosen from the Lake components used most in Dashboard, Web banking and Onboarding
              (scan of December 2026). Each render is rebuilt from the component’s source file with
              Lake primitives, so it shows the component as it is today.
            </p>
            <p>
              Documented pages describe the component as the code does it. Exploration pages shape a
              component that doesn’t exist yet. The rest link to their source in{" "}
              <a href="https://github.com/swan-io/lake">swan-io/lake</a>.
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
};
