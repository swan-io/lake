import { Meta, StoryObj } from "@storybook/react";
import { Fragment } from "react/jsx-runtime";
import { StyleSheet, View } from "react-native";
import { expect, fn, waitFor, within } from "storybook/test";
import { Box } from "../src/components/Box";
import { FocusTrap } from "../src/components/FocusTrap";
import { LakeButton } from "../src/components/LakeButton";
import { LakeCopyButton } from "../src/components/LakeCopyButton";
import { LakeText } from "../src/components/LakeText";
import { InformationTooltip, LakeTooltip } from "../src/components/LakeTooltip";
import { Pressable } from "../src/components/Pressable";
import { Space } from "../src/components/Space";
import { colors } from "../src/constants/design";
import { StoryBlock, StoryPart } from "./_StoriesComponents";

const styles = StyleSheet.create({
  target: {
    height: 40,
    paddingHorizontal: 20,
    backgroundColor: colors.gray[100],
    borderRadius: 6,
  },
});

export default {
  title: "Interactivity/Tooltip",
  component: LakeTooltip,
} as Meta<typeof LakeTooltip>;

export const Placements = () => {
  return (
    <StoryBlock title="Tooltip placements">
      <StoryPart title="Left">
        <Box direction="row" justifyContent="center">
          <LakeTooltip content="Tooltip content" placement="left">
            <Box style={styles.target} direction="row" justifyContent="center" alignItems="center">
              <LakeText>Hover to display tooltip on the left</LakeText>
            </Box>
          </LakeTooltip>
        </Box>
      </StoryPart>

      <StoryPart title="Center">
        <Box direction="row" justifyContent="center">
          <LakeTooltip content="Tooltip content" placement="center">
            <Box style={styles.target} direction="row" justifyContent="center" alignItems="center">
              <LakeText>Hover to display tooltip in the middle</LakeText>
            </Box>
          </LakeTooltip>
        </Box>
      </StoryPart>

      <StoryPart title="Right">
        <Box direction="row" justifyContent="center">
          <LakeTooltip content="Tooltip content" placement="right">
            <Box style={styles.target} direction="row" justifyContent="center" alignItems="center">
              <LakeText>Hover to display tooltip on the right</LakeText>
            </Box>
          </LakeTooltip>
        </Box>
      </StoryPart>

      <StoryPart title="Auto">
        <Box direction="row" justifyContent="center">
          {Array.from({ length: 10 }, (_, index) => (
            <Fragment key={String(index)}>
              {index > 0 ? <Space width={12} /> : null}

              <LakeTooltip content="Tooltip content">
                <Box
                  style={styles.target}
                  direction="row"
                  justifyContent="center"
                  alignItems="center"
                >
                  <LakeText>Hover</LakeText>
                </Box>
              </LakeTooltip>
            </Fragment>
          ))}
        </Box>
      </StoryPart>
    </StoryBlock>
  );
};

export const InfoTooltip = () => {
  return (
    <StoryBlock title="Information Tooltip">
      <StoryPart title="Default">
        <Box direction="row" justifyContent="center">
          <InformationTooltip text="Default information tooltip" />
        </Box>
      </StoryPart>

      <StoryPart title="Focusable, with an accessible name">
        <Box direction="row" justifyContent="center">
          <InformationTooltip
            text="Information tooltip that keyboard users can reach"
            focusable={true}
          />
        </Box>
      </StoryPart>

      <StoryPart title="With custom icon">
        <Box direction="row" justifyContent="center">
          <InformationTooltip
            icon="building-shop-regular"
            text="Information tooltip with custom icon"
          />
        </Box>
      </StoryPart>

      <StoryPart title="With custom size">
        <Box direction="row" justifyContent="center">
          <InformationTooltip
            icon="lake-face-id"
            text="Information tooltip with custom icon"
            iconSize={72}
          />
        </Box>
      </StoryPart>
    </StoryBlock>
  );
};

