import {
  ReactNode,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  NativeSyntheticEvent,
  ScrollView,
  StyleSheet,
  TextInput,
  TextInputKeyPressEventData,
  View,
} from "react-native";
import {
  backgroundColor,
  ColorVariants,
  colors,
  fonts,
  radii,
  shadows,
  spacings,
  texts,
} from "../constants/design";
import { FocusTrap } from "./FocusTrap";
import { Icon, IconName } from "./Icon";
import { LakeText } from "./LakeText";
import { Portal } from "./Portal";
import { Pressable } from "./Pressable";
import { WithCurrentColor } from "./WithCurrentColor";

export type CommandMenuItem = {
  id: string;
  label: string;
  meta?: string;
  /** Use "iban" to show the meta in the IBAN font (account numbers) */
  metaFont?: "primary" | "iban";
  icon: IconName;
  tag?: { label: string; color: ColorVariants };
  onSelect: () => void;
  /** Called on ⌘↵ / Ctrl+↵ and ⌘/Ctrl+click. When set, the footer shows the "New tab" hint */
  onSelectInNewTab?: () => void;
};

export type CommandMenuSection = {
  id: string;
  title: string;
  /** Short status shown next to the title, e.g. "Searching…" */
  status?: string;
  items: CommandMenuItem[];
  /** Number of skeleton rows to show while this section loads */
  placeholderCount?: number;
};

export type CommandMenuTab<T extends string> = {
  id: T;
  label: string;
  count?: number;
};

export type CommandMenuNotice = {
  text: string;
  tone?: "neutral" | "negative";
};

export type CommandMenuLabels = {
  placeholder: string;
  menu: string;
  navigate: string;
  open: string;
  switchType: string;
  newTab: string;
  live: string;
  sandbox: string;
};

const defaultLabels: CommandMenuLabels = {
  placeholder: "Search pages, actions or data…",
  menu: "Command menu",
  navigate: "Navigate",
  open: "Open",
  switchType: "Switch type",
  newTab: "New tab",
  live: "Live",
  sandbox: "Sandbox",
};

const isApplePlatform =
  typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.userAgent);

type CommandMenuViewProps<T extends string> = {
  query: string;
  onQueryChange: (query: string) => void;
  /** Called on Escape when the query is already empty */
  onDismiss: () => void;
  tabs: CommandMenuTab<T>[];
  activeTab: T;
  onTabChange: (tab: T) => void;
  sections: CommandMenuSection[];
  notice?: CommandMenuNotice;
  /** Environment shown in the footer, also sets the accent colour */
  environment?: "live" | "sandbox";
  labels?: Partial<CommandMenuLabels>;
  /** Focus the input on mount. `CommandMenu` leaves it to its focus trap */
  autoFocus?: boolean;
};

export type CommandMenuProps<T extends string> = CommandMenuViewProps<T> & {
  visible: boolean;
};

const MENU_WIDTH = 640;
const MENU_HEIGHT = 500;
const ROW_HEIGHT = 44;

