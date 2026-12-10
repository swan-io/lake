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

type TabId = "all" | "navigate" | "actions" | "search";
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

const seeAll = (query: string, list: string) =>
  item(`see-all-${list}`, `See all “${query}” in ${list}`, "search-filled", {
    meta: "Opens the filtered list",
  });

const RECENT: CommandMenuSection = {
  id: "recent",
  title: "Recent",
  items: [
    item("recent-1", "Dupont Marie", "building-regular", { meta: "Account holder · 2 h ago" }),
    item("recent-2", "Atelier Lune main account", "building-bank-regular", {
      meta: "Account · yesterday",
    }),
  ],
};

const VIEWS: CommandMenuSection = {
  id: "views",
  title: "Filtered views",
  items: [
    item("view-1", "Account holders waiting for information", "filter-filled", {
      meta: "Filtered view",
    }),
    item("view-2", "Transactions to verify", "filter-filled", { meta: "Filtered view" }),
  ],
};

const ACTIONS: CommandMenuSection = {
  id: "actions",
  title: "Actions",
  items: [
    item("switch-env", "Switch to sandbox", "flash-regular", {
      meta: "Keeps the current page",
      onSelectInNewTab: undefined,
    }),
    item("switch-project", "Switch project", "apps-list-regular", {
      meta: "4 projects",
      onSelectInNewTab: undefined,
    }),
  ],
};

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

const seeAllSection = (query: string, lists: string[]): CommandMenuSection => ({
  id: "see-all",
  title: "See all in a list",
  items: lists.map(list => seeAll(query, list)),
});

const tabsFor = (counts?: Partial<Record<TabId, number>>): CommandMenuTab<TabId>[] => [
  { id: "all", label: "All", count: counts?.all },
  { id: "navigate", label: "Navigate", count: counts?.navigate },
  { id: "actions", label: "Actions", count: counts?.actions },
  { id: "search", label: "Search", count: counts?.search },
];

type State = {
  title: string;
  query: string;
  tabs: CommandMenuTab<TabId>[];
  sections: CommandMenuSection[];
  notice?: CommandMenuNotice;
};

const STATES: State[] = [
  {
    title: "Empty",
    query: "",
    tabs: tabsFor(),
    sections: [RECENT, VIEWS, ACTIONS],
  },
  {
    title: "Results",
    query: "dupont",
    tabs: tabsFor({ all: 6, navigate: 0, actions: 0, search: 6 }),
    sections: [HOLDERS, USERS, seeAllSection("dupont", ["Account holders", "Users"])],
  },
  {
    title: "IBAN",
    query: "FR76 1659",
    tabs: tabsFor({ all: 2, navigate: 0, actions: 0, search: 2 }),
    sections: [ACCOUNTS, seeAllSection("FR76 1659", ["Accounts"])],
  },
  {
    title: "Loading",
    query: "dupont",
    tabs: tabsFor({ all: 3, navigate: 0, actions: 0, search: 3 }),
    sections: [
      { id: "data", title: "Data", status: "Searching…", items: [], placeholderCount: 2 },
      seeAllSection("dupont", ["Account holders", "Users", "Cards"]),
    ],
  },
  {
    title: "Error",
    query: "dupont",
    tabs: tabsFor({ all: 3, navigate: 0, actions: 0, search: 3 }),
    notice: { text: "Couldn’t search data. Pages and actions still work.", tone: "negative" },
    sections: [seeAllSection("dupont", ["Account holders", "Users", "Cards"])],
  },
  {
    title: "No results",
    query: "zqxw",
    tabs: tabsFor({ all: 3, navigate: 0, actions: 0, search: 3 }),
    notice: { text: "No page, action or record matches “zqxw”." },
    sections: [seeAllSection("zqxw", ["Account holders", "Users", "Cards"])],
  },
];

const noop = () => {};

