import { Meta } from "@storybook/react";
import { useEffect, useMemo, useState } from "react";
import { StyleSheet, View } from "react-native";
import {
  CommandMenu,
  CommandMenuItem,
  CommandMenuNotice,
  CommandMenuSection,
  CommandMenuTab,
  CommandMenuView,
} from "../src/components/CommandMenu";
import { LakeButton } from "../src/components/LakeButton";
import { colors } from "../src/constants/design";
import { StoryBlock, StoryPart } from "./_StoriesComponents";

export default {
  title: "Interactivity/CommandMenu",
  component: CommandMenu,
} as Meta<typeof CommandMenu>;

type TabId = "all" | "navigate" | "actions";
type SearchTabId = TabId | "search";
type Environment = "live" | "sandbox";

const styles = StyleSheet.create({
  stage: {
    alignItems: "center",
    paddingVertical: 32,
    paddingHorizontal: 16,
    backgroundColor: colors.gray[50],
    borderRadius: 12,
  },
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 32,
  },
  buttons: {
    flexDirection: "row",
    gap: 12,
  },
});

const log = (label: string) => () => console.log(`Select: ${label}`);

const item = (
  id: string,
  label: string,
  icon: CommandMenuItem["icon"],
  extra: Partial<CommandMenuItem> = {},
): CommandMenuItem => ({
  id,
  label,
  icon,
  onSelect: log(label),
  onSelectInNewTab: log(`${label} (new tab)`),
  ...extra,
});

// Pages and actions: what the menu holds today. Built from data the app already has,
// so opening the menu or typing in it sends no request.

const page = (id: string, label: string, icon: CommandMenuItem["icon"], section: string) =>
  item(id, label, icon, { meta: section });

const DATA: CommandMenuSection = {
  id: "data",
  title: "Data",
  items: [
    page("users", "Users", "person-regular", "Data"),
    page("onboardings", "Onboardings", "flag-regular", "Data"),
    page("holders", "Account holders", "building-regular", "Data"),
    page("accounts", "Accounts", "building-bank-regular", "Data"),
    page("cards", "Cards", "payment-regular", "Data"),
    page("transactions", "Transactions", "arrow-swap-regular", "Data"),
  ],
};

const INSIGHTS: CommandMenuSection = {
  id: "insights",
  title: "Insights",
  items: [
    page("overview", "Overview", "board-regular", "Insights"),
    page("insights-transactions", "Transactions", "payment-regular", "Insights"),
  ],
};

const SETTINGS: CommandMenuSection = {
  id: "settings",
  title: "Settings",
  items: [
    page("all-settings", "All settings", "settings-regular", "Settings"),
    page("branding", "Branding", "paint-brush-regular", "Settings"),
    page("notifications", "Notifications", "alert-regular", "Settings"),
  ],
};

const ACTIONS: CommandMenuSection = {
  id: "actions",
  title: "Actions",
  items: [
    item("switch-env", "Switch to sandbox", "beaker-regular", {
      meta: "Keeps the current page",
      onSelectInNewTab: undefined,
    }),
    item("documentation", "Open the documentation", "document-regular", {
      meta: "Opens in a new tab",
      onSelectInNewTab: undefined,
    }),
    item("feedback", "Send feedback", "comment-regular", { onSelectInNewTab: undefined }),
  ],
};

const NAVIGATE_SECTIONS = [DATA, INSIGHTS, SETTINGS];
const ALL_SECTIONS = [...NAVIGATE_SECTIONS, ACTIONS];

const fold = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();

// A query matches the label or the section title
const filterSections = (sections: CommandMenuSection[], query: string) => {
  const q = fold(query);

  return sections
    .map(section => ({
      ...section,
      items:
        q === ""
          ? section.items
          : section.items.filter(item => fold(`${item.label} ${section.title}`).includes(q)),
    }))
    .filter(section => section.items.length > 0);
};

const count = (sections: CommandMenuSection[]) =>
  sections.reduce((total, section) => total + section.items.length, 0);

const tabsFor = (query: string): CommandMenuTab<TabId>[] => {
  const navigate = count(filterSections(NAVIGATE_SECTIONS, query));
  const actions = count(filterSections([ACTIONS], query));

  return [
    { id: "all", label: "All", count: navigate + actions },
    { id: "navigate", label: "Navigate", count: navigate },
    { id: "actions", label: "Actions", count: actions },
  ];
};

const sectionsFor = (tab: TabId, query: string) =>
  filterSections(
    tab === "navigate" ? NAVIGATE_SECTIONS : tab === "actions" ? [ACTIONS] : ALL_SECTIONS,
    query,
  );

const noResults = (query: string): CommandMenuNotice => ({
  text: `Nothing matches “${query}”. Try another word.`,
});

type State<Tab extends string> = {
  title: string;
  query: string;
  tabs: CommandMenuTab<Tab>[];
  activeTab: Tab;
  sections: CommandMenuSection[];
  notice?: CommandMenuNotice;
};

const navigationState = (title: string, query: string, activeTab: TabId): State<TabId> => {
  const sections = sectionsFor(activeTab, query);

  return {
    title,
    query,
    tabs: tabsFor(query),
    activeTab,
    sections,
    notice: query !== "" && sections.length === 0 ? noResults(query) : undefined,
  };
};

const STATES: State<TabId>[] = [
  navigationState("Empty", "", "all"),
  navigationState("Filtered", "trans", "all"),
  navigationState("Actions tab", "", "actions"),
  navigationState("No results", "zqxw", "all"),
];

const noop = () => {};

