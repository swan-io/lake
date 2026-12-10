import { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { expect } from "storybook/test";
import { LakeRadio } from "../src/components/LakeRadio";
import { LakeText } from "../src/components/LakeText";
import { Pressable } from "../src/components/Pressable";
import { Space } from "../src/components/Space";
import { colors } from "../src/constants/design";
import { StoryBlock, StoryPart } from "./_StoriesComponents";

const styles = StyleSheet.create({
  item: {
    alignItems: "center",
    flexDirection: "row",
  },
});

export default {
  title: "Forms/Radio",
  component: LakeRadio,
} as Meta<typeof LakeRadio>;

export const Variations = () => {
  return (
    <StoryBlock
      title="Variations"
      description="Radio component is just the UI pill, for editable Radio with several choice, you can use `ChoicePicker` or implement your own Radio selector with Pressable"
    >
      <StoryPart title="Disabled">
        <LakeRadio value={false} disabled={true} />
      </StoryPart>

      <StoryPart title="Selected and disabled">
        <LakeRadio value={true} disabled={true} />
      </StoryPart>

      <StoryPart title="Not selected">
        <LakeRadio value={false} />
      </StoryPart>

      <StoryPart title="Selected">
        <LakeRadio value={true} />
      </StoryPart>

      <StoryPart title="With error">
        <LakeRadio isError={true} value={false} />
      </StoryPart>
    </StoryBlock>
  );
};

export const Colors = () => {
  return (
    <StoryBlock title="Colors" description="Radio color impacts only selected state">
      <StoryPart title="Default">
        <LakeRadio value={true} />
      </StoryPart>

      <StoryPart title="gray">
        <LakeRadio value={true} color="gray" />
      </StoryPart>

      <StoryPart title="live">
        <LakeRadio value={true} color="live" />
      </StoryPart>

      <StoryPart title="sandbox">
        <LakeRadio value={true} color="sandbox" />
      </StoryPart>

      <StoryPart title="positive">
        <LakeRadio value={true} color="positive" />
      </StoryPart>

      <StoryPart title="warning">
        <LakeRadio value={true} color="warning" />
      </StoryPart>

      <StoryPart title="negative">
        <LakeRadio value={true} color="negative" />
      </StoryPart>

      <StoryPart title="current">
        <LakeRadio value={true} color="current" />
      </StoryPart>

      <StoryPart title="partner">
        <LakeRadio value={true} color="partner" />
      </StoryPart>

      <StoryPart title="swan">
        <LakeRadio value={true} color="swan" />
      </StoryPart>

      <StoryPart title="shakespear">
        <LakeRadio value={true} color="shakespear" />
      </StoryPart>

      <StoryPart title="darkPink">
        <LakeRadio value={true} color="darkPink" />
      </StoryPart>

      <StoryPart title="sunglow">
        <LakeRadio value={true} color="sunglow" />
      </StoryPart>

      <StoryPart title="mediumSladeBlue">
        <LakeRadio value={true} color="mediumSladeBlue" />
      </StoryPart>
    </StoryBlock>
  );
};

const frequencies = ["Monthly", "Yearly"];

const FrequencyPicker = () => {
  const [selected, setSelected] = useState(frequencies[0]);

  return (
    <View role="radiogroup" aria-label="Frequency">
      {frequencies.map(frequency => (
        <Pressable
          key={frequency}
          role="radio"
          aria-checked={frequency === selected}
          style={styles.item}
          onPress={() => setSelected(frequency)}
        >
          <LakeRadio value={frequency === selected} />
          <Space width={8} />
          <LakeText color={colors.gray[900]}>{frequency}</LakeText>
        </Pressable>
      ))}
    </View>
  );
};

export const SelectWithSpace: StoryObj = {
  render: () => <FrequencyPicker />,
  play: async ({ canvas, userEvent }) => {
    const yearly = canvas.getByRole("radio", { name: "Yearly" });

    await userEvent.tab();
    await userEvent.tab();
    await expect(yearly).toHaveFocus();

    await userEvent.keyboard(" ");
    await expect(yearly).toHaveAttribute("aria-checked", "true");
    await expect(canvas.getByRole("radio", { name: "Monthly" })).toHaveAttribute(
      "aria-checked",
      "false",
    );
  },
};
