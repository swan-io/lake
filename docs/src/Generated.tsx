import { useLayoutEffect, useMemo, useRef, useState } from "react";
import * as design from "../../packages/lake/src/constants/design";
import { toHex } from "./color";
import { Markdown } from "./Markdown";
import { environmentStyle } from "./Playground";
import { type Doc, type Example, getComponent, getSection } from "./types";

// Sections built from the code. Each renders the real component, never a copy.

const Real = ({ doc, example, label }: { doc: Doc; example: Example; label?: string }) => {
  const LakeComponent = getComponent(doc);
  const { children, ...props } = example;
  const text = children ?? label;
  return (
    <LakeComponent {...props} ariaLabel={text == null ? String(props.icon ?? doc.name) : undefined}>
      {text == null ? undefined : String(text)}
    </LakeComponent>
  );
};

const variantValues = (doc: Doc) =>
  doc.props.find(prop => prop.name === doc.meta.variants)?.literals ?? [];

const exampleFor = (doc: Doc, value: string): Example => ({
  [doc.meta.variants ?? "mode"]: value,
  ...doc.meta.examples?.[value],
});

export const Modes = ({ doc }: { doc: Doc }) => {
  const section = getSection(doc, "modes");
  return (
    <>
      {section != null && <Markdown html={section.intro} doc={doc} />}
      <div className="tri" style={environmentStyle("live")}>
        {variantValues(doc).map(value => {
          const text = section?.subsections.find(sub => sub.title === value);
          return (
            <div className="tile" key={value}>
              <b className="t">{value}</b>
              {text != null && <Markdown html={text.html} doc={doc} />}
              <div className="tile-render">
                <Real
                  doc={doc}
                  example={exampleFor(doc, value)}
                  label={value === "tertiary" ? "Edit" : "Continue"}
                />
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

type Marker = { n: number; x: number; y: number };

// Places numbered markers on the parts the component names with data-part, in the order
// of the Markdown legend. "a-b" marks the gap between parts a and b.
const useMarkers = (parts: string[]) => {
  const stage = useRef<HTMLDivElement>(null);
  const [markers, setMarkers] = useState<Marker[]>([]);

  useLayoutEffect(() => {
    const element = stage.current;
    if (element == null) {
      return;
    }
    const place = () => {
      const origin = element.getBoundingClientRect();
      const box = (part: string) =>
        element.querySelector(`[data-part="${part}"]`)?.getBoundingClientRect() ?? null;
      const next = parts.flatMap((part, index): Marker[] => {
        const [first = "", second] = part.split("-");
        const a = box(first);
        const b = second == null ? null : box(second);
        if (a == null) {
          return [];
        }
        const container = box("container") ?? a;
        const n = index + 1;
        if (b != null) {
          return [
            { n, x: (a.right + b.left) / 2 - origin.left, y: container.bottom + 22 - origin.top },
          ];
        }
        if (first === "container") {
          return [{ n, x: a.left + 28 - origin.left, y: a.bottom + 22 - origin.top }];
        }
        return [
          {
            n,
            x: (a.left + a.right) / 2 - origin.left,
            y: Math.min(a.top, container.top) - 22 - origin.top,
          },
        ];
      });
      setMarkers(next);
    };
    const observer = new ResizeObserver(place);
    observer.observe(element);
    void document.fonts?.ready.then(place);
    return () => observer.disconnect();
  }, [parts]);

  return { stage, markers };
};

export const Anatomy = ({ doc }: { doc: Doc }) => {
  const section = getSection(doc, "anatomy");
  const sizes = doc.props.find(prop => prop.name === "size")?.literals ?? [];
  const icon = doc.meta.anatomy?.icon;
  const parts = useMemo(() => doc.meta.anatomyParts ?? [], [doc]);
  const { stage, markers } = useMarkers(parts);
  return (
    <>
      <div className="anat-wrap" style={environmentStyle("live")}>
        <div className="anat-stage" ref={stage}>
          <div className="anat-big">
            {doc.meta.anatomy != null && <Real doc={doc} example={doc.meta.anatomy} />}
          </div>
          {markers.map(marker => (
            <span key={marker.n} className="mk" style={{ left: marker.x, top: marker.y }}>
              {marker.n}
            </span>
          ))}
        </div>
        <div>{section != null && <Markdown html={section.intro} doc={doc} />}</div>
      </div>
      {sizes.length > 0 && (
        <div className="sizes" style={environmentStyle("live")}>
          {sizes.flatMap(size => [
            <div className="size tile" key={size}>
              <div className="box">
                <Real
                  doc={doc}
                  example={{ mode: "primary", color: "current", size }}
                  label="Continue"
                />
              </div>
              <b>{size}</b>
            </div>,
            icon != null && (
              <div className="size tile" key={`${size}-icon`}>
                <div className="box">
                  <Real doc={doc} example={{ mode: "primary", color: "current", size, icon }} />
                </div>
                <b>{size}, icon only</b>
              </div>
            ),
          ])}
        </div>
      )}
    </>
  );
};

const withoutIcon = ({ icon: _, ...example }: Example) => example;

export const StatesMatrix = ({ doc }: { doc: Doc }) => {
  const states = doc.meta.states ?? [];
  return (
    <div className="mscroll" style={environmentStyle("live")}>
      <table className="matrix">
        <thead>
          <tr>
            <th />
            <th>rest</th>
            {states.map(state => (
              <th key={state}>{state.replace("testOnly_", "")}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {variantValues(doc).map(value => (
            <tr key={value}>
              <td>{value}</td>
              {["rest", ...states].map(state => (
                <td key={state}>
                  <Real
                    doc={doc}
                    example={{
                      ...withoutIcon(exampleFor(doc, value)),
                      size: "small",
                      ...(state === "rest" ? {} : { [state]: true }),
                    }}
                    label="Save"
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// Reads `colors[color][600]`, `radii[6]`, `texts.semibold`… from Lake's design constants.
const resolveRef = (ref: string, color: string): unknown => {
  const [head = "", ...path] = ref.split(/\.|\[|\]/).filter(Boolean);
  let value: unknown = (design as Record<string, unknown>)[head];
  for (const key of path) {
    if (value == null || typeof value !== "object") {
      return undefined;
    }
    const name = key === "color" ? color : key.replace(/^"|"$/g, "");
    value = (value as Record<string, unknown>)[name];
  }
  return value;
};

const cssVariables = (value: unknown): string[] =>
  typeof value === "string"
    ? [...value.matchAll(/var\((--[a-z0-9-]+)\)/g)].flatMap(([, name]) =>
        name == null ? [] : [name],
      )
    : value != null && typeof value === "object"
      ? Object.values(value).flatMap(cssVariables)
      : [];

export const Tokens = ({ doc }: { doc: Doc }) => {
  const color = doc.meta.playground?.color ?? "current";
  const [values, setValues] = useState<Record<string, string>>({});

  const rows = useMemo(
    () =>
      doc.tokens.map(({ ref, count }) => {
        const value = resolveRef(ref, color);
        return {
          ref,
          count,
          literal: typeof value === "string" && !value.includes("var(") ? value : null,
          variables: cssVariables(value).filter(name => !name.includes("font-family")),
        };
      }),
    [doc, color],
  );

  // Each variable is resolved by the browser, in the live environment, through a hidden probe.
  useLayoutEffect(() => {
    const probe = document.createElement("div");
    for (const [name, value] of Object.entries(environmentStyle("live"))) {
      probe.style.setProperty(name, String(value));
    }
    probe.style.display = "none";
    document.body.append(probe);
    const resolved: Record<string, string> = {};
    for (const name of rows.flatMap(row => row.variables)) {
      const raw = getComputedStyle(probe).getPropertyValue(name).trim();
      if (/^(#|rgb|var\(--color)/.test(raw)) {
        probe.style.color = `var(${name})`;
        resolved[name] = toHex(getComputedStyle(probe).color);
      } else {
        resolved[name] = raw;
      }
    }
    probe.remove();
    setValues(resolved);
  }, [rows]);

  return (
    <div className="cols">
      <div>
        <h3>Tokens read by the code</h3>
        <p className="small">
          Every design constant <code>{doc.source.split("/").at(-1)}</code> reads, with its CSS
          variable. For <code>colors[color]</code>, values are shown for <code>{color}</code>.
        </p>
        <div className="scroll">
          <table className="t">
            <thead>
              <tr>
                <th>In the code</th>
                <th>Variable and value</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(row => (
                <tr key={row.ref}>
                  <td>
                    <code>{row.ref}</code>
                  </td>
                  <td>
                    {row.literal != null ? (
                      <code>{row.literal}</code>
                    ) : row.variables.length === 0 ? (
                      <span className="small">Depends on a prop</span>
                    ) : (
                      row.variables.map(name => {
                        const value = values[name] ?? "";
                        const isColor = value.startsWith("#");
                        return (
                          <div key={name} className="token-line">
                            {isColor && <span className="swatch" style={{ background: value }} />}
                            <code>{name}</code> <span className="small">{value}</span>
                          </div>
                        );
                      })
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div>
        <h3>Values written in the code</h3>
        <p className="small">
          Sizes set as plain numbers in the styles: they don’t come from a token.
        </p>
        <div className="scroll">
          <table className="t">
            <thead>
              <tr>
                <th>Style</th>
                <th>Property</th>
                <th className="r">Value</th>
              </tr>
            </thead>
            <tbody>
              {doc.hardCoded.map(row => (
                <tr key={`${row.style}-${row.property}`}>
                  <td>
                    <code>{row.style}</code>
                  </td>
                  <td>{row.property}</td>
                  <td className="r">{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export const Props = ({ doc }: { doc: Doc }) => (
  <div className="scroll">
    <table className="t">
      <thead>
        <tr>
          <th>Prop</th>
          <th>Values</th>
          <th>Default</th>
          <th>What it does</th>
        </tr>
      </thead>
      <tbody>
        {doc.props
          .filter(prop => prop.name !== "ref")
          .map(prop => (
            <tr key={prop.name}>
              <td>
                <code>{prop.name}</code>
                {prop.required && <span className="small"> required</span>}
              </td>
              <td>
                <code>{prop.literals.length > 0 ? prop.literals.join(" · ") : prop.type}</code>
              </td>
              <td>
                {prop.defaultValue != null && (
                  <code>{prop.defaultValue.replace(/^"|"$/g, "")}</code>
                )}
              </td>
              <td>
                {prop.description === "" ? (
                  <span className="small">No comment in the code</span>
                ) : (
                  prop.description
                    .split("`")
                    .map((part, index) => (index % 2 === 1 ? <code key={part}>{part}</code> : part))
                )}
              </td>
            </tr>
          ))}
      </tbody>
    </table>
  </div>
);
