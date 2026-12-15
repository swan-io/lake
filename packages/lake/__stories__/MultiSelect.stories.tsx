import { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { expect, fireEvent, waitFor, within } from "storybook/test";
import { Except } from "type-fest";
import { LakeLabel } from "../src/components/LakeLabel";
import { MultiSelect, MultiSelectItem, MultiSelectProps } from "../src/components/MultiSelect";
import { ColorVariants, colors } from "../src/constants/design";
import { StoryBlock, StoryPart } from "./_StoriesComponents";

const styles = StyleSheet.create({
  select: {
    maxWidth: 400,
  },
  tallPage: {
    height: 2000,
  },
});

export default {
  title: "Forms/MultiSelect",
  component: MultiSelect,
} as Meta<typeof MultiSelect>;

const items: MultiSelectItem<string>[] = [
  { label: "Camille", value: "camille", group: "C" },
  { label: "Charlotte", value: "charlotte", group: "C" },
  { label: "Francis", value: "francis", group: "F" },
  { label: "Émilie", value: "emilie", group: "E" },
  { label: "François", value: "francois", group: "F" },
  { label: "Laura", value: "laura", group: "L" },
  { label: "Marie-Anne", value: "marie_anne", group: "M" },
  { label: "Natasha", value: "natasha", group: "N", disabled: true },
  { label: "Nicolas", value: "nicolas", group: "N" },
  { label: "Pierre", value: "pierre", group: "P" },
];

const EditableMultiSelect = ({
  initialValues = [],
  withLabel = true,
  updateDelay,
  ...props
}: Except<MultiSelectProps<string>, "onValueChange" | "items" | "values"> & {
  items?: MultiSelectItem<string>[];
  initialValues?: string[];
  withLabel?: boolean;
  updateDelay?: number;
}) => {
  const [values, setValues] = useState(initialValues);

  const render = (id?: string) => (
    <MultiSelect
      id={id}
      placeholder="Select people..."
      filterPlaceholder="Search..."
      emptyResultText="No result"
      values={values}
      items={items}
      onValueChange={
        updateDelay == null ? setValues : next => setTimeout(() => setValues(next), updateDelay)
      }
      style={withLabel ? undefined : styles.select}
      {...props}
    />
  );

  return withLabel ? <LakeLabel label="People" style={styles.select} render={render} /> : render();
};

export const Variations = () => {
  return (
    <StoryBlock title="MultiSelect variations">
      <StoryPart title="Default">
        <EditableMultiSelect />
      </StoryPart>

      <StoryPart title="Without a label">
        <EditableMultiSelect withLabel={false} />
      </StoryPart>

      <StoryPart title="Without groups">
        <EditableMultiSelect enableGroups={false} />
      </StoryPart>

      <StoryPart title="With checkboxes">
        <EditableMultiSelect
          enableGroups={false}
          enableFilter={false}
          showCheckboxes={true}
          items={items.slice(0, 3)}
          initialValues={["camille"]}
        />
      </StoryPart>

      <StoryPart title="Disabled">
        <EditableMultiSelect disabled={true} />
      </StoryPart>

      <StoryPart title="Disabled with a value">
        <EditableMultiSelect disabled={true} initialValues={["charlotte"]} />
      </StoryPart>

      <StoryPart title="Without any option">
        <EditableMultiSelect items={[]} />
      </StoryPart>
    </StoryBlock>
  );
};

export const Colors = () => {
  return (
    <StoryBlock title="MultiSelect colors">
      {Object.keys(colors).map(color => (
        <StoryPart key={color} title={color}>
          <EditableMultiSelect color={color as ColorVariants} />
        </StoryPart>
      ))}
    </StoryBlock>
  );
};

type Story = StoryObj<typeof MultiSelect>;
type Play = NonNullable<Story["play"]>;

const selection = ["camille", "laura"];

const fieldWithValues = () => <EditableMultiSelect initialValues={selection} />;

const fieldWithoutGroups = () => (
  <EditableMultiSelect initialValues={selection} enableGroups={false} />
);

const fieldWithCheckboxes = () => (
  <EditableMultiSelect
    enableGroups={false}
    enableFilter={false}
    showCheckboxes={true}
    items={items.slice(0, 3)}
    initialValues={["camille"]}
  />
);

const fieldWithoutFilter = () => (
  <EditableMultiSelect enableGroups={false} enableFilter={false} items={items.slice(0, 2)} />
);

const getFieldBox = (field: HTMLElement) => field.closest("[tabindex='-1']") as HTMLElement;

export const WithValues = () => (
  <StoryBlock title="MultiSelect with values">
    <StoryPart title="With a label">
      <EditableMultiSelect initialValues={selection} />
    </StoryPart>

    <StoryPart title="Without a label">
      <EditableMultiSelect initialValues={selection} withLabel={false} />
    </StoryPart>

    <StoryPart title="With an id and no label">
      <EditableMultiSelect initialValues={selection} withLabel={false} id="people" />
    </StoryPart>

    <StoryPart title="Without a label or a placeholder">
      <EditableMultiSelect initialValues={selection} withLabel={false} placeholder="" />
    </StoryPart>
  </StoryBlock>
);

const openList: Play = async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "People" }));

  const list = await within(document.body).findByRole("listbox", { name: "People" });

  await expect(list).toHaveAttribute("aria-multiselectable", "true");
};

