import { Meta, StoryFn, StoryObj } from "@storybook/react";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { expect, waitFor, within } from "storybook/test";
import { Except } from "type-fest";
import { Box } from "../src/components/Box";
import { LakeLabel } from "../src/components/LakeLabel";
import { Item, LakeSelect, SelectProps } from "../src/components/LakeSelect";
import { LakeText } from "../src/components/LakeText";
import { ColorVariants, colors } from "../src/constants/design";
import { StoryBlock, StoryPart } from "./_StoriesComponents";

const styles = StyleSheet.create({
  select: {
    maxWidth: 250,
  },
  footer: {
    paddingHorizontal: 24,
    paddingVertical: 8,
    backgroundColor: colors.gray[0],
  },
  separator: {
    height: 1,
    width: "100%",
    flexShrink: 1,
    backgroundColor: colors.gray[100],
  },
  separatorContainer: {
    gap: 24,
    paddingHorizontal: 24,
  },
});

export default {
  title: "Forms/Select",
  component: LakeSelect,
} as Meta<typeof LakeSelect>;

const data = [
  { name: "Camille", value: 1, searchTerms: ["Coco"] },
  { name: "Charlotte", value: 2 },
  { name: "Francis", value: 3 },
  { name: "Émilie", value: 4 },
  { name: "Marie-Laure-Natasha-Valérie-Émilie", value: 17 },
  { name: "François", value: 5 },
  { name: "Laura", value: 6 },
  { name: "Marie-Anne", value: 7 },
  { name: "Natasha", value: 8 },
  { name: "Nicolas", value: 9, searchTerms: ["NW65UA", "Coco"] },
  { name: "Pierre", value: 10 },
  { name: "Thomas", value: 11 },
  { name: "Valérie", value: 12 },
  { name: "Yann", value: 13 },
  { name: "Zoé", value: 14 },
  { name: "Jérôme", value: 15 },
  { name: "Thomas", value: 16 },
];

const EditableSelect = ({
  initialValue,
  items = data,
  ...props
}: Except<SelectProps<number>, "value" | "onValueChange" | "items"> & {
  initialValue?: number;
  items?: SelectProps<number>["items"];
}) => {
  const [value, setValue] = useState(initialValue);

  return (
    <LakeSelect
      placeholder="Select someone..."
      value={value}
      onValueChange={setValue}
      items={items}
      style={styles.select}
      {...props}
    />
  );
};

export const Variations: StoryFn<typeof LakeSelect> = () => {
  return (
    <StoryBlock title="Select variations">
      <StoryPart title="Default">
        <EditableSelect />
      </StoryPart>

      <StoryPart title="With disabled items">
        <EditableSelect
          disabledItems={[
            { value: 4 },
            { value: 5 },
            { value: 7 },
            { value: 12 },
            { value: 15 },
            { value: 16 },
            { value: 999 },
          ]}
        />
      </StoryPart>

      <StoryPart title="With disabled items tooltips">
        <EditableSelect
          disabledItems={[
            { message: "Item Émilie is disabled", value: 4 },
            { message: "Item François is disabled", value: 5 },
            { message: "Item Marie-Anne is disabled", value: 7 },
            { message: "Item Valérie is disabled", value: 12 },
            { message: "Item Jérôme is disabled", value: 15 },
            { message: "Item Thomas is disabled", value: 16 },
          ]}
        />
      </StoryPart>

      <StoryPart title="With search">
        <EditableSelect hasSearch={true} />
      </StoryPart>

      <StoryPart title="Small">
        <EditableSelect size="small" />
      </StoryPart>

      <StoryPart title="Borderless">
        <EditableSelect mode="borderless" initialValue={1} />
      </StoryPart>

      <StoryPart title="With icon">
        <EditableSelect icon="building-bank-regular" />
      </StoryPart>

      <StoryPart title="With footer">
        <EditableSelect
          PopoverFooter={() => <LakeText style={styles.footer}>List of random people</LakeText>}
        />
      </StoryPart>

      <StoryPart title="With error">
        <EditableSelect error="Required field" />
      </StoryPart>

      <StoryPart title="With help">
        <EditableSelect help="Additional information" />
      </StoryPart>

      <StoryPart title="Disabled">
        <EditableSelect disabled={true} />
      </StoryPart>

      <StoryPart title="Disabled with value">
        <EditableSelect disabled={true} initialValue={2} />
      </StoryPart>
    </StoryBlock>
  );
};