export const Behaviors = () => {
  return (
    <StoryBlock title="Tooltip behaviors">
      <StoryPart title="Match Reference Width">
        <Box direction="row" justifyContent="center">
          <LakeTooltip
            content="Lorem ipsum dolor sit amet consectetur adipisicing elit."
            placement="center"
            matchReferenceWidth={true}
          >
            <Box style={styles.target} direction="row" justifyContent="center" alignItems="center">
              <LakeText>Hover to display tooltip at bottom</LakeText>
            </Box>
          </LakeTooltip>
        </Box>
      </StoryPart>

      <StoryPart title="Without arrow">
        <Box direction="row" justifyContent="center">
          <LakeTooltip
            content="Lorem ipsum dolor sit amet consectetur adipisicing elit."
            placement="center"
            hideArrow={true}
          >
            <Box style={styles.target} direction="row" justifyContent="center" alignItems="center">
              <LakeText>Hover to display tooltip at bottom</LakeText>
            </Box>
          </LakeTooltip>
        </Box>
      </StoryPart>

      <StoryPart title="Display onfocus">
        <Box direction="row" justifyContent="center">
          <LakeTooltip
            content="Lorem ipsum dolor sit amet consectetur adipisicing elit."
            placement="center"
            togglableOnFocus={true}
          >
            <Pressable>
              <Box
                style={styles.target}
                direction="row"
                justifyContent="center"
                alignItems="center"
              >
                <LakeText>Focus or hover to display tooltip at bottom</LakeText>
              </Box>
            </Pressable>
          </LakeTooltip>
        </Box>
      </StoryPart>

      <StoryPart title="Disabled">
        <Box direction="row" justifyContent="center">
          <LakeTooltip
            content="Lorem ipsum dolor sit amet consectetur adipisicing elit."
            placement="center"
            disabled={true}
          >
            <Box style={styles.target} direction="row" justifyContent="center" alignItems="center">
              <LakeText>Tooltip should not be displayed on hover</LakeText>
            </Box>
          </LakeTooltip>
        </Box>
      </StoryPart>
    </StoryBlock>
  );
};

const FocusableTarget = ({ children }: { children: string }) => (
  <Pressable>
    <Box style={styles.target} direction="row" justifyContent="center" alignItems="center">
      <LakeText>{children}</LakeText>
    </Box>
  </Pressable>
);

export const DismissWithEscape: StoryObj<{ onHide: () => void; onKeyDownCapture: () => void }> = {
  args: { onHide: fn(), onKeyDownCapture: fn() },
  parameters: { a11y: { test: "off" }, chromatic: { disableSnapshot: true } },
  render: ({ onHide, onKeyDownCapture }) => (
    <View onKeyDownCapture={onKeyDownCapture}>
      <Box direction="row" justifyContent="center">
        <LakeTooltip content="Tooltip content" togglableOnFocus={true} onHide={onHide}>
          <FocusableTarget>Focus me</FocusableTarget>
        </LakeTooltip>

        <Space width={12} />
        <FocusableTarget>Other</FocusableTarget>
      </Box>
    </View>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const page = within(document.body);

    await userEvent.tab();
    const trigger = document.activeElement;
    await expect(await page.findByRole("tooltip")).toBeVisible();

    await userEvent.keyboard("a");
    await expect(args.onKeyDownCapture).toHaveBeenCalledTimes(1);
    await expect(page.getByRole("tooltip")).toBeVisible();

    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(page.queryByRole("tooltip")).toBeNull());
    await expect(trigger).toHaveFocus();
    await expect(args.onHide).toHaveBeenCalledTimes(1);

    await userEvent.tab();
    await userEvent.tab({ shift: true });
    await expect(await page.findByRole("tooltip")).toBeVisible();

    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(page.queryByRole("tooltip")).toBeNull());

    await userEvent.hover(canvas.getByText("Focus me"));
    await expect(await page.findByRole("tooltip")).toBeVisible();
  },
};