const withoutEnhancedContrast = {
  a11y: { config: { rules: [{ id: "color-contrast-enhanced", enabled: false }] } },
};

export const OpenList: Story = {
  parameters: withoutEnhancedContrast,
  render: fieldWithValues,
  play: openList,
};

export const OpenListWithoutGroups: Story = {
  parameters: withoutEnhancedContrast,
  render: fieldWithoutGroups,
  play: openList,
};

export const OpenListWithoutResult: Story = {
  parameters: withoutEnhancedContrast,
  render: fieldWithValues,
  play: async context => {
    const page = within(document.body);

    await openList(context);
    await expect(page.getByRole("status")).toBeEmptyDOMElement();

    await context.userEvent.type(page.getByRole("searchbox"), "No one");

    await expect(page.getByRole("searchbox")).toHaveValue("No one");
    await waitFor(() => expect(page.getByRole("status")).toHaveTextContent("No result"));
    await expect(page.queryByRole("listbox")).toBeNull();
  },
};

export const OpenListWithoutResultText: Story = {
  parameters: withoutEnhancedContrast,
  render: () => <EditableMultiSelect initialValues={selection} emptyResultText={undefined} />,
  play: async context => {
    const page = within(document.body);

    await openList(context);
    await context.userEvent.type(page.getByRole("searchbox"), "Nobody");

    await within(page.getByRole("status")).findByRole("img", { name: "Empty result" });
  },
};

export const OpenListWithoutALabel: Story = {
  parameters: withoutEnhancedContrast,
  render: () => <EditableMultiSelect initialValues={selection} withLabel={false} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Select people..." }));

    await within(document.body).findByRole("listbox", { name: "Select people..." });
  },
};

export const OpenListWithoutALabelOrPlaceholder: Story = {
  parameters: withoutEnhancedContrast,
  render: () => <EditableMultiSelect initialValues={selection} withLabel={false} placeholder="" />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Open" }));

    await within(document.body).findByRole("listbox", { name: "Options" });
  },
};

export const OpenWithKeyboard: Story = {
  parameters: { a11y: { test: "off" } },
  render: fieldWithValues,
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByRole("button", { name: "People" });

    await userEvent.tab();
    await expect(field).toHaveFocus();
    await expect(field).toHaveAttribute("aria-haspopup", "listbox");
    await expect(field).toHaveAttribute("aria-expanded", "false");
    await waitFor(() => expect(getComputedStyle(getFieldBox(field)).boxShadow).not.toBe("none"));

    await userEvent.keyboard("{Enter}");

    await within(document.body).findByRole("searchbox");
    await expect(field).toHaveAttribute("aria-expanded", "true");
  },
};

export const ClickTheLabel: Story = {
  parameters: { a11y: { test: "off" } },
  render: fieldWithValues,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("People"));

    await expect(canvas.getByRole("button", { name: "People" })).toHaveFocus();
  },
};

export const DisabledFieldDoesNotOpen: Story = {
  parameters: { a11y: { test: "off" } },
  render: () => <EditableMultiSelect disabled={true} initialValues={selection} />,
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByRole("button", { name: "People" });

    await expect(field).toBeDisabled();
    await userEvent.click(canvas.getByText("Camille"));
    await expect(field).toHaveAttribute("aria-expanded", "false");
  },
};