type CountryItem = Item<string> & {
  isoCode: string;
  region: "EU" | "NA";
};

const countryItems: CountryItem[] = [
  { name: "France", value: "fr", isoCode: "FR", region: "EU" },
  { name: "Germany", value: "de", isoCode: "DE", region: "EU" },
  { name: "Canada", value: "ca", isoCode: "CA", region: "NA" },
];

export const CustomItems = () => {
  const [value, setValue] = useState<string | undefined>(undefined);
  const selectedItem = countryItems.find(item => item.value === value);

  return (
    <StoryBlock title="Select with custom item data">
      <StoryPart title="Country items">
        <LakeSelect
          placeholder="Select a country..."
          value={value}
          onValueChange={setValue}
          items={countryItems}
          renderItem={item => (
            <Box direction="column">
              <LakeText color={colors.gray[900]}>{item.name}</LakeText>
              <LakeText variant="smallRegular" color={colors.gray[600]}>
                {item.region}
              </LakeText>
            </Box>
          )}
          style={styles.select}
          PopoverFooter={({ close }) => (
            <View>
              <Box
                direction="row"
                alignItems="center"
                justifyContent="center"
                style={styles.separatorContainer}
              >
                <View style={styles.separator} />
                <LakeText variant="smallRegular">Or</LakeText>
                <View style={styles.separator} />
              </Box>
              <LakeText
                style={styles.footer}
                onPress={() => {
                  setValue(undefined);
                  close();
                }}
              >
                I don't see my country
              </LakeText>
            </View>
          )}
        />
        <LakeText>
          {selectedItem != null
            ? `Selected: ${selectedItem.name} (${selectedItem.isoCode})`
            : "No country selected"}
        </LakeText>
      </StoryPart>
    </StoryBlock>
  );
};

export const Colors = () => {
  return (
    <StoryBlock title="Select colors" description="Color prop change only icon color">
      {Object.keys(colors).map(color => (
        <StoryPart key={color} title={color}>
          <EditableSelect icon="building-bank-filled" color={color as ColorVariants} />
        </StoryPart>
      ))}
    </StoryBlock>
  );
};

export const VariableWidth = () => {
  const items = [
    { name: "1", value: 1 },
    { name: "2", value: 2 },
    { name: "3", value: 3 },
  ];

  const itemsVeryLong = [
    { name: "Camille", value: 1 },
    { name: "Charlotte", value: 2 },
    { name: "Francis", value: 3 },
    {
      name: "Société de Participations Financières de Profession Libérale Société à responsabilité limitée (SPFPL SARL) - SPFPL SARL",
      value: 17,
    },
  ];

  return (
    <StoryBlock title="short width" description="">
      <StoryPart title="Default">
        <EditableSelect items={items} />
      </StoryPart>
      <StoryPart title="With matchReferenceMinWidth false">
        <EditableSelect items={items} matchReferenceMinWidth={false} />
      </StoryPart>
      <StoryPart title="Default With very long items">
        <EditableSelect items={itemsVeryLong} />
      </StoryPart>
      <StoryPart title="With very long items and matchReferenceWidth true">
        <EditableSelect items={itemsVeryLong} matchReferenceWidth={true} />
      </StoryPart>
    </StoryBlock>
  );
};

type Story = StoryObj<typeof LakeSelect>;

const withoutEnhancedContrast = {
  a11y: { config: { rules: [{ id: "color-contrast-enhanced", enabled: false }] } },
};

