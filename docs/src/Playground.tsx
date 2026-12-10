// The playground: the real component on a canvas, controls on the right, the code underneath,
// and the text contrast measured on what the browser draws.
import { type ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";
import { contrastRatio } from "./color";

type State = Record<string, string>;
type Control = { key: string; label: string; options: [string, string][] };

export type PlaygroundTools = {
  // When the state last changed, in ms: a stable start for timers like disabledUntil.
  since: number;
  set: (patch: State) => void;
  toast: (message: string) => void;
};

const ENVIRONMENT: Control = {
  key: "environment",
  label: "Environment",
  options: [
    ["live", "Live"],
    ["sandbox", "Sandbox"],
  ],
};

export const Playground = ({
  title,
  text,
  controls,
  initial,
  render,
  code,
  after,
}: {
  title: string;
  text: string;
  controls: Control[];
  initial: State;
  render: (state: State, tools: PlaygroundTools) => ReactNode;
  code: (state: State) => string;
  // A state that ends by itself: [milliseconds, the state it goes back to].
  after?: (state: State) => [number, State] | null;
}) => {
  const [state, setState] = useState<State>({ environment: "live", ...initial });
  const [message, setMessage] = useState<string | null>(null);
  const [contrast, setContrast] = useState<number | null>(null);
  const box = useRef<HTMLDivElement>(null);

  const set = (patch: State) =>
    setState(current => ({ ...current, ...patch, since: String(Date.now()) }));
  const tools: PlaygroundTools = { since: Number(state.since ?? 0), set, toast: setMessage };

  // The page follows the environment, like the Dashboard: live or sandbox accent.
  // Before the contrast is measured, so it reads the new colours.
  useLayoutEffect(() => {
    document.documentElement.classList.toggle("sbx", state.environment === "sandbox");
  }, [state.environment]);
  useEffect(() => () => document.documentElement.classList.remove("sbx"), []);

  useEffect(() => {
    if (message == null) {
      return;
    }
    const timer = setTimeout(() => setMessage(null), 1600);
    return () => clearTimeout(timer);
  }, [message]);

  const ending = after?.(state) ?? null;
  const endingKey = JSON.stringify(state);
  // biome-ignore lint/correctness/useExhaustiveDependencies: restart only when the state changes
  useEffect(() => {
    if (ending == null) {
      return;
    }
    const timer = setTimeout(() => set(ending[1]), ending[0]);
    return () => clearTimeout(timer);
  }, [endingKey]);

  // Contrast between the label and its background, on the rendered component.
  useLayoutEffect(() => {
    const element = box.current?.querySelector<HTMLElement>("[data-part=container]");
    if (element == null || box.current == null) {
      return;
    }
    const label =
      element.querySelector<HTMLElement>("[data-part=label]") ??
      element.querySelector<HTMLElement>("[data-part=icon]") ??
      element;
    const own = getComputedStyle(element).backgroundColor;
    const background = own === "rgba(0, 0, 0, 0)" ? "rgb(255, 255, 255)" : own;
    setContrast(contrastRatio(getComputedStyle(label).color, background));
  });

  const pressed = (control: Control, value: string) => {
    set({ [control.key]: value });
    requestAnimationFrame(() =>
      document
        .querySelector<HTMLElement>(`.pv [data-k="${control.key}"][data-v="${value}"]`)
        ?.focus({ preventScroll: true }),
    );
  };

  return (
    <div className="pv">
      <div className="pv-main">
        <div className="pv-canvas">
          <div className={message == null ? "toast" : "toast on"} role="status">
            {message}
          </div>
          <div className="panel">
            <div className="ph">
              <b>{title}</b>
              <p>{text}</p>
            </div>
            <div className="pb" ref={box}>
              <div className="still-row">{render(state, tools)}</div>
            </div>
          </div>
        </div>
        <div className="pv-code">
          <span className="env">{state.environment === "sandbox" ? "Sandbox" : "Live"}</span>
          <code>{code(state)}</code>
        </div>
      </div>

      <div className="pv-side">
        <div className="ctrl">
          {[...controls, ENVIRONMENT].map(control => (
            <div className="pv-group" key={control.key}>
              {control.options.length > 3 ? (
                <>
                  <label className="pv-label" htmlFor={`sel-${control.key}`}>
                    {control.label}
                  </label>
                  <div className="pv-select">
                    <select
                      id={`sel-${control.key}`}
                      value={state[control.key]}
                      onChange={event => set({ [control.key]: event.target.value })}
                    >
                      {control.options.map(([value, name]) => (
                        <option key={value} value={value}>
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
                        key={value}
                        type="button"
                        data-k={control.key}
                        data-v={value}
                        aria-pressed={state[control.key] === value}
                        onClick={() => pressed(control, value)}
                      >
                        {name}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
        <div className="pv-group">
          <span className="pv-label">Check</span>
          <div className="pv-fact">
            <span>
              <span className={contrast != null && contrast < 4.5 ? "d bad" : "d"} />
              Text contrast
            </span>
            <b>
              {contrast == null
                ? ""
                : `${contrast.toFixed(1)}:1${contrast >= 4.5 ? " · passes" : " · fails AA"}`}
            </b>
          </div>
        </div>
      </div>
    </div>
  );
};
