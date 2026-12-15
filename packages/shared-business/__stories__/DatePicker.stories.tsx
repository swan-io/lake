import { Meta, StoryObj } from "@storybook/react";
import { LakeButton } from "@swan-io/lake/src/components/LakeButton";
import { LakeText } from "@swan-io/lake/src/components/LakeText";
import { Space } from "@swan-io/lake/src/components/Space";
import { WithPartnerAccentColor } from "@swan-io/lake/src/components/WithPartnerAccentColor";
import { isNotNullish, isNotNullishOrEmpty } from "@swan-io/lake/src/utils/nullish";
import { useRef, useState } from "react";
import { StyleSheet, View } from "react-native";
import { expect, fn, within } from "storybook/test";
import { Except } from "type-fest";
import { BirthdatePicker } from "../src/components/BirthdatePicker";
import {
  DatePicker,
  DatePickerModal,
  DatePickerProps,
  isDateInRange,
} from "../src/components/DatePicker";
import { validateAdultBirthdate } from "../src/utils/validation";
import { StoryBlock, StoryPart } from "./_StoriesComponents";

const styles = StyleSheet.create({
  container: {
    maxWidth: 430,
  },
  narrow: {
    maxWidth: 360,
  },
  button: {
    alignSelf: "flex-start",
  },
});

const FIFTEEN_DAYS_AGO = new Date();
FIFTEEN_DAYS_AGO.setDate(FIFTEEN_DAYS_AGO.getDate() - 15);

const FIFTEEN_DAYS_LATER = new Date();
FIFTEEN_DAYS_LATER.setDate(FIFTEEN_DAYS_LATER.getDate() + 15);

export default {
  title: "Forms/DatePicker",
  component: DatePicker,
} as Meta<typeof DatePicker>;

const InteractiveDatePicker = ({ ...props }: Except<DatePickerProps, "value" | "onChange">) => {
  const [value, setValue] = useState<string>();

  return <DatePicker {...props} value={value} onChange={setValue} />;
};

export const Default = () => {
  return (
    <WithPartnerAccentColor color="#0F6FDE">
      <StoryBlock title="DatePicker">
        <StoryPart title="Default">
          <View style={styles.container}>
            <InteractiveDatePicker
              label="Select a date"
              firstWeekDay="monday"
              format="DD/MM/YYYY"
            />
          </View>
        </StoryPart>

        <StoryPart title="Week starting sunday">
          <View style={styles.container}>
            <InteractiveDatePicker
              label="Select a date"
              firstWeekDay="sunday"
              format="DD/MM/YYYY"
            />
          </View>
        </StoryPart>

        <StoryPart title="Selectable only in a range (15 days before or after today)">
          <View style={styles.container}>
            <InteractiveDatePicker
              label="Select a date"
              firstWeekDay="sunday"
              format="DD/MM/YYYY"
              isSelectable={isDateInRange(FIFTEEN_DAYS_AGO, FIFTEEN_DAYS_LATER)}
            />
          </View>
        </StoryPart>
      </StoryBlock>
    </WithPartnerAccentColor>
  );
};

export const ButtonAlignedWithInput: StoryObj<typeof DatePicker> = {
  parameters: { a11y: { test: "off" } },
  render: () => (
    <View style={styles.narrow}>
      <InteractiveDatePicker label="Select a date" firstWeekDay="monday" format="DD/MM/YYYY" />
      <Space height={24} />

      <InteractiveDatePicker
        label="When did you first notice a card was missing?"
        optionalLabel="Optional"
        firstWeekDay="monday"
        format="DD/MM/YYYY"
      />
    </View>
  ),
  play: async ({ canvas }) => {
    const center = (element: Element) => {
      const { top, height } = element.getBoundingClientRect();
      return top + height / 2;
    };

    const inputs = canvas.getAllByPlaceholderText("DD/MM/YYYY");
    const buttons = canvas.getAllByRole("button", { name: "Open" });

    await expect(inputs).toHaveLength(2);
    await expect(buttons).toHaveLength(2);
    await expect(
      canvas.getByText("When did you first notice a card was missing?").getBoundingClientRect()
        .height,
    ).toBeGreaterThan(30);

    for (const [index, input] of inputs.entries()) {
      const button = buttons[index];
      if (button != null) {
        await expect(Math.abs(center(button) - center(input))).toBeLessThan(1);
      }
    }
  },
};

