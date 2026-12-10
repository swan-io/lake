import { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { NativeSyntheticEvent, StyleSheet, View } from "react-native";
import { expect, fn } from "storybook/test";
import { Except } from "type-fest";
import {
  CheckboxProps,
  LabelledCheckboxProps,
  LakeCheckbox,
  LakeLabelledCheckbox,
} from "../src/components/LakeCheckbox";
import { Pressable } from "../src/components/Pressable";
import { StoryBlock, StoryPart } from "./_StoriesComponents";

const styles = StyleSheet.create({
  container: {
    alignSelf: "flex-start",
  },
});

export default {
  title: "Forms/Checkbox",
  component: LakeCheckbox,
} as Meta<typeof LakeCheckbox>;

const InteractiveCheckbox = ({
  defaultValue = false,
  ...props
}: Except<CheckboxProps, "value"> & { defaultValue?: CheckboxProps["value"] }) => {
  const [value, setValue] = useState(defaultValue);

  const toggle = () => {
    setValue(v => v !== true);
  };

  return (
    <Pressable style={styles.container} onPress={toggle} disabled={props.disabled}>
      <LakeCheckbox value={value} {...props} />
    </Pressable>
  );
};

const InteractiveLabelledCheckbox = ({
  defaultValue = false,
  ...props
}: Except<LabelledCheckboxProps, "value" | "onValueChange"> & {
  defaultValue?: CheckboxProps["value"];
}) => {
  const [value, setValue] = useState(defaultValue);

  const toggle = () => {
    setValue(v => v !== true);
  };

  return (
    <View style={styles.container}>
      <LakeLabelledCheckbox value={value} onValueChange={toggle} {...props} />
    </View>
  );
};

export const Variations = () => {
  return (
    <StoryBlock title="Variations">
      <StoryPart title="Default">
        <InteractiveCheckbox />
      </StoryPart>

      <StoryPart title="Indeterminate">
        <InteractiveCheckbox defaultValue="mixed" />
      </StoryPart>

      <StoryPart title="Labelled">
        <InteractiveLabelledCheckbox label="Enabled" />
      </StoryPart>

      <StoryPart title="Labelled error">
        <InteractiveLabelledCheckbox label="Enabled" isError={true} />
      </StoryPart>

      <StoryPart title="Disabled">
        <InteractiveCheckbox disabled={true} />
      </StoryPart>

      <StoryPart title="Disabled checked">
        <InteractiveCheckbox defaultValue={true} disabled={true} />
      </StoryPart>

      <StoryPart title="Indeterminate checked">
        <InteractiveCheckbox defaultValue="mixed" disabled={true} />
      </StoryPart>

      <StoryPart title="Error">
        <InteractiveCheckbox isError={true} />
      </StoryPart>
    </StoryBlock>
  );
};

export const Colors = () => {
  return (
    <StoryBlock title="Colors" description="Checkbox color impacts only checked state">
      <StoryPart title="Default">
        <InteractiveCheckbox defaultValue={true} />
      </StoryPart>

      <StoryPart title="gray">
        <InteractiveCheckbox defaultValue={true} color="gray" />
      </StoryPart>

      <StoryPart title="live">
        <InteractiveCheckbox defaultValue={true} color="live" />
      </StoryPart>

      <StoryPart title="sandbox">
        <InteractiveCheckbox defaultValue={true} color="sandbox" />
      </StoryPart>

      <StoryPart title="positive">
        <InteractiveCheckbox defaultValue={true} color="positive" />
      </StoryPart>

      <StoryPart title="warning">
        <InteractiveCheckbox defaultValue={true} color="warning" />
      </StoryPart>

      <StoryPart title="negative">
        <InteractiveCheckbox defaultValue={true} color="negative" />
      </StoryPart>

      <StoryPart title="current">
        <InteractiveCheckbox defaultValue={true} color="current" />
      </StoryPart>

      <StoryPart title="partner">
        <InteractiveCheckbox defaultValue={true} color="partner" />
      </StoryPart>

      <StoryPart title="swan">
        <InteractiveCheckbox defaultValue={true} color="swan" />
      </StoryPart>

      <StoryPart title="shakespear">
        <InteractiveCheckbox defaultValue={true} color="shakespear" />
      </StoryPart>

      <StoryPart title="darkPink">
        <InteractiveCheckbox defaultValue={true} color="darkPink" />
      </StoryPart>

      <StoryPart title="sunglow">
        <InteractiveCheckbox defaultValue={true} color="sunglow" />
      </StoryPart>

      <StoryPart title="mediumSladeBlue">
        <InteractiveCheckbox defaultValue={true} color="mediumSladeBlue" />
      </StoryPart>
    </StoryBlock>
  );
};

export const ToggleWithKeyboard: StoryObj<{
  onKeyDown: (event: NativeSyntheticEvent<KeyboardEvent>) => void;
}> = {
  args: { onKeyDown: fn() },
  render: ({ onKeyDown }) => (
    <View style={styles.container} onKeyDown={onKeyDown}>
      <InteractiveLabelledCheckbox label="Accept the terms" />
      <InteractiveLabelledCheckbox label="Subscribe to the newsletter" />
      <InteractiveLabelledCheckbox label="Disabled" disabled={true} />
    </View>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const checkbox = canvas.getByRole("checkbox", { name: "Accept the terms" });
    const newsletter = canvas.getByRole("checkbox", { name: "Subscribe to the newsletter" });
    const disabled = canvas.getByRole("checkbox", { name: "Disabled" });

    await userEvent.tab();
    await expect(checkbox).toHaveFocus();

    await userEvent.keyboard(" ");
    await expect(checkbox).toHaveAttribute("aria-checked", "true");
    await expect(args.onKeyDown).toHaveBeenLastCalledWith(
      expect.objectContaining({ nativeEvent: expect.objectContaining({ defaultPrevented: true }) }),
    );

    await userEvent.keyboard(" ");
    await expect(checkbox).toHaveAttribute("aria-checked", "false");

    await userEvent.keyboard("{Enter}");
    await expect(checkbox).toHaveAttribute("aria-checked", "true");

    await userEvent.keyboard("[Space>]{Tab}[/Space]");
    await expect(newsletter).toHaveFocus();
    await expect(checkbox).toHaveAttribute("aria-checked", "true");
    await expect(newsletter).toHaveAttribute("aria-checked", "false");

    await userEvent.keyboard("[Space>]{Shift>}{Tab}{/Shift}[/Space]");
    await expect(checkbox).toHaveFocus();
    await expect(checkbox).toHaveAttribute("aria-checked", "true");

    await userEvent.click(disabled);
    await expect(disabled).toHaveFocus();
    await userEvent.keyboard(" ");
    await expect(disabled).toHaveAttribute("aria-checked", "false");
  },
};
