import { CSSProperties, useLayoutEffect, useRef, useState } from "react";
import { colors } from "../../packages/lake/src/constants/design";
import { contrastRatio } from "./color";
import { type Doc, getComponent, type Prop } from "./types";

type Value = string | boolean;
type Control = { key: string; label: string; options: [Value, string][] };

const NONE = "__none";
const SKIPPED = new Set([
  "ref",
  "style",
  "onPress",
  "href",
  "hrefAttrs",
  "iconSize",
  "disabledUntil",
]);
const ENVIRONMENTS = ["partner", "live", "sandbox"] as const;
const STEPS = ["900", "800", "700", "600", "500", "400", "300", "200", "100", "50", "0"];

const unquote = (value: string | null) => (value == null ? null : value.replace(/^"|"$/g, ""));

// `current` points at the partner colour. The Dashboard repoints it to live or sandbox.
export const environmentStyle = (environment: string) =>
  (environment === "partner"
    ? {}
    : Object.fromEntries(
        [...STEPS, "primary", "secondary", "contrast"].map(step => [
          `--color-current-${step}`,
          `var(--color-${environment}-${step})`,
        ]),
      )) as CSSProperties;

// Controls come from the props: unions of values, booleans, Lake colours and icons.
const buildControls = (doc: Doc) => {
  const settings = doc.meta.playground ?? {};
  const controls: Control[] = [];
  const flags: string[] = [];
  const add = (prop: Prop, options: [Value, string][]) =>
    controls.push({ key: prop.name, label: prop.name, options });

  for (const prop of doc.props) {
    if (
      SKIPPED.has(prop.name) ||
      prop.name.startsWith("aria") ||
      prop.name.startsWith("testOnly_") ||
      settings.hide?.includes(prop.name)
    ) {
      continue;
    }
    if (prop.literals.length > 0) {
      add(
        prop,
        prop.literals.map(value => [value, value]),
      );
    } else if (prop.type === "ColorVariants") {
      add(
        prop,
        (settings.colors ?? Object.keys(colors)).map(value => [value, value]),
      );
    } else if (prop.type === "IconName") {
      add(prop, [
        [NONE, "none"],
        ...(settings.icons ?? []).map((icon): [Value, string] => [icon, icon]),
      ]);
    } else if (prop.type === "boolean") {
      flags.push(prop.name);
    }
  }
  if (settings.children != null) {
    controls.splice(1, 0, {
      key: "children",
      label: "label",
      options: [
        ["text", "Text"],
        [NONE, "Icon only"],
      ],
    });
  }
  return { controls, flags };
};

const initialState = (doc: Doc, controls: Control[]) => {
  const settings = doc.meta.playground ?? {};
  const state: Record<string, Value> = { environment: "live" };
  for (const control of controls) {
    const prop = doc.props.find(item => item.name === control.key);
    const fallback = unquote(prop?.defaultValue ?? null);
    const value =
      control.key === "color" && settings.color != null
        ? settings.color
        : control.key === "children"
          ? "text"
          : fallback === "true" || fallback === "false"
            ? fallback === "true"
            : (fallback ?? control.options[0]?.[0] ?? NONE);
    state[control.key] = control.options.some(([option]) => option === value)
      ? value
      : (control.options[0]?.[0] ?? NONE);
  }
  return state;
};

