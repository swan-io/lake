// The building blocks of a docs page, used by name in the .mdx files. Each one renders the
// same markup and classes as the "Lake components" pages, with the real components inside.
import {
  Children,
  type CSSProperties,
  cloneElement,
  createElement,
  type ElementType,
  isValidElement,
  type ReactElement,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

const items = (children: ReactNode) => Children.toArray(children).filter(isValidElement);

// `current` points at the partner colour in Lake. These pages show it as live, or sandbox.
const STEPS = ["900", "800", "700", "600", "500", "400", "300", "200", "100", "50", "0"];
export const environmentStyle = (environment: "live" | "sandbox") =>
  Object.fromEntries(
    [...STEPS, "primary", "secondary", "contrast"].map(step => [
      `--color-current-${step}`,
      `var(--color-${environment}-${step})`,
    ]),
  ) as CSSProperties;

// Demos are pictures: they can't be focused or pressed, like in the original pages.
const Still = ({ children, style }: { children: ReactNode; style?: CSSProperties }) => (
  <div inert={true} className="still" style={style}>
    {children}
  </div>
);

/* Page structure */

export const Section = ({
  id,
  nav,
  cols = false,
  label,
  children,
}: {
  id: string;
  nav: string;
  cols?: boolean;
  label?: string;
  children: ReactNode;
}) => (
  <section className="band" id={id} data-nav={nav} aria-label={label}>
    <div className={cols ? "wrap cols" : "wrap"}>{children}</div>
  </section>
);

export const Cols = ({ children }: { children: ReactNode }) => (
  <div className="cols">{children}</div>
);

export const Small = ({ top, children }: { top?: number; children: ReactNode }) => (
  <p className="small" style={top == null ? undefined : { marginTop: `var(--spacing-${top})` }}>
    {children}
  </p>
);

export const Swatch = ({ color }: { color: string }) => (
  <span className="swatch" style={{ background: color }} />
);

/* Overview */

export const Moments = ({ label, children }: { label: string; children: ReactNode }) => (
  <div>
    <div className="mlabel">{label}</div>
    <div>{children}</div>
  </div>
);

export const Moment = ({
  title,
  text,
  children,
}: {
  title: string;
  text: string;
  children: ReactNode;
}) => (
  <div className="moment">
    <div>
      <b>{title}</b>
      <span className="d">{text}</span>
    </div>
    <Still>{children}</Still>
  </div>
);

/* Modes */

export const Tiles = ({ children }: { children: ReactNode }) => (
  <div className="tri">{children}</div>
);

export const Tile = ({
  title,
  text,
  note,
  children,
}: {
  title: string;
  text: string;
  note?: string;
  children: ReactNode;
}) => (
  <div className="tile">
    <b className="t">{title}</b>
    <p>{text}</p>
    <Still style={{ margin: "var(--spacing-16) 0" }}>{children}</Still>
    {note != null && <span className="dot n">{note}</span>}
  </div>
);

/* Anatomy: numbered markers placed on the parts the component names with data-part */

type Place = { part: string; title: string; children: ReactNode };

export const Part = (_props: Place) => null;

const marker = (stage: DOMRect, scope: Element, part: string) => {
  const box = (name: string) =>
    scope.querySelector(`[data-part="${name}"]`)?.getBoundingClientRect() ?? null;
  const container = box("container");
  if (container == null) {
    return null;
  }
  if (part === "gap") {
    const icon = box("icon");
    const label = box("label");
    return icon == null || label == null
      ? null
      : { x: (icon.right + label.left) / 2 - stage.left, y: container.bottom + 20 - stage.top };
  }
  if (part === "container") {
    return { x: container.left + 24 - stage.left, y: container.bottom + 20 - stage.top };
  }
  const own = box(part);
  return own == null
    ? null
    : {
        x: (own.left + own.right) / 2 - stage.left,
        y: (part === "pill" ? own.top : container.top) - 20 - stage.top,
      };
};

export const Anatomy = ({ example, children }: { example: ReactNode; children: ReactNode }) => {
  const parts = items(children) as ReactElement<Place>[];
  const names = parts.map(item => item.props.part).join(" ");
  const stage = useRef<HTMLDivElement>(null);
  const zoom = useRef<HTMLDivElement>(null);
  const [marks, setMarks] = useState<{ x: number; y: number }[]>([]);

  useLayoutEffect(() => {
    const element = stage.current;
    const inner = zoom.current;
    if (element == null || inner == null) {
      return;
    }
    const place = () => {
      const first = inner.firstElementChild?.firstElementChild as HTMLElement | null;
      if (first == null) {
        return;
      }
      const scale = Math.min(2.4, (element.clientWidth - 48) / first.offsetWidth);
      inner.style.transform = `scale(${scale})`;
      const origin = element.getBoundingClientRect();
      setMarks(
        names.split(" ").flatMap(item => {
          const point = marker(origin, inner, item);
          return point == null ? [] : [point];
        }),
      );
    };
    const observer = new ResizeObserver(place);
    observer.observe(element);
    void document.fonts?.ready.then(place);
    return () => observer.disconnect();
  }, [names]);

  return (
    <div className="anat-wrap">
      <div className="anat-stage" ref={stage}>
        <div className="anat" ref={zoom}>
          <Still>{example}</Still>
        </div>
        {marks.map((mark, index) => (
          <span key={index} className="mk" style={{ left: mark.x, top: mark.y }}>
            {index + 1}
          </span>
        ))}
      </div>
      <ol className="legend">
        {parts.map((item, index) => (
          <li key={item.props.part}>
            <span className="n">{index + 1}</span>
            <div>
              <b>{item.props.title}</b>
              {item.props.children}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
};

export const Sizes = ({ children }: { children: ReactNode }) => (
  <div className="sizes">{children}</div>
);

export const Size = ({
  title,
  text,
  children,
}: {
  title: string;
  text: string;
  children: ReactNode;
}) => (
  <div className="size tile">
    <div className="box">
      <Still>{children}</Still>
    </div>
    <b>{title}</b>
    <span>{text}</span>
  </div>
);

/* States */

type Variant = { label: string; props?: Record<string, unknown>; focus?: boolean };

export const StateMatrix = ({
  of,
  base,
  rows,
  columns,
}: {
  of: ElementType;
  base: Record<string, unknown>;
  rows: Variant[];
  columns: Variant[];
}) => (
  <div className="mscroll">
    <table className="matrix">
      <thead>
        <tr>
          <th />
          {columns.map(column => (
            <th key={column.label}>{column.label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(row => (
          <tr key={row.label}>
            <td>{row.label}</td>
            {columns.map(column => (
              <td key={column.label} data-l={column.label}>
                <Still>
                  <div className={column.focus === true ? "show-focus" : undefined}>
                    {createElement(of, { ...base, ...row.props, ...column.props })}
                  </div>
                </Still>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export const Gallery = ({ children }: { children: ReactNode }) => (
  <div className="gallery">{children}</div>
);

export const Shot = ({
  title,
  text,
  fill = false,
  children,
}: {
  title: string;
  text: ReactNode;
  fill?: boolean;
  children: ReactNode;
}) => (
  <figure className="shot">
    <div className="box">
      <Still style={fill ? { width: "100%" } : undefined}>{children}</Still>
    </div>
    <figcaption>
      <b>{title}</b>
      {text}
    </figcaption>
  </figure>
);

export const Environment = ({
  name,
  children,
}: {
  name: "live" | "sandbox";
  children: ReactNode;
}) => <div style={environmentStyle(name)}>{children}</div>;

// Restarts a countdown every few seconds, so a disabledUntil demo keeps counting.
export const Countdown = ({
  seconds,
  children,
}: {
  seconds: number;
  children: (until: string) => ReactNode;
}) => {
  const [until, setUntil] = useState(() => new Date(Date.now() + seconds * 1000).toISOString());
  useEffect(() => {
    const timer = setInterval(
      () => setUntil(new Date(Date.now() + seconds * 1000).toISOString()),
      seconds * 1000 + 600,
    );
    return () => clearInterval(timer);
  }, [seconds]);
  return <>{children(until)}</>;
};

/* Behaviour */

type StepProps = { title: string; when: string; meta: string; n?: number; children: ReactNode };

export const Step = ({ title, when, meta, n, children }: StepProps) => (
  <li>
    <span className="tl-dot">{n}</span>
    <div className="tl-body">
      <div className="tl-head">
        <h3>{title}</h3>
        <span className="tl-when">{when}</span>
      </div>
      <p>{children}</p>
      <div className="tl-meta">{meta}</div>
    </div>
  </li>
);

export const Steps = ({ children }: { children: ReactNode }) => (
  <ol className="tl">
    {items(children).map((child, index) =>
      cloneElement(child as ReactElement<StepProps>, { n: index + 1, key: index }),
    )}
  </ol>
);

export const Keys = ({ children }: { children: ReactNode }) => (
  <div className="keys">{children}</div>
);

export const Key = ({ name, children }: { name: string; children: ReactNode }) => (
  <div className="key">
    <kbd>{name}</kbd>
    <p>{children}</p>
  </div>
);