const StaticMenu = <Tab extends string>({
  state,
  environment,
}: {
  state: State<Tab>;
  environment: Environment;
}) => (
  <View style={styles.stage}>
    <CommandMenuView
      query={state.query}
      onQueryChange={noop}
      onDismiss={noop}
      tabs={state.tabs}
      activeTab={state.activeTab}
      onTabChange={noop}
      sections={state.sections}
      notice={state.notice}
      environment={environment}
    />
  </View>
);

const StatesBlock = <Tab extends string>({
  title,
  description,
  states,
}: {
  title: string;
  description: string;
  states: State<Tab>[];
}) => (
  <StoryBlock title={title} description={description}>
    {states.map(state => (
      <StoryPart key={state.title} title={state.title}>
        <View style={styles.row}>
          <StaticMenu state={state} environment="live" />
          <StaticMenu state={state} environment="sandbox" />
        </View>
      </StoryPart>
    ))}
  </StoryBlock>
);

export const States = () => (
  <StatesBlock
    title="CommandMenu states"
    description="Pages and actions, as shipped today. Each state in live and sandbox."
    states={STATES}
  />
);

export const Playground = () => {
  const [visible, setVisible] = useState(false);
  const [environment, setEnvironment] = useState<Environment>("live");
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<TabId>("all");

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setVisible(value => !value);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const tabs = useMemo(() => tabsFor(query), [query]);
  const sections = useMemo(() => sectionsFor(tab, query), [tab, query]);
  const notice = query.trim() !== "" && sections.length === 0 ? noResults(query) : undefined;

  const close = () => {
    setVisible(false);
    setQuery("");
    setTab("all");
  };

  return (
    <StoryBlock
      title="CommandMenu"
      description="Press ⌘K (Ctrl K) or the button. Type “trans”, “settings” or “sandbox”; Tab switches type, ⌘↵ opens in a new tab, Esc clears then closes."
    >
      <View style={styles.buttons}>
        <LakeButton color="live" size="small" onPress={() => setVisible(true)}>
          Open the menu
        </LakeButton>

        <LakeButton
          mode="secondary"
          size="small"
          onPress={() => setEnvironment(value => (value === "live" ? "sandbox" : "live"))}
        >
          {environment === "live" ? "Use sandbox" : "Use live"}
        </LakeButton>
      </View>

      <CommandMenu
        visible={visible}
        query={query}
        onQueryChange={setQuery}
        onDismiss={close}
        tabs={tabs}
        activeTab={tab}
        onTabChange={setTab}
        sections={sections}
        notice={notice}
        environment={environment}
      />
    </StoryBlock>
  );
};

// Data search: not shipped yet. These states show how the component renders results,
// loading and errors once an app searches records.

const searchTabs = (search: number): CommandMenuTab<SearchTabId>[] => [
  { id: "all", label: "All", count: search },
  { id: "navigate", label: "Navigate", count: 0 },
  { id: "actions", label: "Actions", count: 0 },
  { id: "search", label: "Search", count: search },
];

const seeAllSection = (query: string, lists: string[]): CommandMenuSection => ({
  id: "see-all",
  title: "See all in a list",
  items: lists.map(list =>
    item(`see-all-${list}`, `See all “${query}” in ${list}`, "search-filled", {
      meta: "Opens the filtered list",
    }),
  ),
});

const HOLDERS: CommandMenuSection = {
  id: "holders",
  title: "Account holders",
  items: [
    item("holder-1", "Dupont Marie", "building-regular", {
      meta: "Individual",
      tag: { label: "Verified", color: "positive" },
    }),
    item("holder-2", "Dupont & Fils SAS", "building-regular", {
      meta: "Company",
      tag: { label: "Pending", color: "warning" },
    }),
  ],
};

const USERS: CommandMenuSection = {
  id: "users",
  title: "Users",
  items: [
    item("user-1", "Marie Dupont", "person-regular", { meta: "+33 6 12 34 56 78" }),
    item("user-2", "Paul Dupontel", "person-regular", { meta: "+33 7 98 76 54 32" }),
  ],
};

const ACCOUNTS: CommandMenuSection = {
  id: "accounts",
  title: "Accounts",
  items: [
    item("account-1", "Dupont Marie", "building-bank-regular", {
      meta: "FR76 1659 8000 0100 0012 3450 187",
      metaFont: "iban",
    }),
  ],
};

const SEARCH_STATES: State<SearchTabId>[] = [
  {
    title: "Results",
    query: "dupont",
    tabs: searchTabs(6),
    activeTab: "all",
    sections: [HOLDERS, USERS, seeAllSection("dupont", ["Account holders", "Users"])],
  },
  {
    title: "IBAN",
    query: "FR76 1659",
    tabs: searchTabs(2),
    activeTab: "all",
    sections: [ACCOUNTS, seeAllSection("FR76 1659", ["Accounts"])],
  },
  {
    title: "Loading",
    query: "dupont",
    tabs: searchTabs(2),
    activeTab: "all",
    sections: [
      { id: "data", title: "Data", status: "Searching…", items: [], placeholderCount: 2 },
      seeAllSection("dupont", ["Account holders", "Users"]),
    ],
  },
  {
    title: "Error",
    query: "dupont",
    tabs: searchTabs(2),
    activeTab: "all",
    notice: { text: "Couldn’t search data. Pages and actions still work.", tone: "negative" },
    sections: [seeAllSection("dupont", ["Account holders", "Users"])],
  },
];

export const DataSearchUpcoming = () => (
  <StatesBlock
    title="Data search (upcoming)"
    description="Not shipped yet. How the menu shows record results, loading and errors once an app searches data."
    states={SEARCH_STATES}
  />
);
