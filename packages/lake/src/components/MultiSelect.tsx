import { Array, Dict, Option } from "@bloodyowl/boxed";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { StyleProp, StyleSheet, Text, TextInput, TextStyle, View, ViewStyle } from "react-native";
import { t } from "../../../shared-business/src/utils/i18n";
import { backgroundColor, ColorVariants, colors, radii, shadows, texts } from "../constants/design";
import { useBoolean } from "../hooks/useBoolean";
import { getFocusableElements, getLabelId } from "../utils/a11y";
import { first, groupBy, last } from "../utils/array";
import { isNotNullish, isNotNullishOrEmpty } from "../utils/nullish";
import { safeSplitAround } from "../utils/string";
import { Box } from "./Box";
import { FlatList } from "./FlatList";
import { Icon } from "./Icon";
import { InputError } from "./InputError";
import { LakeCheckbox } from "./LakeCheckbox";
import { Popover } from "./Popover";
import { Pressable, PressableText } from "./Pressable";
import { SectionList } from "./SectionList";
import { Space } from "./Space";
import { Tag } from "./Tag";

const MAX_INPUT_HEIGHT = 120;
const ITEM_ELEMENT_HEIGHT = 32;
const NB_SUGGESTION_DISPLAYED = 10.5;

const styles = StyleSheet.create({
  base: {
    ...texts.regular,
    backgroundColor: backgroundColor.accented,
    borderColor: colors.gray[100],
    borderRadius: radii[6],
    borderWidth: 1,
    cursor: "default",
    overflow: "hidden",
    transitionDuration: "150ms",
    transitionProperty: "border-color, box-shadow",
    userSelect: "none",
  },
  errored: {
    borderColor: colors.negative[500],
  },
  tag: {
    marginRight: 4,
    marginVertical: 2,
  },
  hovered: {
    boxShadow: shadows.tile,
  },
  focused: {
    borderColor: colors.gray[500],
    boxShadow: shadows.tile,
    outlineStyle: "none",
  },
  disabled: {
    backgroundColor: colors.gray[50],
    borderColor: colors.gray[100],
    cursor: "not-allowed",
  },
  actions: {
    marginVertical: "auto",
    position: "absolute",
    bottom: 0,
    top: 0,
    right: 20,
    zIndex: 1,
  },
  trigger: {
    cursor: "inherit",
    outlineStyle: "none",
  },
  placeholder: {
    ...texts.regular,
    color: colors.gray[300],
    userSelect: "none",
  },
  list: {
    marginVertical: 4,
    maxHeight: ITEM_ELEMENT_HEIGHT * NB_SUGGESTION_DISPLAYED,
    minHeight: 224,
  },
  listWithoutFilter: {
    minHeight: 0,
    paddingTop: 8,
  },
  options: {
    flexGrow: 1,
    flexShrink: 1,
  },
  filterContainer: {
    margin: 16,
  },
  filterInput: {
    ...texts.regular,
    backgroundColor: backgroundColor.accented,
    borderColor: colors.gray[100],
    borderRadius: 4,
    borderWidth: 1,
    flexGrow: 1,
    flexShrink: 1,
    height: 40,
    outlineStyle: "none",
    paddingHorizontal: 12,
    paddingLeft: 40,
    placeholderTextColor: colors.gray[300],
  },
  filterFocused: {
    borderColor: colors.gray[200],
  },
  searchIcon: {
    position: "absolute",
    left: 14,
  },
  tagsList: {
    flexWrap: "wrap",
    maxHeight: MAX_INPUT_HEIGHT,
    minHeight: 40,
    overflowY: "auto",
    paddingHorizontal: 16,
    paddingRight: 60,
    paddingVertical: 8,
  },
  groupTitleBase: {
    alignItems: "center",
    flexDirection: "row",
    flexGrow: 1,
    flexShrink: 1,
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    transitionDuration: "200ms",
    transitionProperty: "background-color",
  },
  groupTitle: {
    ...texts.semibold,
    userSelect: "none",
  },
  line: {
    ...texts.regular,
    paddingHorizontal: 16,
    paddingVertical: 8,
    transitionDuration: "200ms",
    transitionProperty: "background-color",
    userSelect: "none",
  },
  lineInGroup: {
    paddingLeft: 24,
  },
  checkboxLine: {
    alignItems: "center",
    flexDirection: "row",
  },
  checkboxLabel: {
    ...texts.regular,
    flexShrink: 1,
    marginLeft: 12,
  },
  emptyList: {
    height: 136,
  },
  emptyListText: {
    color: colors.gray.primary,
  },
});