export const Playground = ({ doc }: { doc: Doc }) => {
  const LakeComponent = getComponent(doc);
  const [{ controls, flags }] = useState(() => buildControls(doc));
  const [state, setState] = useState(() => initialState(doc, controls));
  const [on, setOn] = useState<string[]>([]);
  const [contrast, setContrast] = useState<number | null>(null);
  const canvas = useRef<HTMLDivElement>(null);
  const label = doc.meta.playground?.children ?? doc.meta.title ?? doc.name;

  const props: Record<string, unknown> = {};
  for (const control of controls) {
    const value = state[control.key];
    if (control.key === "children") {
      continue;
    }
    if (value !== NONE) {
      props[control.key] = value;
    }
  }
  for (const flag of on) {
    props[flag] = true;
  }
  const iconOnly = state.children === NONE;
  if (iconOnly) {
    props.ariaLabel = label;
    props.icon ??= doc.meta.playground?.icons?.[0];
  }

  const code = Object.entries(props)
    .filter(([key, value]) => {
      const fallback = unquote(doc.props.find(prop => prop.name === key)?.defaultValue ?? null);
      return String(value) !== fallback;
    })
    .map(([key, value]) =>
      typeof value === "string" ? `${key}="${value}"` : `${key}={${String(value)}}`,
    )
    .join(" ");

  // Contrast between the label and its background, measured on the rendered component.
  useLayoutEffect(() => {
    const element = canvas.current?.querySelector<HTMLElement>(
      "[role=button], [role=link], button, a",
    );
    if (element == null || canvas.current == null) {
      return;
    }
    const textElement = [...element.querySelectorAll<HTMLElement>("*")].find(node =>
      [...node.childNodes].some(
        child => child.nodeType === Node.TEXT_NODE && child.textContent?.trim(),
      ),
    );
    const icon = element.querySelector<SVGElement>("svg");
    const foreground = getComputedStyle(textElement ?? icon ?? element).color;
    const own = getComputedStyle(element).backgroundColor;
    const background =
      own === "rgba(0, 0, 0, 0)" ? getComputedStyle(canvas.current).backgroundColor : own;
    setContrast(contrastRatio(foreground, background));
  });

  return (
    <div className="pv">
      <div className="pv-main">
        <div className="pv-canvas" ref={canvas} style={environmentStyle(String(state.environment))}>
          <div className="pv-stick">
            <LakeComponent {...props} onPress={() => {}}>
              {iconOnly ? undefined : label}
            </LakeComponent>
          </div>
        </div>
        <div className="pv-code">
          <code>
            {`<${doc.meta.component ?? doc.name}${code === "" ? "" : ` ${code}`}${iconOnly ? " />" : `>${label}</${doc.meta.component ?? doc.name}>`}`}
          </code>
        </div>
      </div>

      <div className="pv-side">
        {[
          ...controls,
          {
            key: "environment",
            label: "environment",
            options: ENVIRONMENTS.map((value): [Value, string] => [value, value]),
          },
        ].map(control => (
          <div className="pv-group" key={control.key}>
            {control.options.length > 3 ? (
              <>
                <label className="pv-label" htmlFor={`pv-${control.key}`}>
                  {control.label}
                </label>
                <div className="pv-select">
                  <select
                    id={`pv-${control.key}`}
                    value={String(state[control.key])}
                    onChange={event => {
                      const option = control.options.find(
                        ([value]) => String(value) === event.target.value,
                      );
                      setState(current => ({ ...current, [control.key]: option?.[0] ?? NONE }));
                    }}
                  >
                    {control.options.map(([value, name]) => (
                      <option key={String(value)} value={String(value)}>
                        {name}
                      </option>
                    ))}
                  </select>
                </div>
              </>
            ) : (
              <>
                <span className="pv-label">{control.label}</span>
                <div className="pv-seg" role="group" aria-label={control.label}>
                  {control.options.map(([value, name]) => (
                    <button
                      key={String(value)}
                      type="button"
                      aria-pressed={state[control.key] === value}
                      onClick={() => setState(current => ({ ...current, [control.key]: value }))}
                    >
                      {name}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        ))}

        {flags.length > 0 && (
          <div className="pv-group">
            <span className="pv-label">options</span>
            <div className="pv-chips" role="group" aria-label="Options">
              {flags.map(flag => (
                <button
                  key={flag}
                  type="button"
                  aria-pressed={on.includes(flag)}
                  onClick={() =>
                    setOn(current =>
                      current.includes(flag)
                        ? current.filter(item => item !== flag)
                        : [...current, flag],
                    )
                  }
                >
                  {flag}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="pv-group">
          <span className="pv-label">Check</span>
          <div className="pv-fact">
            <span>
              <span className={contrast != null && contrast < 4.5 ? "d bad" : "d"} />
              Text contrast
            </span>
            <b>
              {contrast == null
                ? "…"
                : `${contrast.toFixed(1)}:1 · ${contrast >= 4.5 ? "passes" : "fails AA"}`}
            </b>
          </div>
        </div>
      </div>
    </div>
  );
};
