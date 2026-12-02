import { fireEvent } from "@testing-library/dom";
import { cleanup, render } from "@testing-library/react";
import { ReactNode } from "react";
import { afterEach, expect, test, vi } from "vitest";
import { FocusTrap } from "../FocusTrap";

type TrapProps = {
  name: string;
  onEscapeKey: () => void;
  children?: ReactNode;
};

const Trap = ({ name, onEscapeKey, children }: TrapProps) => (
  <FocusTrap autoFocus={false} focusLock={false} returnFocus={false} onEscapeKey={onEscapeKey}>
    <button type="button">{name}</button>
    {children}
  </FocusTrap>
);

const pressEscape = (element: HTMLElement) => fireEvent.keyDown(element, { key: "Escape" });

afterEach(() => {
  cleanup();
});

test("the remaining trap handles Escape after an earlier one unmounts", () => {
  const onEscapeFirst = vi.fn();
  const onEscapeSecond = vi.fn();

  const Traps = ({ first, second }: { first: boolean; second: boolean }) => (
    <>
      {first ? <Trap name="First" onEscapeKey={onEscapeFirst} /> : null}
      {second ? <Trap name="Second" onEscapeKey={onEscapeSecond} /> : null}
    </>
  );

  const utils = render(<Traps first={true} second={false} />);
  utils.rerender(<Traps first={true} second={true} />);
  utils.rerender(<Traps first={false} second={true} />);

  pressEscape(utils.getByRole("button", { name: "Second" }));
  expect(onEscapeSecond).toHaveBeenCalledTimes(1);
  expect(onEscapeFirst).not.toHaveBeenCalled();
});

test("the inner trap handles Escape first, then the outer one once the inner unmounts", () => {
  const onEscapeOuter = vi.fn();
  const onEscapeInner = vi.fn();

  const Traps = ({ inner }: { inner: boolean }) => (
    <Trap name="Outer" onEscapeKey={onEscapeOuter}>
      {inner ? <Trap name="Inner" onEscapeKey={onEscapeInner} /> : null}
    </Trap>
  );

  const utils = render(<Traps inner={false} />);
  utils.rerender(<Traps inner={true} />);

  pressEscape(utils.getByRole("button", { name: "Inner" }));
  expect(onEscapeInner).toHaveBeenCalledTimes(1);
  expect(onEscapeOuter).not.toHaveBeenCalled();

  utils.rerender(<Traps inner={false} />);

  pressEscape(utils.getByRole("button", { name: "Outer" }));
  expect(onEscapeOuter).toHaveBeenCalledTimes(1);
  expect(onEscapeInner).toHaveBeenCalledTimes(1);
});

test("the inner trap handles Escape when both traps mount in the same render", () => {
  const onEscapeOuter = vi.fn();
  const onEscapeInner = vi.fn();

  const utils = render(
    <Trap name="Outer" onEscapeKey={onEscapeOuter}>
      <Trap name="Inner" onEscapeKey={onEscapeInner} />
    </Trap>,
  );

  pressEscape(utils.getByRole("button", { name: "Inner" }));
  expect(onEscapeInner).toHaveBeenCalledTimes(1);
  expect(onEscapeOuter).not.toHaveBeenCalled();
});
