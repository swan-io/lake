import { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { expect, fn, waitFor } from "storybook/test";
import { FocusTrap } from "../src/components/FocusTrap";
import { LakeButton } from "../src/components/LakeButton";
import { Space } from "../src/components/Space";

export default {
  title: "Interactivity/FocusTrap",
  component: FocusTrap,
} as Meta<typeof FocusTrap>;

type Args = { onEscapeFirst: () => void; onEscapeSecond: () => void };

const trapProps = { autoFocus: false, focusLock: false, returnFocus: false };

const SiblingTraps = ({ onEscapeFirst, onEscapeSecond }: Args) => {
  const [firstVisible, setFirstVisible] = useState(true);
  const [secondVisible, setSecondVisible] = useState(false);

  return (
    <>
      {firstVisible ? (
        <FocusTrap {...trapProps} onEscapeKey={onEscapeFirst}>
          <LakeButton onPress={() => setSecondVisible(true)}>Open the second</LakeButton>
        </FocusTrap>
      ) : null}

      <Space height={12} />

      {secondVisible ? (
        <FocusTrap {...trapProps} onEscapeKey={onEscapeSecond}>
          <LakeButton onPress={() => setFirstVisible(false)}>Close the first</LakeButton>
        </FocusTrap>
      ) : null}
    </>
  );
};

export const EscapeAfterAnEarlierTrapCloses: StoryObj<Args> = {
  args: { onEscapeFirst: fn(), onEscapeSecond: fn() },
  parameters: { a11y: { test: "off" } },
  render: args => <SiblingTraps {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Open the second" }));
    await userEvent.click(await canvas.findByRole("button", { name: "Close the first" }));
    await waitFor(() =>
      expect(canvas.queryByRole("button", { name: "Open the second" })).toBeNull(),
    );

    await userEvent.keyboard("{Escape}");
    await expect(args.onEscapeSecond).toHaveBeenCalledTimes(1);
    await expect(args.onEscapeFirst).not.toHaveBeenCalled();
  },
};

const NestedTraps = ({ onEscapeFirst, onEscapeSecond }: Args) => {
  const [innerVisible, setInnerVisible] = useState(false);

  return (
    <FocusTrap {...trapProps} onEscapeKey={onEscapeFirst}>
      <LakeButton onPress={() => setInnerVisible(true)}>Open the inner</LakeButton>
      <Space height={12} />

      {innerVisible ? (
        <FocusTrap
          {...trapProps}
          onEscapeKey={() => {
            onEscapeSecond();
            setInnerVisible(false);
          }}
        >
          <LakeButton>Inner</LakeButton>
        </FocusTrap>
      ) : null}
    </FocusTrap>
  );
};

export const EscapeClosesTheInnerTrapFirst: StoryObj<Args> = {
  args: { onEscapeFirst: fn(), onEscapeSecond: fn() },
  parameters: { a11y: { test: "off" } },
  render: args => <NestedTraps {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const openInner = canvas.getByRole("button", { name: "Open the inner" });

    await userEvent.click(openInner);
    await userEvent.click(await canvas.findByRole("button", { name: "Inner" }));

    await userEvent.keyboard("{Escape}");
    await expect(args.onEscapeSecond).toHaveBeenCalledTimes(1);
    await expect(args.onEscapeFirst).not.toHaveBeenCalled();
    await waitFor(() => expect(canvas.queryByRole("button", { name: "Inner" })).toBeNull());

    openInner.focus();
    await userEvent.keyboard("{Escape}");
    await expect(args.onEscapeFirst).toHaveBeenCalledTimes(1);
    await expect(args.onEscapeSecond).toHaveBeenCalledTimes(1);
  },
};

export const EscapeWithTrapsMountedTogether: StoryObj<Args> = {
  args: { onEscapeFirst: fn(), onEscapeSecond: fn() },
  parameters: { a11y: { test: "off" } },
  render: ({ onEscapeFirst, onEscapeSecond }) => (
    <FocusTrap {...trapProps} onEscapeKey={onEscapeFirst}>
      <FocusTrap {...trapProps} onEscapeKey={onEscapeSecond}>
        <LakeButton>Inner</LakeButton>
      </FocusTrap>
    </FocusTrap>
  ),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Inner" }));

    await userEvent.keyboard("{Escape}");
    await expect(args.onEscapeSecond).toHaveBeenCalledTimes(1);
    await expect(args.onEscapeFirst).not.toHaveBeenCalled();
  },
};