export const HeldEnterDoesNotActivateTheField: Story = {
  parameters: { a11y: { test: "off" } },
  render: fieldWithValues,
  play: async ({ canvas }) => {
    const field = canvas.getByRole("button", { name: "People" });

    await expect(await fireEvent.keyDown(field, { key: "Enter", repeat: true })).toBe(false);
    await expect(await fireEvent.keyDown(field, { key: "Tab", repeat: true })).toBe(true);
  },
};

export const HoverTheFieldButton: Story = {
  parameters: { a11y: { test: "off" } },
  render: fieldWithValues,
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByRole("button", { name: "People" });
    const box = getFieldBox(field);

    await userEvent.hover(canvas.getByText("Camille"));
    await waitFor(() => expect(getComputedStyle(box).boxShadow).not.toBe("none"));

    await userEvent.hover(field);
    await new Promise(resolve => setTimeout(resolve, 300));
    await expect(getComputedStyle(box).boxShadow).not.toBe("none");
  },
};

export const TagTextIsNotSelectable: Story = {
  parameters: { a11y: { test: "off" } },
  render: fieldWithValues,
  play: async ({ canvas }) => {
    await expect(getComputedStyle(canvas.getByText("Camille")).userSelect).toBe("none");
  },
};

export const PressingATagKeepsTheFocusedBorder: Story = {
  parameters: { a11y: { test: "off" } },
  render: fieldWithValues,
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByRole("button", { name: "People" });
    const box = getFieldBox(field);
    const tag = canvas.getByText("Camille");

    field.focus();
    await waitFor(() => expect(getComputedStyle(box).borderColor).toBe("rgb(115, 114, 118)"));

    await userEvent.pointer({ keys: "[MouseLeft>]", target: tag });
    await new Promise(resolve => setTimeout(resolve, 300));
    await expect(getComputedStyle(box).borderColor).toBe("rgb(115, 114, 118)");

    await userEvent.pointer({ keys: "[/MouseLeft]", target: tag });
  },
};

export const TickAndUntickWithCheckboxes: Story = {
  parameters: { a11y: { test: "off" } },
  render: fieldWithCheckboxes,
  play: async ({ canvas, userEvent }) => {
    const page = within(document.body);

    await userEvent.click(canvas.getByRole("button", { name: "People" }));

    await expect(await page.findByRole("option", { name: "Camille" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await expect(
      getComputedStyle(page.getByRole("option", { name: "Camille" })).backgroundColor,
    ).not.toBe(getComputedStyle(page.getByRole("option", { name: "Charlotte" })).backgroundColor);

    await userEvent.click(page.getByRole("option", { name: "Charlotte" }));

    await expect(await canvas.findByRole("button", { name: "Remove Charlotte" })).toBeVisible();
    await expect(page.getByRole("option", { name: "Charlotte" })).toHaveAttribute(
      "aria-selected",
      "true",
    );

    await userEvent.click(page.getByRole("option", { name: "Camille" }));

    await waitFor(() =>
      expect(canvas.queryByRole("button", { name: "Remove Camille" })).toBeNull(),
    );
    await expect(page.getByRole("option", { name: "Camille" })).toHaveAttribute(
      "aria-selected",
      "false",
    );
    await expect(page.getByRole("option", { name: "Camille" })).toHaveFocus();
    await expect(
      getComputedStyle(
        within(page.getByRole("option", { name: "Charlotte" })).getByText("Charlotte"),
      ).color,
    ).not.toBe(
      getComputedStyle(within(page.getByRole("option", { name: "Camille" })).getByText("Camille"))
        .color,
    );
  },
};

export const ListWithoutFilter: Story = {
  parameters: { a11y: { test: "off" } },
  render: fieldWithCheckboxes,
  play: async ({ canvas, userEvent }) => {
    const page = within(document.body);

    await userEvent.click(canvas.getByRole("button", { name: "People" }));

    const list = await page.findByRole("listbox", { name: "People" });
    const options = page.getAllByRole("option");
    const optionsHeight = options.reduce(
      (height, option) => height + option.getBoundingClientRect().height,
      0,
    );

    await expect(page.queryByRole("searchbox")).toBeNull();
    await expect(options).toHaveLength(3);
    await waitFor(() => expect(options[0]).toHaveFocus());
    await expect(list.parentElement?.getBoundingClientRect().height).toBeLessThan(
      optionsHeight + 32,
    );

    await userEvent.keyboard("{ArrowDown}");
    await expect(options[1]).toHaveFocus();
  },
};

export const SelectAnOption: Story = {
  parameters: { a11y: { test: "off" } },
  render: fieldWithValues,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "People" }));
    await userEvent.click(await within(document.body).findByRole("option", { name: "Pierre" }));

    await expect(await canvas.findByRole("button", { name: "Remove Pierre" })).toBeVisible();
  },
};