export const ButtonWithModal = () => {
  const buttonRef = useRef<View>(null);
  const [value, setValue] = useState("");
  const [isOpened, setIsOpened] = useState(false);

  return (
    <WithPartnerAccentColor color="#0F6FDE">
      <StoryBlock title="DatePicker Modal">
        <StoryPart title="Default">
          <LakeText>Selected date: {value}</LakeText>
          <Space height={20} />

          <LakeButton ref={buttonRef} style={styles.button} onPress={() => setIsOpened(true)}>
            Open date picker
          </LakeButton>

          <DatePickerModal
            visible={isOpened}
            value={value}
            firstWeekDay="monday"
            format="DD/MM/YYYY"
            label="Select a date"
            confirmLabel="Select"
            cancelLabel="Cancel"
            onChange={setValue}
            onDismiss={() => setIsOpened(false)}
          />
        </StoryPart>
      </StoryBlock>
    </WithPartnerAccentColor>
  );
};

export const Inline = () => {
  const initialValue = "";

  const [birthdate, setBirthdate] = useState<string | undefined>(initialValue);
  const [adultBirthdate, setAdultBirthdate] = useState<string | undefined>(initialValue);

  return (
    <WithPartnerAccentColor color="#0F6FDE">
      <StoryBlock title="Inline picker">
        <StoryPart title="Default">
          <View style={styles.container}>
            {isNotNullishOrEmpty(birthdate) && <LakeText>Selected date: {birthdate}</LakeText>}

            <BirthdatePicker
              label={"Birthdate"}
              value={initialValue}
              onValueChange={setBirthdate}
            />
          </View>
        </StoryPart>

        <StoryPart title="Readonly">
          <View style={styles.container}>
            {isNotNullish(birthdate) && <LakeText>Selected date: {birthdate}</LakeText>}

            <BirthdatePicker
              label={"Birthdate"}
              value={initialValue}
              readOnly={true}
              onValueChange={setBirthdate}
            />
          </View>
        </StoryPart>

        <StoryPart title="Without responsive">
          <View style={styles.container}>
            {isNotNullish(birthdate) && <LakeText>Selected date: {birthdate}</LakeText>}

            <BirthdatePicker
              label={"Birthdate"}
              value={initialValue}
              onValueChange={setBirthdate}
              responsive={false}
            />
          </View>
        </StoryPart>

        <StoryPart title="Adults only">
          <View style={styles.container}>
            {isNotNullishOrEmpty(adultBirthdate) && (
              <LakeText>Selected date: {adultBirthdate}</LakeText>
            )}

            <BirthdatePicker
              label={"Birthdate"}
              value={initialValue}
              onValueChange={setAdultBirthdate}
              validate={validateAdultBirthdate}
            />
          </View>
        </StoryPart>
      </StoryBlock>
    </WithPartnerAccentColor>
  );
};

export const InlineEmptied: StoryObj<typeof BirthdatePicker> = {
  args: { label: "Birthdate", value: undefined, onValueChange: fn() },
  parameters: { a11y: { test: "off" } },
  render: args => (
    <WithPartnerAccentColor color="#0F6FDE">
      <BirthdatePicker {...args} />
    </WithPartnerAccentColor>
  ),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(canvas.getByPlaceholderText("Day"), "21");
    await userEvent.click(canvas.getByRole("button", { name: "Month" }));
    await userEvent.click(within(document.body).getByRole("option", { name: "October" }));
    await userEvent.type(canvas.getByPlaceholderText("Year"), "1990");
    await userEvent.clear(canvas.getByPlaceholderText("Day"));
    await userEvent.clear(canvas.getByPlaceholderText("Year"));
    await userEvent.tab();

    await expect(await canvas.findByText("Please enter a valid birth date.")).toBeVisible();
    await expect(args.onValueChange).toHaveBeenLastCalledWith(undefined);
  },
};