export type MultiSelectItem<Value> = {
  disabled?: boolean;
  group: string;
  label: string;
  value: Value;
};

export type MultiSelectProps<Value> = {
  color?: ColorVariants;
  disabled?: boolean;
  error?: string;
  emptyResultText?: string;
  enableFilter?: boolean;
  filterPlaceholder?: string;
  items: MultiSelectItem<Value>[];
  onValueChange: (values: Value[]) => void;
  placeholder?: string;
  renderTagGroup?: (items: readonly MultiSelectItem<Value>[]) => string;
  style?: StyleProp<ViewStyle>;
  values: Value[];
  id?: string;
} & (
  | { enableGroups?: true; showCheckboxes?: false }
  | { enableGroups: false; showCheckboxes?: boolean }
);

export const MultiSelect = <Value,>({
  color = "gray",
  disabled = false,
  emptyResultText,
  enableFilter = true,
  enableGroups = true,
  filterPlaceholder,
  items,
  onValueChange,
  placeholder,
  renderTagGroup,
  error,
  showCheckboxes = false,
  style,
  values,
  id,
}: MultiSelectProps<Value>) => {
  const [filter, setFilter] = useState<string>("");
  const [filterFocused, setFilterFocused] = useBoolean(false);

  const shouldScrollToBottomRef = useRef(false);
  const focusRestoreRef = useRef<{ index: number; skipGroupHeaders: boolean } | null>(null);
  const reopenedRef = useRef(false);
  const selectedTagListRef = useRef<View & Element>(null);
  const inputRef = useRef<View>(null);
  const triggerRef = useRef<View & HTMLElement>(null);
  const listRef = useRef<View & HTMLElement>(null);
  const [visible, { on: open, off: close }] = useBoolean(false);
  const [triggerFocused, setTriggerFocused] = useBoolean(false);
  const visibleRef = useRef(visible);

  useLayoutEffect(() => {
    visibleRef.current = visible;
  }, [visible]);

  const focusTrigger = () => triggerRef.current?.focus({ preventScroll: true });

  const tint50 = colors[color][50];
  const tint100 = colors[color][100];

  useEffect(() => {
    if (!visible) {
      setFilter("");
    } else if (reopenedRef.current && listRef.current != null) {
      first(getFocusableElements(listRef.current))?.focus();
    }
  }, [visible]);

  // biome-ignore lint/correctness/useExhaustiveDependencies(values): rerun effect only when values change
  useEffect(() => {
    if (shouldScrollToBottomRef.current) {
      const top = selectedTagListRef.current?.scrollHeight;
      selectedTagListRef.current?.scrollTo({ top });
    }

    const list = listRef.current;
    const restore = focusRestoreRef.current;

    if (
      list != null &&
      restore != null &&
      visibleRef.current &&
      !list.contains(document.activeElement)
    ) {
      const elements = getFocusableElements(list);
      const next = elements
        .slice(restore.index)
        .find(element => !restore.skipGroupHeaders || element.dataset.groupHeader == null);

      (next ?? last(elements))?.focus();
    }

    shouldScrollToBottomRef.current = false;
    focusRestoreRef.current = null;
  }, [values]);

  const rememberFocusedIndex = ({ skipGroupHeaders }: { skipGroupHeaders: boolean }) => {
    const list = listRef.current;
    const index =
      list != null ? getFocusableElements(list).indexOf(document.activeElement as HTMLElement) : -1;

    focusRestoreRef.current = index >= 0 ? { index, skipGroupHeaders } : null;
  };

  const closeWhenNothingIsLeft = (picked: Value[]) => {
    const nothingIsLeft =
      !enableFilter &&
      !showCheckboxes &&
      filteredItems.every(({ value, disabled }) => disabled === true || picked.includes(value));

    if (nothingIsLeft) {
      close();
      focusTrigger();
    }

    return nothingIsLeft;
  };

  const handleSelectItem = (item: MultiSelectItem<Value>) => {
    if (values.includes(item.value)) {
      onValueChange(values.filter(value => value !== item.value));
      return;
    }

    shouldScrollToBottomRef.current = true;

    if (!closeWhenNothingIsLeft([item.value])) {
      rememberFocusedIndex({ skipGroupHeaders: true });
    }

    onValueChange([...values, item.value]);
  };

  const handleRemoveItem = (item: MultiSelectItem<Value>) => {
    focusTrigger();
    onValueChange(values.filter(index => index !== item.value));
  };

  const handleClearAll = () => {
    focusTrigger();
    onValueChange([]);
  };

  const handleSelectGroup = (groupItems: readonly MultiSelectItem<Value>[]) => {
    shouldScrollToBottomRef.current = true;
    const items = groupItems.map(item => item.value);

    if (!closeWhenNothingIsLeft(items)) {
      rememberFocusedIndex({ skipGroupHeaders: false });
    }

    const newValue = [...new Set([...values, ...items])];
    onValueChange(newValue);
  };

  // Used to get full selected value informations in O(1).
  const valueItemMapping = useMemo(() => {
    const map = new Map<Value, MultiSelectItem<Value>>();
    items.forEach(item => {
      map.set(item.value, item);
    });
    return map;
  }, [items]);

  const selectedTags = useMemo(
    () => values.map(value => valueItemMapping.get(value)).filter(isNotNullish),
    [values, valueItemMapping],
  );

  const filteredItems = useMemo(() => {
    const remainingTags = showCheckboxes
      ? items
      : items.filter(item => !values.includes(item.value));
    const cleanedFilter = filter.trim().toLowerCase();

    return cleanedFilter === ""
      ? remainingTags
      : remainingTags.filter(({ label }) => label.toLowerCase().includes(cleanedFilter));
  }, [filter, items, values, showCheckboxes]);

  const openList = () => {
    if (!enableFilter && filteredItems.every(({ disabled }) => disabled === true)) {
      return;
    }

    reopenedRef.current = listRef.current != null;
    open();
  };

  const sections = useMemo(() => {
    return Array.filterMap(
      Dict.entries(groupBy(filteredItems, ({ group }) => group)),
      ([groupName, data]) =>
        data === undefined ? Option.None() : Option.Some({ title: groupName, data }),
    );
  }, [filteredItems]);

  const labelledBy = id != null ? getLabelId(id) : undefined;
  const label = isNotNullishOrEmpty(placeholder) ? placeholder : undefined;

  return (
    <View style={style}>
      <Pressable
        ref={inputRef}
        tabIndex={-1}
        disabled={disabled}
        onPress={openList}
        style={({ hovered, focused }) => [
          styles.base,
          hovered && styles.hovered,
          ((focused && !disabled) || triggerFocused || visible) && styles.focused,
          disabled && styles.disabled,
          isNotNullish(error) && styles.errored,
        ]}
      >
        <Box direction="rowReverse" alignItems="center" style={styles.actions}>
          <Pressable
            id={id}
            ref={triggerRef}
            role="button"
            aria-labelledby={labelledBy}
            aria-label={label ?? t("common.open")}
            aria-haspopup="listbox"
            aria-expanded={visible}
            disabled={disabled}
            onPress={openList}
            onKeyDown={event => {
              if (event.nativeEvent.repeat && ["Enter", " "].includes(event.nativeEvent.key)) {
                event.preventDefault();
              }
            }}
            onFocus={setTriggerFocused.on}
            onBlur={setTriggerFocused.off}
            style={styles.trigger}
          >
            <Icon
              color={colors.gray.primary}
              name={visible ? "chevron-up-filled" : "chevron-down-filled"}
              size={20}
            />
          </Pressable>

          {selectedTags.length >= 1 && !disabled && (
            <>
              <Space width={8} />

              <Pressable
                role="button"
                aria-label={t("common.clearSelection")}
                onPress={handleClearAll}
              >
                <Icon name="dismiss-filled" color={colors.gray.primary} size={15} />
              </Pressable>
            </>
          )}
        </Box>

        <Box ref={selectedTagListRef} alignItems="center" direction="row" style={styles.tagsList}>
          {selectedTags.length > 0 ? (
            selectedTags.map(item => (
              <Tag
                key={String(item.value)}
                color={color}
                onPressRemove={disabled ? undefined : () => handleRemoveItem(item)}
                removeAriaLabel={t("common.removeItem", { item: item.label })}
                style={styles.tag}
              >
                {item.label}
              </Tag>
            ))
          ) : placeholder !== "" ? (
            <Text role="label" numberOfLines={1} style={styles.placeholder}>
              {placeholder}
            </Text>
          ) : null}
        </Box>
      </Pressable>

      <Popover
        role="group"
        matchReferenceWidth={true}
        onDismiss={() => {
          close();
          focusTrigger();
        }}
        referenceRef={inputRef}
        returnFocus={false}
        visible={visible}
      >
        <View
          ref={listRef}
          style={[styles.list, !enableFilter && styles.listWithoutFilter]}
          onFocus={() => {
            if (!visibleRef.current) {
              focusTrigger();
            }
          }}
          onKeyDownCapture={event => {
            const { key, altKey, ctrlKey, metaKey, shiftKey } = event.nativeEvent;
            const target = event.target as unknown as HTMLElement;
            const isArrow = key === "ArrowDown" || key === "ArrowUp";

            if (isArrow && !altKey && !ctrlKey && !metaKey && !shiftKey) {
              const elements = getFocusableElements(event.currentTarget as unknown as HTMLElement);
              const index = elements.indexOf(target);

              if (index !== -1) {
                event.preventDefault();
                elements[index + (key === "ArrowDown" ? 1 : -1)]?.focus();
              }
            }

            if (key === " " && target.getAttribute("role") === "option") {
              event.preventDefault();

              if (!event.nativeEvent.repeat) {
                target.click();
              }
            }
          }}
        >
          {enableFilter && (
            <Box direction="row" alignItems="center" style={styles.filterContainer}>
              <TextInput
                autoComplete="off"
                inputMode="search"
                multiline={false}
                rows={1}
                onChangeText={filterValue => setFilter(filterValue)}
                aria-label={
                  isNotNullishOrEmpty(filterPlaceholder) ? filterPlaceholder : t("common.search")
                }
                placeholder={filterPlaceholder}
                value={filter}
                blurOnSubmit={false}
                onFocus={() => (visibleRef.current ? setFilterFocused.on() : focusTrigger())}
                onBlur={setFilterFocused.off}
                style={[styles.filterInput, filterFocused && styles.filterFocused]}
              />

              <Icon
                name="search-filled"
                color={colors[color].primary}
                size={20}
                style={styles.searchIcon}
              />
            </Box>
          )}

          <View role="status">
            {filteredItems.length === 0 && (
              <Box justifyContent="center" alignItems="center" style={styles.emptyList}>
                {isNotNullishOrEmpty(emptyResultText) ? (
                  <>
                    <Icon name="clipboard-search-regular" size={24} color={colors.gray.primary} />
                    <Space height={8} />
                    <Text style={styles.emptyListText}>{emptyResultText}</Text>
                  </>
                ) : (
                  <View role="img" aria-label={t("common.noResult")}>
                    <Icon name="clipboard-search-regular" size={24} color={colors.gray.primary} />
                  </View>
                )}
              </Box>
            )}
          </View>

          {filteredItems.length > 0 && (
            <View
              role="listbox"
              aria-labelledby={labelledBy}
              aria-label={label ?? t("common.options")}
              aria-multiselectable={true}
              style={styles.options}
            >
              {enableGroups ? (
                <SectionList
                  keyExtractor={(item, index) => `group-field-${String(item.value)}-${index}`}
                  ListFooterComponent={<Space height={16} />}
                  sections={sections}
                  renderSectionHeader={({ title, data }) => (
                    <Pressable
                      role="option"
                      aria-selected={false}
                      data-group-header="true"
                      onPress={() => handleSelectGroup(data)}
                      style={({ hovered, pressed, focused }) => [
                        styles.groupTitleBase,
                        (hovered || focused) && { backgroundColor: tint50 },
                        pressed && { backgroundColor: tint100 },
                      ]}
                    >
                      <Text numberOfLines={1} style={styles.groupTitle}>
                        {title}
                      </Text>

                      {isNotNullish(renderTagGroup) && (
                        <Tag color={color}>{renderTagGroup(data)}</Tag>
                      )}
                    </Pressable>
                  )}
                  renderItem={({ item }) => (
                    <LineItem
                      color={color}
                      filter={filter}
                      item={item}
                      handleSelectItem={handleSelectItem}
                      selected={showCheckboxes ? values.includes(item.value) : undefined}
                      style={styles.lineInGroup}
                    />
                  )}
                />
              ) : (
                <FlatList
                  data={filteredItems}
                  keyExtractor={item => `field-${String(item.value)}`}
                  ListFooterComponent={<Space height={8} />}
                  renderItem={({ item }) => (
                    <LineItem
                      color={color}
                      filter={filter}
                      item={item}
                      handleSelectItem={handleSelectItem}
                      selected={showCheckboxes ? values.includes(item.value) : undefined}
                    />
                  )}
                />
              )}
            </View>
          )}
        </View>
      </Popover>

      <InputError message={error} />
    </View>
  );
};