export const ActivateAfterDismissing: StoryObj = {
  parameters: { a11y: { test: "off" }, chromatic: { disableSnapshot: true } },
  render: () => (
    <Box direction="row" justifyContent="center">
      <LakeCopyButton valueToCopy="value" copyText="Copy" copiedText="Copied" />
      <Space width={12} />

      <LakeTooltip content="Tooltip content" togglableOnFocus={true}>
        <LakeButton>Press me</LakeButton>
      </LakeTooltip>
    </Box>
  ),
  play: async ({ userEvent }) => {
    const page = within(document.body);

    await userEvent.tab();
    await expect(await page.findByText("Copy")).toBeVisible();

    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(page.queryByRole("tooltip")).toBeNull());

    await userEvent.keyboard("{Enter}");
    await expect(await page.findByText("Copied")).toBeVisible();

    await userEvent.tab();
    await expect(await page.findByText("Tooltip content")).toBeVisible();

    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(page.queryByRole("tooltip")).toBeNull());

    await userEvent.keyboard(" ");
    await expect(await page.findByText("Tooltip content")).toBeVisible();
  },
};

export const DismissInsideAFocusTrap: StoryObj<{ onEscapeKey: () => void }> = {
  args: { onEscapeKey: fn() },
  parameters: { a11y: { test: "off" } },
  render: ({ onEscapeKey }) => (
    <FocusTrap autoFocus={true} focusLock={true} returnFocus={false} onEscapeKey={onEscapeKey}>
      <Box direction="row" justifyContent="center">
        <LakeTooltip content="Tooltip content" togglableOnFocus={true}>
          <FocusableTarget>Focus me</FocusableTarget>
        </LakeTooltip>
      </Box>
    </FocusTrap>
  ),
  play: async ({ args, userEvent }) => {
    const page = within(document.body);

    await expect(await page.findByRole("tooltip")).toBeVisible();

    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(page.queryByRole("tooltip")).toBeNull());
    await expect(args.onEscapeKey).not.toHaveBeenCalled();

    await userEvent.keyboard("{Escape}");
    await expect(args.onEscapeKey).toHaveBeenCalledTimes(1);
  },
};

export const EscapeKeepsATooltipOpenedByHover: StoryObj<{ onHide: () => void }> = {
  args: { onHide: fn() },
  parameters: { a11y: { test: "off" } },
  render: ({ onHide }) => (
    <Box direction="row" justifyContent="center">
      <LakeTooltip content="Tooltip content" togglableOnFocus={true} onHide={onHide}>
        <FocusableTarget>Hover me</FocusableTarget>
      </LakeTooltip>
    </Box>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const page = within(document.body);

    await userEvent.hover(canvas.getByText("Hover me"));
    await expect(await page.findByRole("tooltip")).toBeVisible();

    await userEvent.keyboard("{Escape}");
    await expect(page.getByRole("tooltip")).toBeVisible();
    await expect(args.onHide).not.toHaveBeenCalled();
  },
};

export const EscapeSkipsAHoverOnlyTooltip: StoryObj<{ onKeyDownCapture: () => void }> = {
  args: { onKeyDownCapture: fn() },
  parameters: { a11y: { test: "off" } },
  render: ({ onKeyDownCapture }) => (
    <View onKeyDownCapture={onKeyDownCapture}>
      <Box direction="row" justifyContent="center">
        <LakeTooltip content="Tooltip content">
          <FocusableTarget>Hover me</FocusableTarget>
        </LakeTooltip>
      </Box>
    </View>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const page = within(document.body);

    await userEvent.tab();
    await userEvent.hover(canvas.getByText("Hover me"));
    await expect(await page.findByRole("tooltip")).toBeVisible();

    await userEvent.keyboard("{Escape}");
    await expect(args.onKeyDownCapture).toHaveBeenCalledTimes(1);
    await expect(page.getByRole("tooltip")).toBeVisible();
  },
};

export const EscapeSkipsADisabledTooltip: StoryObj<{ onKeyDownCapture: () => void }> = {
  args: { onKeyDownCapture: fn() },
  parameters: { a11y: { test: "off" } },
  render: ({ onKeyDownCapture }) => (
    <View onKeyDownCapture={onKeyDownCapture}>
      <Box direction="row" justifyContent="center">
        <LakeTooltip content="Tooltip content" togglableOnFocus={true} disabled={true}>
          <FocusableTarget>Focus me</FocusableTarget>
        </LakeTooltip>
      </Box>
    </View>
  ),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.tab();
    await expect(document.activeElement?.contains(canvas.getByText("Focus me"))).toBe(true);

    await userEvent.keyboard("{Escape}");
    await expect(args.onKeyDownCapture).toHaveBeenCalledTimes(1);
  },
};