export const OpenList: Story = {
  render: () => (
    <LakeLabel label="Person" render={id => <EditableSelect id={id} initialValue={3} />} />
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /Person/ }));

    const list = await within(document.body).findByRole("listbox", { name: "Person" });
    const selected = within(list).getAllByRole("option", { selected: true });

    await expect(within(list).getAllByRole("option")).toHaveLength(data.length);
    await expect(selected).toHaveLength(1);
    await expect(selected[0]).toHaveTextContent("Francis");
  },
};

export const OpenListWithoutALabel: Story = {
  render: () => <EditableSelect initialValue={3} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Francis" }));

    await within(document.body).findByRole("listbox", { name: "Select someone..." });
  },
};

export const OpenListWithoutALabelOrPlaceholder: Story = {
  render: () => <EditableSelect initialValue={3} placeholder="" />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Francis" }));

    await within(document.body).findByRole("listbox", { name: "Options" });
  },
};

export const SearchTheList: Story = {
  parameters: withoutEnhancedContrast,
  render: () => <EditableSelect initialValue={3} hasSearch={true} />,
  play: async ({ canvas, userEvent }) => {
    const page = within(document.body);

    await userEvent.click(canvas.getByRole("button", { name: "Francis" }));
    await expect(await page.findByRole("status")).toBeEmptyDOMElement();
    await userEvent.type(page.getByRole("searchbox", { name: "Search" }), "Fran");

    await waitFor(() =>
      expect(
        within(page.getByRole("listbox", { name: "Select someone..." }))
          .getAllByRole("option")
          .map(option => option.textContent),
      ).toEqual(["Francis", "François"]),
    );

    await userEvent.type(page.getByRole("searchbox"), "kenstein");
    await expect(page.getByRole("searchbox")).toHaveFocus();

    await waitFor(() => expect(page.getByRole("status")).toHaveTextContent("Empty result"));
    await expect(page.queryByRole("listbox")).toBeNull();
  },
};

export const TypeToFocusAnOption: Story = {
  parameters: withoutEnhancedContrast,
  render: () => <EditableSelect initialValue={3} hasSearch={true} />,
  play: async ({ canvas, userEvent }) => {
    const page = within(document.body);

    await userEvent.click(canvas.getByRole("button", { name: "Francis" }));
    await userEvent.type(await page.findByRole("searchbox"), "o");
    await waitFor(() => expect(page.getAllByRole("option")).toHaveLength(6));

    await userEvent.tab();
    await userEvent.keyboard("f");

    await expect(page.getByRole("option", { name: "François" })).toHaveFocus();
  },
};

export const KeyboardNavigation: Story = {
  render: () => <EditableSelect />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Select someone..." }));

    const options = within(await within(document.body).findByRole("listbox")).getAllByRole(
      "option",
    );

    await waitFor(() => expect(options[0]).toHaveFocus());

    await userEvent.keyboard("{ArrowDown}");
    await expect(options[1]).toHaveFocus();

    await userEvent.keyboard("{ArrowUp}");
    await expect(options[0]).toHaveFocus();

    await userEvent.keyboard("{ArrowDown}{Enter}");

    await waitFor(() =>
      expect(canvas.getByRole("button", { name: "Charlotte" })).toHaveAttribute(
        "aria-expanded",
        "false",
      ),
    );
  },
};

const CountrySelect = ({ id }: { id: string }) => {
  const [value, setValue] = useState<string | undefined>("fr");

  return (
    <LakeSelect
      id={id}
      value={value}
      onValueChange={setValue}
      items={countryItems}
      renderValue={item => (
        <LakeText color={colors.gray[900]} numberOfLines={1}>
          {`${item.name} (${item.isoCode})`}
        </LakeText>
      )}
      style={styles.select}
    />
  );
};

export const CustomValue: Story = {
  render: () => <LakeLabel label="Country" render={id => <CountrySelect id={id} />} />,
  play: async ({ canvas, userEvent }) => {
    const select = canvas.getByRole("button", { name: /Country/ });
    await expect(select).toHaveTextContent("France (FR)");

    await userEvent.click(select);
    await userEvent.click(await within(document.body).findByRole("option", { name: "Germany" }));

    await waitFor(() => expect(select).toHaveTextContent("Germany (DE)"));
  },
};