const styles = StyleSheet.create({
  root: {
    ...StyleSheet.absoluteFillObject,
    position: "fixed",
    zIndex: 100,
    alignItems: "center",
    paddingTop: "15vh",
    paddingHorizontal: spacings[16],
  },
  scrim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(22, 20, 26, 0.32)",
  },
  enter: {
    animationKeyframes: {
      "0%": { opacity: 0, transform: "scale(0.98)" },
    },
    animationDuration: "150ms",
    animationTimingFunction: "ease-out",
  },
  menu: {
    width: MENU_WIDTH,
    maxWidth: "100%",
    height: MENU_HEIGHT,
    maxHeight: "70vh",
    backgroundColor: backgroundColor.accented,
    borderRadius: radii[8],
    boxShadow: shadows.modal,
    overflow: "hidden",
  },
  field: {
    flexDirection: "row",
    alignItems: "center",
    height: 56,
    paddingLeft: spacings[20],
    paddingRight: spacings[16],
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[100],
  },
  input: {
    ...texts.regular,
    flexGrow: 1,
    flexShrink: 1,
    height: 38,
    minWidth: 0,
    paddingHorizontal: spacings[8],
    fontSize: 16,
    color: colors.gray[900],
    outlineStyle: "none",
    placeholderTextColor: colors.gray[400],
  },
  tabs: {
    flexDirection: "row",
    gap: 4,
    paddingHorizontal: spacings[12],
    paddingVertical: spacings[8],
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[100],
  },
  tab: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    height: 32,
    paddingHorizontal: spacings[12],
    borderRadius: radii[6],
    transitionProperty: "background-color",
    transitionDuration: "150ms",
  },
  tabHovered: {
    backgroundColor: colors.gray[50],
  },
  tabSelected: {
    backgroundColor: colors.current[50],
  },
  list: {
    flexGrow: 1,
    flexShrink: 1,
  },
  listContent: {
    paddingHorizontal: spacings[12],
    paddingTop: spacings[4],
    paddingBottom: spacings[8],
  },
  sectionTitle: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: spacings[12],
    paddingTop: spacings[12],
    paddingBottom: spacings[4],
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    height: ROW_HEIGHT,
    paddingHorizontal: spacings[12],
    borderRadius: radii[6],
  },
  itemSelected: {
    backgroundColor: colors.gray[50],
  },
  iconTile: {
    width: 28,
    height: 28,
    borderRadius: radii[6],
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.gray[50],
  },
  iconTileSelected: {
    backgroundColor: backgroundColor.accented,
  },
  label: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flexGrow: 1,
    flexShrink: 1,
    minWidth: 0,
  },
  tag: {
    height: 20,
    justifyContent: "center",
    paddingHorizontal: spacings[8],
    borderRadius: radii[4],
  },
  meta: {
    flexShrink: 1,
    textAlign: "right",
  },
  iban: {
    fontFamily: fonts.iban,
    fontSize: 13,
  },
  returnKey: {
    width: 16,
    alignItems: "center",
  },
  skeletonRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    height: ROW_HEIGHT,
    paddingHorizontal: spacings[12],
  },
  skeletonBar: {
    height: 10,
    width: 220,
    borderRadius: radii[4],
    backgroundColor: colors.gray[100],
  },
  skeletonPulse: {
    animationKeyframes: {
      "0%": { opacity: 1 },
      "100%": { opacity: 0.5 },
    },
    animationDuration: "1s",
    animationIterationCount: "infinite",
    animationDirection: "alternate",
    animationTimingFunction: "ease-in-out",
  },
  notice: {
    paddingHorizontal: spacings[12],
    paddingVertical: spacings[8],
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    height: 44,
    paddingHorizontal: spacings[16],
    borderTopWidth: 1,
    borderTopColor: colors.gray[100],
    backgroundColor: backgroundColor.default,
  },
  hint: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  key: {
    minWidth: 22,
    height: 22,
    paddingHorizontal: spacings[4],
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radii[4],
    borderWidth: 1,
    borderBottomWidth: 2,
    borderColor: colors.gray[100],
    backgroundColor: backgroundColor.accented,
  },
  keyText: {
    fontSize: 12,
    lineHeight: 16,
  },
  environment: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginLeft: "auto",
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.current[500],
  },
});

// Symbols such as ↵ and ⌘ sit too high in the font, so keys use icons to stay centred
const enterKey = (
  <Icon key="enter" name="arrow-enter-left-regular" size={12} color={colors.gray[600]} />
);

const modifierKey = isApplePlatform ? (
  <Icon key="command" name="key-command-regular" size={12} color={colors.gray[600]} />
) : (
  "Ctrl"
);

const Key = ({ children }: { children: ReactNode }) => (
  <View style={styles.key} aria-hidden={true}>
    {typeof children === "string" ? (
      <LakeText variant="smallMedium" color={colors.gray[600]} style={styles.keyText}>
        {children}
      </LakeText>
    ) : (
      children
    )}
  </View>
);

const Hint = ({ keys, label }: { keys: ReactNode[]; label: string }) => (
  <View style={styles.hint}>
    {keys.map((key, index) => (
      <Key key={index}>{key}</Key>
    ))}

    <LakeText variant="smallRegular" color={colors.gray[500]} style={styles.keyText}>
      {label}
    </LakeText>
  </View>
);

/**
 * The menu itself, without overlay. Exported for stories and tests;
 * apps use `CommandMenu`, which adds the overlay and focus handling.
 */