export const RemoveATag: Story = {
  parameters: { a11y: { test: "off" } },
  render: fieldWithValues,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Remove Camille" }));

    await waitFor(() => expect(canvas.queryByText("Camille")).toBeNull());
    await expect(canvas.getByText("Laura")).toBeVisible();
    await expect(within(document.body).queryByRole("searchbox")).toBeNull();
    await expect(canvas.getByRole("button", { name: "People" })).toHaveFocus();
  },
};

export const RemoveATagWithKeyboard: Story = {
  parameters: { a11y: { test: "off" } },
  render: fieldWithValues,
  play: async ({ canvas, userEvent }) => {
    canvas.getByRole("button", { name: "Remove Camille" }).focus();
    await userEvent.keyboard("{Enter}");

    await waitFor(() => expect(canvas.queryByText("Camille")).toBeNull());
    await expect(within(document.body).queryByRole("searchbox")).toBeNull();
    await expect(canvas.getByRole("button", { name: "People" })).toHaveFocus();
  },
};

export const ClearTheSelection: Story = {
  parameters: { a11y: { test: "off" } },
  render: fieldWithValues,
  play: async ({ canvas, userEvent }) => {
    const clear = canvas.getByRole("button", { name: "Clear the selection" });
    const { left, top, width, height } = clear.getBoundingClientRect();

    await expect(
      clear.contains(document.elementFromPoint(left + width / 2, top + height / 2)),
    ).toBe(true);
    await userEvent.click(clear);

    await waitFor(() => expect(canvas.queryByText("Camille")).toBeNull());
    await expect(canvas.queryByText("Laura")).toBeNull();
    await expect(within(document.body).queryByRole("searchbox")).toBeNull();
    await expect(canvas.getByRole("button", { name: "People" })).toHaveFocus();
  },
};

const openFromATag = async ({ canvas, userEvent }: Parameters<Play>[0]) => {
  await userEvent.click(canvas.getByText("Camille"));

  const search = await within(document.body).findByRole("searchbox");

  await waitFor(() => expect(search).toHaveFocus());

  return search;
};

const getOverlay = () =>
  document.querySelector("[aria-hidden='true'][tabindex='-1']") as HTMLElement;

const clickOutside: Play = ({ userEvent }) => userEvent.click(getOverlay());

const expectClosedWithFocusOnTheField: Play = async ({ canvas }) => {
  const field = canvas.getByRole("button", { name: "People" });

  await waitFor(() => expect(field).toHaveAttribute("aria-expanded", "false"));
  await expect(field).toHaveFocus();
};

export const ClickOutsideReturnsFocusToTheField: Story = {
  parameters: { a11y: { test: "off" } },
  render: fieldWithValues,
  play: async context => {
    await openFromATag(context);
    await clickOutside(context);

    await expectClosedWithFocusOnTheField(context);
  },
};

export const ClosingTheBottomPanelReturnsFocusToTheField: Story = {
  parameters: { a11y: { test: "off" } },
  globals: { viewport: { value: "mobile1", isRotated: false } },
  render: fieldWithValues,
  play: async context => {
    await openFromATag(context);
    await clickOutside(context);

    await expectClosedWithFocusOnTheField(context);
  },
};

const closeBeforeTheListTakesFocus: Play = async context => {
  await fireEvent.click(context.canvas.getByText("Camille"));
  const search = await within(document.body).findByRole("searchbox");
  await expect(search).not.toHaveFocus();

  await fireEvent.click(getOverlay());
  await new Promise(resolve => setTimeout(resolve, 100));

  await expectClosedWithFocusOnTheField(context);
};

