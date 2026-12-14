import { Meta, StoryObj } from "@storybook/react";
import { Text, View } from "react-native";
import { expect, within } from "storybook/test";
import { Grid } from "../src/components/Grid";
import { LakeCopyButton } from "../src/components/LakeCopyButton";
import { LakeLabel } from "../src/components/LakeLabel";
import { LakeText } from "../src/components/LakeText";
import { LakeTextInput } from "../src/components/LakeTextInput";
import { Space } from "../src/components/Space";
import { Tag } from "../src/components/Tag";
import { StoryBlock, StoryPart } from "./_StoriesComponents";

export default {
  title: "Forms/Label",
  component: LakeLabel,
} as Meta<typeof LakeLabel>;

const label = "Creditor IBAN";
export const ReadOnly = () => {
  return (
    <StoryBlock title="Readonly label">
      <StoryPart title="Color variations">
        <Grid numColumns={5} horizontalSpace={8} verticalSpace={8}>
          <LakeLabel label="Default" render={id => <LakeTextInput id={id} disabled={true} />} />

          <LakeLabel
            label="Gray"
            readOnly={true}
            color="gray"
            render={id => <LakeTextInput id={id} disabled={true} />}
          />

          <LakeLabel
            label="Live"
            readOnly={true}
            color="live"
            render={id => <LakeTextInput id={id} disabled={true} />}
          />

          <LakeLabel
            label="Sandbox"
            readOnly={true}
            color="sandbox"
            render={id => <LakeTextInput id={id} disabled={true} />}
          />

          <LakeLabel
            label="Positive"
            readOnly={true}
            color="positive"
            render={id => <LakeTextInput id={id} disabled={true} />}
          />

          <LakeLabel
            label="Warning"
            readOnly={true}
            color="warning"
            render={id => <LakeTextInput id={id} disabled={true} />}
          />

          <LakeLabel
            label="Negative"
            readOnly={true}
            color="negative"
            render={id => <LakeTextInput id={id} disabled={true} />}
          />

          <LakeLabel
            label="Current"
            readOnly={true}
            color="current"
            render={id => <LakeTextInput id={id} disabled={true} />}
          />

          <LakeLabel
            label="Partner"
            readOnly={true}
            color="partner"
            render={id => <LakeTextInput id={id} disabled={true} />}
          />

          <LakeLabel
            label="Swan"
            readOnly={true}
            color="swan"
            render={id => <LakeTextInput id={id} disabled={true} />}
          />

          <LakeLabel
            label="Shakespear"
            readOnly={true}
            color="shakespear"
            render={id => <LakeTextInput id={id} disabled={true} />}
          />

          <LakeLabel
            label="DarkPink"
            readOnly={true}
            color="darkPink"
            render={id => <LakeTextInput id={id} disabled={true} />}
          />

          <LakeLabel
            label="Sunglow"
            readOnly={true}
            color="sunglow"
            render={id => <LakeTextInput id={id} disabled={true} />}
          />

          <LakeLabel
            label="MediumSladeBlue"
            readOnly={true}
            color="mediumSladeBlue"
            render={id => <LakeTextInput id={id} disabled={true} />}
          />
        </Grid>
      </StoryPart>
    </StoryBlock>
  );
};

export const Types = () => {
  return (
    <StoryBlock title="Types labels">
      <StoryPart title="Default">
        <LakeLabel label={label} render={id => <LakeTextInput id={id} />} />
      </StoryPart>

      <StoryPart title="Form">
        <LakeLabel label={label} render={id => <LakeTextInput id={id} />} type="form" />
      </StoryPart>

      <StoryPart title="Form Small">
        <LakeLabel label={label} render={id => <LakeTextInput id={id} />} type="formSmall" />
      </StoryPart>

      <StoryPart title="View">
        <LakeLabel label={label} render={() => <LakeText>Value</LakeText>} type="view" />

        <Space height={20} />
      </StoryPart>

      <StoryPart title="View Small">
        <LakeLabel label={label} render={() => <LakeText>Value</LakeText>} type="viewSmall" />
      </StoryPart>
    </StoryBlock>
  );
};

export const Variations = () => {
  return (
    <StoryBlock title="Variations labels">
      <StoryPart title="Optional label">
        <LakeLabel
          label={label}
          render={id => <LakeTextInput id={id} disabled={true} />}
          optionalLabel="Optional label"
        />
      </StoryPart>

      <Space height={20} />

      <StoryPart title="Extra">
        <LakeLabel
          label={label}
          render={id => <LakeTextInput id={id} disabled={true} />}
          extra={() => (
            <>
              <Space width={4} />
              <Text>Extra</Text>
            </>
          )}
        />
      </StoryPart>

      <Space height={20} />

      <StoryPart title="Help">
        <LakeLabel
          label={label}
          render={id => <LakeTextInput id={id} disabled={true} />}
          help={
            <>
              <Space width={4} />
              <Text>Help</Text>
            </>
          }
        />
      </StoryPart>

      <Space height={20} />

      <StoryPart title="With actions and input">
        <LakeLabel
          label={label}
          render={id => <LakeTextInput id={id} disabled={true} />}
          actions={<LakeCopyButton valueToCopy={""} copyText={"Copy"} copiedText={"Copied"} />}
        />
      </StoryPart>

      <StoryPart title="With actions centered with content">
        <LakeLabel
          label={label}
          render={id => <LakeTextInput id={id} disabled={true} />}
          actions={<LakeCopyButton valueToCopy={""} copyText={"Copy"} copiedText={"Copied"} />}
          actionsAlign="content"
        />
      </StoryPart>

      <StoryPart title="With actions and tag">
        <LakeLabel
          label={label}
          type="view"
          render={() => <Tag color="warning">In progress</Tag>}
          actions={<LakeCopyButton valueToCopy={""} copyText={"Copy"} copiedText={"Copied"} />}
          actionsAlign="content"
        />
      </StoryPart>

      <StoryPart title="With actions and multi line tags">
        <LakeLabel
          label={label}
          type="view"
          render={() => (
            <View style={{ gap: 8 }}>
              <Tag color="warning">In progress</Tag>
              <Tag color="warning">In progress</Tag>
            </View>
          )}
          actions={<LakeCopyButton valueToCopy={""} copyText={"Copy"} copiedText={"Copied"} />}
          actionsAlign="content"
        />
      </StoryPart>
    </StoryBlock>
  );
};