export const CommandMenuView = <T extends string>({
  query,
  onQueryChange,
  onDismiss,
  tabs,
  activeTab,
  onTabChange,
  sections,
  notice,
  environment = "live",
  labels: labelsOverrides,
  autoFocus = false,
}: CommandMenuViewProps<T>) => {
  const labels = { ...defaultLabels, ...labelsOverrides };
  const listId = useId();
  const inputRef = useRef<TextInput>(null);
  const itemRefs = useRef(new Map<string, View>());

  const items = useMemo(() => sections.flatMap(section => section.items), [sections]);
  const itemIds = items.map(item => item.id).join("|");
  const [selectedIndex, setSelectedIndex] = useState(0);

  // Reset the selection when the list changes (new query, tab or results)
  const [previousItemIds, setPreviousItemIds] = useState(itemIds);

  if (previousItemIds !== itemIds) {
    setPreviousItemIds(itemIds);
    setSelectedIndex(0);
  }

  const selectedItem = items[selectedIndex];

  useLayoutEffect(() => {
    if (selectedItem != null) {
      const node = itemRefs.current.get(selectedItem.id) as unknown as HTMLElement | undefined;
      node?.scrollIntoView?.({ block: "nearest" });
    }
  }, [selectedItem]);

  useEffect(() => {
    if (autoFocus) {
      inputRef.current?.focus();
    }
  }, [autoFocus]);

  // Scrolling a row under a resting pointer can fire pointer events without a real move:
  // only select on hover when the pointer position actually changed
  const lastPointer = useRef<{ x: number; y: number } | null>(null);

  const selectOnPointerMove = useCallback((index: number, event: unknown) => {
    const { clientX: x, clientY: y } = (event as { nativeEvent: PointerEvent }).nativeEvent;
    const last = lastPointer.current;

    if (last == null || last.x !== x || last.y !== y) {
      lastPointer.current = { x, y };
      setSelectedIndex(index);
    }
  }, []);

  const handleKeyPress = useCallback(
    (event: NativeSyntheticEvent<TextInputKeyPressEventData>) => {
      const { key } = event.nativeEvent;
      const { shiftKey, metaKey, ctrlKey } = event as unknown as KeyboardEvent;
      const { isComposing, keyCode } = event.nativeEvent as unknown as KeyboardEvent;

      // Let input methods (Japanese, Chinese…) use Enter and arrows to pick their candidates
      if (isComposing || keyCode === 229) {
        return;
      }

      if (key === "ArrowDown" || key === "ArrowUp") {
        event.preventDefault();

        if (items.length > 0) {
          const direction = key === "ArrowDown" ? 1 : -1;
          setSelectedIndex(index => (index + direction + items.length) % items.length);
        }
      } else if (key === "Enter") {
        event.preventDefault();

        if ((metaKey || ctrlKey) && selectedItem?.onSelectInNewTab != null) {
          selectedItem.onSelectInNewTab();
        } else {
          selectedItem?.onSelect();
        }
      } else if (key === "Tab") {
        event.preventDefault();
        const index = tabs.findIndex(tab => tab.id === activeTab);
        const next = tabs[(index + (shiftKey ? -1 : 1) + tabs.length) % tabs.length];

        if (next != null) {
          onTabChange(next.id);
        }
      } else if (key === "Escape") {
        event.preventDefault();

        if (query !== "") {
          onQueryChange("");
        } else {
          onDismiss();
        }
      }
    },
    [items.length, selectedItem, tabs, activeTab, onTabChange, query, onQueryChange, onDismiss],
  );

  let itemIndex = -1;

  return (
    <WithCurrentColor variant={environment} style={styles.menu}>
      <View style={styles.field}>
        <Icon name="search-filled" size={16} color={colors.gray[400]} />

        <TextInput
          ref={inputRef}
          value={query}
          onChangeText={onQueryChange}
          onKeyPress={handleKeyPress}
          placeholder={labels.placeholder}
          style={styles.input}
          role="combobox"
          aria-label={labels.menu}
          aria-expanded={true}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={selectedItem != null ? `${listId}-${selectedItem.id}` : undefined}
          autoComplete="off"
          spellCheck={false}
        />

        <Key>Esc</Key>
      </View>

      <View style={styles.tabs} role="tablist">
        {tabs.map(tab => {
          const selected = tab.id === activeTab;
          const empty = tab.count === 0 && !selected;

          const color = selected
            ? colors.current[500]
            : empty
              ? colors.gray[300]
              : colors.gray[500];

          return (
            <Pressable
              key={tab.id}
              role="tab"
              aria-selected={selected}
              // Tabs are reached with the Tab key from the field, not by focus
              tabIndex={-1}
              onPress={() => {
                onTabChange(tab.id);
                inputRef.current?.focus();
              }}
              style={({ hovered }) => [
                styles.tab,
                hovered && !selected && styles.tabHovered,
                selected && styles.tabSelected,
              ]}
            >
              <LakeText variant="smallMedium" color={color}>
                {tab.label}
              </LakeText>

              {tab.count != null ? (
                <LakeText variant="smallRegular" color={selected ? color : colors.gray[400]}>
                  {tab.count}
                </LakeText>
              ) : null}
            </Pressable>
          );
        })}
      </View>

      <ScrollView style={styles.list} contentContainerStyle={styles.listContent}>
        <View id={listId} role="listbox" aria-label={labels.menu}>
          {notice != null ? (
            <View style={styles.notice}>
              <LakeText
                variant="smallRegular"
                color={notice.tone === "negative" ? colors.negative[600] : colors.gray[400]}
              >
                {notice.text}
              </LakeText>
            </View>
          ) : null}

          {sections.map(section => (
            <View key={section.id} role="group" aria-label={section.title}>
              <View style={styles.sectionTitle}>
                <LakeText variant="smallMedium" color={colors.gray[400]} style={{ fontSize: 12 }}>
                  {section.title}
                </LakeText>

                {section.status != null ? (
                  <LakeText
                    variant="smallRegular"
                    color={colors.gray[400]}
                    style={{ fontSize: 12 }}
                  >
                    {section.status}
                  </LakeText>
                ) : null}
              </View>

              {Array.from({ length: section.placeholderCount ?? 0 }, (_, index) => (
                <View key={index} style={[styles.skeletonRow, styles.skeletonPulse]}>
                  <View style={[styles.iconTile, { backgroundColor: colors.gray[100] }]} />
                  <View style={styles.skeletonBar} />
                </View>
              ))}

              {section.items.map(item => {
                itemIndex++;
                const index = itemIndex;
                const selected = index === selectedIndex;

                return (
                  <Pressable
                    key={item.id}
                    ref={node => {
                      if (node != null) {
                        itemRefs.current.set(item.id, node as unknown as View);
                      } else {
                        itemRefs.current.delete(item.id);
                      }
                    }}
                    id={`${listId}-${item.id}`}
                    role="option"
                    aria-selected={selected}
                    tabIndex={-1}
                    onPointerMove={(event: unknown) => selectOnPointerMove(index, event)}
                    onPress={(event: unknown) => {
                      const { metaKey, ctrlKey } = event as React.MouseEvent;

                      if ((metaKey || ctrlKey) && item.onSelectInNewTab != null) {
                        item.onSelectInNewTab();
                      } else {
                        item.onSelect();
                      }
                    }}
                    style={[styles.item, selected && styles.itemSelected]}
                  >
                    <View style={[styles.iconTile, selected && styles.iconTileSelected]}>
                      <Icon
                        name={item.icon}
                        size={16}
                        color={selected ? colors.current[500] : colors.gray[600]}
                      />
                    </View>

                    <View style={styles.label}>
                      <LakeText numberOfLines={1} color={colors.gray[900]}>
                        {item.label}
                      </LakeText>

                      {item.tag != null ? (
                        <View style={[styles.tag, { backgroundColor: colors[item.tag.color][50] }]}>
                          <LakeText
                            variant="smallMedium"
                            color={colors[item.tag.color][700]}
                            style={{ fontSize: 12 }}
                          >
                            {item.tag.label}
                          </LakeText>
                        </View>
                      ) : null}
                    </View>

                    {item.meta != null ? (
                      <LakeText
                        variant="smallRegular"
                        numberOfLines={1}
                        color={colors.gray[500]}
                        style={[styles.meta, item.metaFont === "iban" && styles.iban]}
                      >
                        {item.meta}
                      </LakeText>
                    ) : null}

                    <View aria-hidden={true} style={styles.returnKey}>
                      <Icon
                        name="arrow-enter-left-regular"
                        size={16}
                        color={selected ? colors.gray[400] : "transparent"}
                      />
                    </View>
                  </Pressable>
                );
              })}
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Hint
          keys={[
            <Icon key="up" name="arrow-up-regular" size={12} color={colors.gray[600]} />,
            <Icon key="down" name="arrow-down-regular" size={12} color={colors.gray[600]} />,
          ]}
          label={labels.navigate}
        />

        <Hint keys={[enterKey]} label={labels.open} />
        <Hint keys={["Tab"]} label={labels.switchType} />
        {selectedItem?.onSelectInNewTab != null && (
          <Hint keys={[modifierKey, enterKey]} label={labels.newTab} />
        )}

        <View style={styles.environment}>
          <View style={styles.dot} />

          <LakeText variant="smallMedium" color={colors.current[500]} style={styles.keyText}>
            {environment === "live" ? labels.live : labels.sandbox}
          </LakeText>
        </View>
      </View>
    </WithCurrentColor>
  );
};

/**
 * Command menu (⌘K): search, navigate and run actions from anywhere.
 * Controlled: the app owns the query, the active tab and the sections
 * (local pages and actions, plus data results it fetched itself).
 */
export const CommandMenu = <T extends string>({ visible, ...props }: CommandMenuProps<T>) => {
  const container = document.querySelector("#full-page-layer-root") ?? document.body;

  if (!visible) {
    return null;
  }

  return (
    <Portal container={container}>
      <View style={styles.root}>
        <Pressable
          style={styles.scrim}
          onPress={props.onDismiss}
          aria-hidden={true}
          tabIndex={-1}
        />

        <FocusTrap focusLock={true} autoFocus={true} returnFocus={true} style={styles.enter}>
          <View
            role="dialog"
            aria-modal={true}
            aria-label={props.labels?.menu ?? defaultLabels.menu}
          >
            <CommandMenuView {...props} />
          </View>
        </FocusTrap>
      </View>
    </Portal>
  );
};