export const ClosingBeforeTheListTakesFocus: Story = {
  parameters: { a11y: { test: "off" } },
  render: fieldWithValues,
  play: closeBeforeTheListTakesFocus,
};

export const ClosingTheBottomPanelBeforeItTakesFocus: Story = {
  parameters: { a11y: { test: "off" } },
  globals: { viewport: { value: "mobile1", isRotated: false } },
  render: fieldWithValues,
  play: closeBeforeTheListTakesFocus,
};

export const ClosingAListWithoutSearchBeforeItTakesFocus: Story = {
  parameters: { a11y: { test: "off" } },
  render: fieldWithCheckboxes,
  play: async context => {
    await fireEvent.click(context.canvas.getByRole("button", { name: "People" }));
    const [option] = await within(document.body).findAllByRole("option");
    await expect(option).not.toHaveFocus();

    await fireEvent.click(getOverlay());
    await new Promise(resolve => setTimeout(resolve, 100));

    await expectClosedWithFocusOnTheField(context);
  },
};

export const PickingTheLastOptionWithoutSearchClosesTheList: Story = {
  parameters: { a11y: { test: "off" } },
  render: fieldWithoutFilter,
  play: async context => {
    const page = within(document.body);
    const field = context.canvas.getByRole("button", { name: "People" });

    await context.userEvent.click(field);
    await waitFor(() => expect(page.getByRole("option", { name: "Camille" })).toHaveFocus());
    await context.userEvent.keyboard("{Enter}");
    await waitFor(() => expect(page.getByRole("option", { name: "Charlotte" })).toHaveFocus());
    await context.userEvent.keyboard("{Enter}");

    await expectClosedWithFocusOnTheField(context);

    await context.userEvent.keyboard("{Enter}");
    await expect(field).toHaveAttribute("aria-expanded", "false");
  },
};

export const LongOptionsWrapWithCheckboxes: Story = {
  parameters: { a11y: { test: "off" } },
  render: () => (
    <View style={{ maxWidth: 240 }}>
      <EditableMultiSelect
        enableGroups={false}
        enableFilter={false}
        showCheckboxes={true}
        items={[{ label: "Police — I have reported the fraud", value: "police", group: "" }]}
      />
    </View>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "People" }));
    const option = await within(document.body).findByRole("option", { name: /Police/ });
    const text = within(option).getByText(/Police/);
    const lineHeight = Number.parseFloat(getComputedStyle(text).lineHeight);

    await expect(text.getBoundingClientRect().height).toBeGreaterThan(lineHeight * 1.5);
  },
};

export const ReopenRightAfterClosing: Story = {
  parameters: { a11y: { test: "off" } },
  render: fieldWithValues,
  play: async context => {
    const search = await openFromATag(context);

    await context.userEvent.keyboard("{Escape}{Enter}");
    await waitFor(() => expect(search).toHaveFocus());

    await context.userEvent.keyboard("{Escape}");
    await expectClosedWithFocusOnTheField(context);
  },
};

export const MoveThroughTheOptionsWithArrowKeys: Story = {
  parameters: { a11y: { test: "off" } },
  render: fieldWithoutGroups,
  play: async context => {
    const page = within(document.body);

    const search = await openFromATag(context);
    await context.userEvent.keyboard("{Shift>}{ArrowDown}{/Shift}");
    await expect(search).toHaveFocus();

    await context.userEvent.keyboard("{ArrowDown}");
    await expect(page.getByRole("option", { name: "Charlotte" })).toHaveFocus();

    await context.userEvent.keyboard("{ArrowDown}");
    await expect(page.getByRole("option", { name: "Francis" })).toHaveFocus();

    await context.userEvent.keyboard("{ArrowUp}{ArrowUp}");
    await expect(search).toHaveFocus();
  },
};

export const SelectOptionsWithTheKeyboard: Story = {
  parameters: { a11y: { test: "off" } },
  render: fieldWithoutGroups,
  play: async context => {
    const page = within(document.body);

    await openFromATag(context);
    await context.userEvent.keyboard("{ArrowDown} ");
    await context.canvas.findByRole("button", { name: "Remove Charlotte" });
    await waitFor(() => expect(page.getByRole("option", { name: "Francis" })).toHaveFocus());

    await expect(
      await fireEvent.keyDown(page.getByRole("option", { name: "Francis" }), {
        key: " ",
        repeat: true,
      }),
    ).toBe(false);
    await expect(context.canvas.queryByRole("button", { name: "Remove Francis" })).toBeNull();

    await context.userEvent.keyboard("{Enter}");
    await context.canvas.findByRole("button", { name: "Remove Francis" });
    await waitFor(() => expect(page.getByRole("option", { name: "Émilie" })).toHaveFocus());
  },
};