const LONG_LABEL = "When did you first notice a card was missing?";
const LONG_OPTIONAL_PHRASE = "not the address of your organization but the one where you get mail";

export const LongOptionalLabel: StoryObj<typeof LakeLabel> = {
  parameters: { a11y: { test: "off" } },
  render: () => (
    <>
      <View testID="long-form-label" style={{ maxWidth: 260 }}>
        <LakeLabel
          label={LONG_LABEL}
          render={id => <LakeTextInput id={id} />}
          optionalLabel="Optional"
        />
      </View>

      <View testID="long-view-label" style={{ maxWidth: 260 }}>
        <LakeLabel
          type="view"
          label={LONG_LABEL}
          render={() => <LakeText>01/01/2026</LakeText>}
          optionalLabel="Optional"
        />
      </View>

      <View testID="long-optional-phrase" style={{ maxWidth: 200 }}>
        <LakeLabel
          label="Address"
          render={id => <LakeTextInput id={id} />}
          optionalLabel={LONG_OPTIONAL_PHRASE}
        />
      </View>
    </>
  ),
  play: async ({ canvas }) => {
    const charBox = (node: ChildNode | null, index: number) => {
      const range = document.createRange();
      if (node != null) {
        range.setStart(node, index);
        range.setEnd(node, index + 1);
      }
      return range.getBoundingClientRect();
    };

    const sweep = (container: HTMLElement) => {
      const label = within(container).getByText(LONG_LABEL);
      const labelText = label.firstChild;
      const markerText = within(label).getByText("- Optional").firstChild;
      const lineHeight = Number.parseFloat(getComputedStyle(label).lineHeight);
      const question = LONG_LABEL.length - 1;
      const dash = markerText?.textContent?.indexOf("-") ?? -1;
      const optional = markerText?.textContent?.indexOf("Optional") ?? -1;
      const initialMaxWidth = container.style.maxWidth;
      const result = {
        wrapped: [] as number[],
        split: [] as number[],
        notOnLastLine: [] as number[],
        followsText: [] as number[],
        farFromText: [] as number[],
        tooCloseToText: [] as number[],
        movedWithoutText: [] as number[],
      };

      for (let width = 160; width <= 480; width += 4) {
        container.style.maxWidth = `${width}px`;
        const labelBox = label.getBoundingClientRect();
        const questionBox = charBox(labelText, question);
        const dashBox = charBox(markerText, dash);
        const optionalBox = charBox(markerText, optional);

        if (Math.abs(questionBox.top - dashBox.top) < lineHeight / 2) {
          result.followsText.push(width);
          if (dashBox.left - questionBox.right > 8) {
            result.farFromText.push(width);
          }
          if (dashBox.left - questionBox.right < 2) {
            result.tooCloseToText.push(width);
          }
        } else if (questionBox.top < dashBox.top) {
          result.movedWithoutText.push(width);
        }
        if (labelBox.height > lineHeight * 1.5) {
          result.wrapped.push(width);
          if (Math.abs(dashBox.top - optionalBox.top) > lineHeight / 2) {
            result.split.push(width);
          }
          if (Math.abs(optionalBox.bottom - labelBox.bottom) > lineHeight / 2) {
            result.notOnLastLine.push(width);
          }
        }
      }

      container.style.maxWidth = initialMaxWidth;
      return result;
    };

    for (const testId of ["long-form-label", "long-view-label"]) {
      const result = sweep(canvas.getByTestId(testId));

      await expect(result.wrapped.length).toBeGreaterThan(10);
      await expect(result.split).toEqual([]);
      await expect(result.notOnLastLine).toEqual([]);
      await expect(result.followsText.length).toBeGreaterThan(0);
      await expect(result.farFromText).toEqual([]);
      await expect(result.tooCloseToText).toEqual([]);
      await expect(result.movedWithoutText.length).toBeGreaterThan(0);
    }

    const phraseContainer = canvas.getByTestId("long-optional-phrase");
    const phraseLabel = within(phraseContainer).getByText("Address");
    const phraseText = within(phraseLabel).getByText(/^- not/).firstChild;
    const phraseLineHeight = Number.parseFloat(getComputedStyle(phraseLabel).lineHeight);
    const rightmost = Math.max(
      ...[...phraseLabel.querySelectorAll("*")].map(
        element => element.getBoundingClientRect().right,
      ),
    );

    await expect(rightmost).toBeLessThanOrEqual(phraseContainer.getBoundingClientRect().right + 1);
    await expect(Math.abs(charBox(phraseText, 0).top - charBox(phraseText, 2).top)).toBeLessThan(
      phraseLineHeight / 2,
    );
  },
};