const StaticMenu = ({ state, environment }: { state: State; environment: Environment }) => (
  <View style={styles.stage}>
    <CommandMenuView
      query={state.query}
      onQueryChange={noop}
      onDismiss={noop}
      tabs={state.tabs}
      activeTab="all"
      onTabChange={noop}
      sections={state.sections}
      notice={state.notice}
      environment={environment}
    />
  </View>
);

export const States = () => (
  <StoryBlock
    title="CommandMenu states"
    description="Each state of the menu, as in the Figma component (Lake · UI Kit, Command menu)."
  >
    {STATES.map(state => (
      <StoryPart key={state.title} title={state.title}>
        <View style={styles.row}>
          <StaticMenu state={state} environment="live" />
          <StaticMenu state={state} environment="sandbox" />
        </View>
      </StoryPart>
    ))}
  </StoryBlock>
);

const ALL_SECTIONS = [RECENT, VIEWS, ACTIONS];

const matches = (value: string, query: string) =>
  value.toLowerCase().normalize("NFD").includes(query.toLowerCase().normalize("NFD"));

const DATA_SECTIONS = [HOLDERS, USERS, ACCOUNTS];

export const Playground = () => {
  const [visible, setVisible] = useState(false);
  const [environment, setEnvironment] = useState<Environment>("live");
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<TabId>("all");
  const [data, setData] = useState<"idle" | "loading" | "done">("idle");

  // Simulates the data search: 3 characters, 300 ms pause, then 400 ms of API time
  useEffect(() => {
    if (query.trim().length < 3) {
      setData("idle");
      return;
    }

    setData("idle");
    const wait = setTimeout(() => setData("loading"), 300);
    const answer = setTimeout(() => setData("done"), 700);

    return () => {
      clearTimeout(wait);
      clearTimeout(answer);
    };
  }, [query]);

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

  const q = query.trim();

  const local = useMemo(
    () =>
      ALL_SECTIONS.map(section => ({
        ...section,
        items: q === "" ? section.items : section.items.filter(item => matches(item.label, q)),
      })).filter(section => section.items.length > 0 && (q === "" || section.id !== "recent")),
    [q],
  );

  const remote: CommandMenuSection[] = useMemo(() => {
    if (q.length < 3) {
      return [];
    }

    if (data === "loading") {
      return [{ id: "data", title: "Data", status: "Searching…", items: [], placeholderCount: 2 }];
    }

    if (data === "done") {
      return DATA_SECTIONS.map(section => ({
        ...section,
        items: section.items.filter(item => matches(item.label, q) || matches(item.meta ?? "", q)),
      })).filter(section => section.items.length > 0);
    }

    return [];
  }, [q, data]);

  const lists = q.length >= 3 ? [seeAllSection(q, ["Account holders", "Users", "Cards"])] : [];

  const byTab: Record<TabId, CommandMenuSection[]> = {
    all: [...local, ...remote, ...lists],
    navigate: local.filter(section => section.id !== "actions"),
    actions: local.filter(section => section.id === "actions"),
    search: [...remote, ...lists],
  };

  const count = (sections: CommandMenuSection[]) =>
    sections.reduce((total, section) => total + section.items.length, 0);

  const tabs = tabsFor(
    q === ""
      ? undefined
      : {
          all: count(byTab.all),
          navigate: count(byTab.navigate),
          actions: count(byTab.actions),
          search: count(byTab.search),
        },
  );

  const sections = byTab[tab];

  const notice: CommandMenuNotice | undefined =
    q !== "" && q.length < 3 && (tab === "all" || tab === "search")
      ? { text: "Type at least 3 characters to search data." }
      : q !== "" && sections.length === 0
        ? { text: `No results for “${q}”.` }
        : undefined;

  const close = () => {
    setVisible(false);
    setQuery("");
    setTab("all");
  };

  return (
    <StoryBlock
      title="CommandMenu"
      description="Press ⌘K (Ctrl K) or the button. Type “dupont”, “FR76” or “switch”; Tab switches type, Esc clears then closes."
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