export const SelectingTheLastOptionsKeepsFocusInTheList: Story = {
  parameters: { a11y: { test: "off" } },
  render: fieldWithoutGroups,
  play: async context => {
    const search = await openFromATag(context);

    await context.userEvent.type(search, "Fran");
    await context.userEvent.keyboard("{ArrowDown}{ArrowDown}{Enter}");
    await context.canvas.findByRole("button", { name: "Remove François" });
    await waitFor(() =>
      expect(within(document.body).getByRole("option", { name: "Francis" })).toHaveFocus(),
    );

    await context.userEvent.keyboard("{Enter}");
    await context.canvas.findByRole("button", { name: "Remove Francis" });
    await waitFor(() => expect(search).toHaveFocus());
  },
};

export const SelectTheLastItemOfAGroupWithTheKeyboard: Story = {
  parameters: { a11y: { test: "off" } },
  render: fieldWithValues,
  play: async context => {
    await openFromATag(context);
    await context.userEvent.keyboard("{ArrowDown>5/}{Enter}");

    await context.canvas.findByRole("button", { name: "Remove François" });
    await waitFor(() =>
      expect(within(document.body).getByRole("option", { name: "Émilie" })).toHaveFocus(),
    );
  },
};

export const SelectAGroupWithTheKeyboard: Story = {
  parameters: { a11y: { test: "off" } },
  render: fieldWithValues,
  play: async context => {
    await openFromATag(context);
    await context.userEvent.keyboard("{ArrowDown} ");

    await context.canvas.findByRole("button", { name: "Remove Charlotte" });
    await waitFor(() =>
      expect(within(document.body).getByRole("option", { name: "F" })).toHaveFocus(),
    );
  },
};

export const SelectingWithALateParentDoesNotMoveFocusAfterClosing: Story = {
  parameters: { a11y: { test: "off" } },
  render: () => (
    <EditableMultiSelect initialValues={selection} enableGroups={false} updateDelay={50} />
  ),
  play: async context => {
    await openFromATag(context);
    await context.userEvent.keyboard("{ArrowDown}{Enter}{Escape}");

    await context.canvas.findByRole("button", { name: "Remove Charlotte" });
    await new Promise(resolve => setTimeout(resolve, 200));
    await expectClosedWithFocusOnTheField(context);
  },
};

export const EnterInTheSearchFieldKeepsFocusInTheList: Story = {
  parameters: { a11y: { test: "off" } },
  render: fieldWithValues,
  play: async context => {
    await openFromATag(context);
    await context.userEvent.keyboard("{Enter}{Escape}");

    await expectClosedWithFocusOnTheField(context);
  },
};

export const OpeningAndClosingTheListDoesNotScrollThePage: Story = {
  parameters: { a11y: { test: "off" } },
  render: () => (
    <View style={styles.tallPage}>
      <EditableMultiSelect initialValues={items.map(({ value }) => value)} />
    </View>
  ),
  play: async context => {
    const field = context.canvas.getByRole("button", { name: "People" });

    window.scrollTo(0, window.scrollY + getFieldBox(field).getBoundingClientRect().bottom - 20);
    const scrollY = window.scrollY;
    await expect(field.getBoundingClientRect().bottom).toBeLessThan(0);

    await fireEvent.click(context.canvas.getByText("Pierre"));
    const search = await within(document.body).findByRole("searchbox");
    await waitFor(() => expect(search).toHaveFocus());
    await expect(window.scrollY).toBe(scrollY);

    await context.userEvent.keyboard("{Escape}");

    await expectClosedWithFocusOnTheField(context);
    await expect(window.scrollY).toBe(scrollY);
  },
};

export const SearchWithoutPlaceholder: Story = {
  parameters: { a11y: { test: "off" } },
  render: () => <EditableMultiSelect filterPlaceholder={undefined} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "People" }));

    await within(document.body).findByRole("searchbox", { name: "Search" });
  },
};