type LineItemProps<Value> = {
  color: ColorVariants;
  filter: string;
  handleSelectItem: (item: MultiSelectItem<Value>) => void;
  item: MultiSelectItem<Value>;
  selected?: boolean;
  style?: StyleProp<TextStyle>;
};

const LineItem = <Value,>({
  item,
  color,
  filter,
  handleSelectItem,
  selected,
  style,
}: LineItemProps<Value>) => {
  const { label, disabled = false } = item;
  const cleanFilter = filter.trim().toLowerCase();

  const tint50 = colors[color][50];
  const tint100 = colors[color][100];

  const tokens = useMemo(
    () => (disabled || cleanFilter === "" ? label : safeSplitAround(label, cleanFilter)),
    [label, disabled, cleanFilter],
  );

  const content =
    typeof tokens === "string"
      ? tokens
      : tokens.map((token, index) => {
          const colored = token.toLowerCase() === cleanFilter;

          if (!colored) {
            return token;
          }

          return (
            <Text key={index} style={{ color }}>
              {token}
            </Text>
          );
        });

  if (selected !== undefined) {
    return (
      <Pressable
        role="option"
        aria-selected={selected}
        disabled={disabled}
        onPress={() => handleSelectItem(item)}
        style={({ hovered, pressed }) => [
          styles.line,
          styles.checkboxLine,
          style,
          (hovered || selected) && { backgroundColor: tint50 },
          pressed && { backgroundColor: tint100 },
          disabled && { backgroundColor: colors.gray[50] },
        ]}
      >
        <LakeCheckbox value={selected} disabled={disabled} />

        <Text
          style={[
            styles.checkboxLabel,
            selected && { color: colors.current.primary },
            disabled && { color: colors.gray[100] },
          ]}
        >
          {content}
        </Text>
      </Pressable>
    );
  }

  return (
    <PressableText
      role="option"
      aria-selected={false}
      disabled={disabled}
      numberOfLines={1}
      onPress={() => handleSelectItem(item)}
      style={({ hovered, pressed }) => [
        styles.line,
        style,
        hovered && { backgroundColor: tint50 },
        pressed && { backgroundColor: tint100 },
        disabled && { backgroundColor: colors.gray[50], color: colors.gray[100] },
      ]}
    >
      {content}
    </PressableText>
  );
};
