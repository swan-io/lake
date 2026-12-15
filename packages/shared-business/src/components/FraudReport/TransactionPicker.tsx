import { Box } from "@swan-io/lake/src/components/Box";
import { Cell, CopyableTextCell, HeaderCell, TextCell } from "@swan-io/lake/src/components/Cells";
import { EmptyView } from "@swan-io/lake/src/components/EmptyView";
import { Fill } from "@swan-io/lake/src/components/Fill";
import { LakeAlert } from "@swan-io/lake/src/components/LakeAlert";
import { LakeButton } from "@swan-io/lake/src/components/LakeButton";
import { LakeCheckbox, LakeLabelledCheckbox } from "@swan-io/lake/src/components/LakeCheckbox";
import { LakeText } from "@swan-io/lake/src/components/LakeText";
import { ColumnConfig, PlainListView } from "@swan-io/lake/src/components/PlainListView";
import { Pressable } from "@swan-io/lake/src/components/Pressable";
import { ResponsiveContainer } from "@swan-io/lake/src/components/ResponsiveContainer";
import { Space } from "@swan-io/lake/src/components/Space";
import { Tag } from "@swan-io/lake/src/components/Tag";
import { colors, spacings } from "@swan-io/lake/src/constants/design";
import { windowSize } from "@swan-io/lake/src/utils/windowSize";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { LayoutChangeEvent, StyleSheet, View } from "react-native";
import { getTransactionsLimitMessage } from "../../utils/fraudReport/messages";
import {
  countPagesWithoutRows,
  FraudReportPickerRow,
  getPickerListHeight,
  getPickerListMinHeight,
  getPickerListRoom,
  getPickerTransactions,
  getSelectAllValue,
  MAX_PAGES_WITHOUT_ROWS,
  PickerPages,
  restartPickerPages,
  toggleAllTransactions,
  toggleTransaction,
} from "../../utils/fraudReport/picker";
import {
  FraudReportPickerFilters,
  hasPickerFilters,
  isSamePickerFilters,
  setPickerFilters,
} from "../../utils/fraudReport/pickerFilters";
import {
  FraudReportDateSort,
  getTransactionsOverLimit,
  MAX_TRANSACTIONS,
} from "../../utils/fraudReport/transactions";
import type { FraudReportTransaction } from "../../utils/fraudReport/types";
import { t } from "../../utils/i18n";
import { LakeModal } from "../LakeModal";
import { TransactionPickerFilters } from "./TransactionPickerFilters";
import {
  formatTransactionAmount,
  formatTransactionDate,
  getPaymentMethodLabel,
  TransactionsTotals,
} from "./TransactionRows";
import type { FraudReportTransactionPickerProps } from "./TransactionsStep";

const LOADING_ROWS = 5;
const HEADER_HEIGHT = 48;
const MAX_LIST_HEIGHT = 420;
// Below it the fixed columns leave no room for "Paid to".
const TABLE_BREAKPOINT = 800;

const styles = StyleSheet.create({
  checkbox: {
    padding: 4,
  },
  listRow: {
    paddingHorizontal: 0,
  },
  selectAll: {
    alignSelf: "flex-start",
    padding: 4,
    // In line with the rows' checkboxes: the cell's padding, the rows having none of their own.
    marginLeft: spacings[8],
  },
  confirm: {
    alignSelf: "stretch",
  },
  loadMore: {
    alignSelf: "center",
  },
});

type Props = FraudReportTransactionPickerProps & {
  rows: FraudReportPickerRow[];
  victimAccountMembershipId: string | undefined;
  loading?: boolean;
  // More rows can be loaded: `onEndReached` is then called when the end of the list is in
  // view, and again after each page while it still is. Never while `loading` is true, and after
  // a few pages in a row with no row for the victim, only when the user asks for more. Pass
  // `onEndReached` whenever `hasMore` is true, and make a second call for the same page harmless.
  hasMore?: boolean;
  onEndReached?: () => void;
  // Shows the filter bar. Called with every filter that is set, each time one changes (the
  // search after a pause in typing), and with none when the picker closes with some set: each
  // opening starts without filters. The app loads the matching rows and passes them as `rows`.
  onFiltersChange?: (filters: FraudReportPickerFilters) => void;
  onSortChange: (direction: FraudReportDateSort) => void;
  loadFailed?: boolean;
  onRetry?: () => void;
};

type ExtraInfo = {
  sort: FraudReportDateSort;
  onSortChange: (direction: FraudReportDateSort) => void;
  selection: FraudReportTransaction[];
  selectAllValue: boolean | "mixed";
  selectAllDisabled: boolean;
  onToggle: (transaction: FraudReportTransaction) => void;
  onToggleAll: () => void;
};

const CheckboxCell = ({
  value,
  label,
  disabled = false,
  onPress,
}: {
  value: boolean | "mixed";
  label: string;
  disabled?: boolean;
  onPress: () => void;
}) => (
  <Cell>
    <Pressable
      role="checkbox"
      aria-checked={value}
      aria-label={label}
      disabled={disabled}
      style={styles.checkbox}
      onPress={onPress}
    >
      <LakeCheckbox value={value} disabled={disabled} />
    </Pressable>
  </Cell>
);

const checkboxColumn: ColumnConfig<FraudReportTransaction, ExtraInfo> = {
  id: "checkbox",
  width: 40,
  title: t("fraudReport.picker.selectAll"),
  renderTitle: ({ title, extraInfo: { selectAllValue, selectAllDisabled, onToggleAll } }) => (
    <CheckboxCell
      value={selectAllValue}
      label={title}
      disabled={selectAllDisabled}
      onPress={onToggleAll}
    />
  ),
  renderCell: ({ item, extraInfo: { selection, onToggle } }) => (
    <CheckboxCell
      value={selection.some(({ id }) => id === item.id)}
      label={t("fraudReport.picker.selectTransaction", {
        counterparty: item.counterparty,
        amount: formatTransactionAmount(item),
        date: formatTransactionDate(item),
      })}
      onPress={() => onToggle(item)}
    />
  ),
};

const columns: ColumnConfig<FraudReportTransaction, ExtraInfo>[] = [
  checkboxColumn,
  {
    id: "date",
    width: 112,
    title: t("fraudReport.transactions.date"),
    renderTitle: ({ title, extraInfo: { sort, onSortChange } }) => (
      <HeaderCell text={title} sort={sort} onPress={onSortChange} />
    ),
    renderCell: ({ item }) => <TextCell text={formatTransactionDate(item)} />,
  },
  {
    id: "counterparty",
    width: "grow",
    title: t("fraudReport.transactions.paidTo"),
    renderTitle: ({ title }) => <HeaderCell text={title} />,
    renderCell: ({ item }) => <TextCell text={item.counterparty} />,
  },
  {
    id: "amount",
    width: 112,
    title: t("fraudReport.transactions.amount"),
    renderTitle: ({ title }) => <HeaderCell text={title} />,
    renderCell: ({ item }) => <TextCell text={formatTransactionAmount(item)} />,
  },
  {
    id: "paymentMethod",
    width: 228,
    title: t("fraudReport.transactions.paymentMethod"),
    renderTitle: ({ title }) => <HeaderCell text={title} />,
    renderCell: ({ item }) => (
      <Cell>
        <Tag color="gray">{getPaymentMethodLabel(item.type)}</Tag>
      </Cell>
    ),
  },
  {
    id: "transactionId",
    width: 192,
    title: t("fraudReport.transactions.transactionId"),
    renderTitle: ({ title }) => <HeaderCell text={title} />,
    renderCell: ({ item }) => (
      <CopyableTextCell
        text={item.id}
        copyWording={t("copyButton.copyTooltip")}
        copiedWording={t("copyButton.copiedTooltip")}
      />
    ),
  },
];

const smallColumns: ColumnConfig<FraudReportTransaction, ExtraInfo>[] = [
  checkboxColumn,
  {
    id: "summary",
    width: "grow",
    title: "",
    renderTitle: () => null,
    renderCell: ({ item }) => (
      <Cell direction="column">
        <LakeText numberOfLines={1} color={colors.gray[700]}>
          {item.counterparty}
        </LakeText>

        <LakeText variant="medium" color={colors.gray[900]}>
          {formatTransactionAmount(item)}
        </LakeText>
      </Cell>
    ),
  },
  {
    id: "date",
    width: 124,
    title: "",
    renderTitle: () => null,
    renderCell: ({ item }) => (
      <TextCell align="right" color={colors.gray[700]} text={formatTransactionDate(item)} />
    ),
  },
];

type ContentProps = Pick<
  Props,
  | "rows"
  | "victimAccountMembershipId"
  | "loading"
  | "hasMore"
  | "onEndReached"
  | "loadFailed"
  | "onRetry"
> & {
  large: boolean;
  modalLarge: boolean;
  filters: FraudReportPickerFilters;
  onFiltersPatch?: (patch: FraudReportPickerFilters) => void;
  sort: FraudReportDateSort;
  onSortChange: (direction: FraudReportDateSort) => void;
  selection: FraudReportTransaction[];
  onSelectionChange: (selection: FraudReportTransaction[]) => void;
  onConfirm: () => void;
};

const TransactionPickerContent = ({
  rows,
  victimAccountMembershipId,
  selection,
  loading = false,
  hasMore = false,
  loadFailed = false,
  large,
  modalLarge,
  filters,
  onFiltersPatch,
  sort,
  onSortChange,
  onEndReached,
  onRetry,
  onSelectionChange,
  onConfirm,
}: ContentProps) => {
  const listed = useMemo(
    () => getPickerTransactions(rows, victimAccountMembershipId),
    [rows, victimAccountMembershipId],
  );
  const shown = loadFailed ? [] : listed;
  const errorRef = useRef<View>(null);
  const listRef = useRef<View>(null);
  const previousLoad = useRef({ loading, loadFailed });

  useEffect(() => {
    const previous = previousLoad.current;
    previousLoad.current = { loading, loadFailed };

    if (
      !(previous.loadFailed || loadFailed) ||
      (previous.loading === loading && previous.loadFailed === loadFailed)
    ) {
      return;
    }

    const list = listRef.current as unknown as HTMLElement | null;
    const table = list?.querySelector<HTMLElement>('[role="table"]');
    const active = document.activeElement;
    const focusFellToPage = active == null || active === document.body;

    if (!focusFellToPage && (active !== table || loading)) {
      return;
    }

    const target = loadFailed && !loading ? errorRef.current : table;
    (target as unknown as HTMLElement | null | undefined)?.focus();
  }, [loading, loadFailed]);

  const [pages, setPages] = useState<PickerPages>({
    rowCount: rows.length,
    listedCount: listed.length,
    withoutRows: 0,
    restarted: false,
  });

  // Other filters or another order bring another list: its pages are counted from the start.
  const [countedList, setCountedList] = useState({ filters, sort });
  const base =
    filters === countedList.filters && sort === countedList.sort
      ? pages
      : restartPickerPages(pages);

  // The user asked for more after a pause: the page it brings starts the count again.
  const [requested, setRequested] = useState(false);
  // The end of a load tells that another list arrived, even with as many rows as the one before.
  const [wasLoading, setWasLoading] = useState(loading);
  const loaded = wasLoading && !loading && !loadFailed;
  const counted = countPagesWithoutRows(base, rows.length, listed.length, loaded);
  const currentPages = counted !== base && requested ? { ...counted, withoutRows: 0 } : counted;

  if (loading !== wasLoading) {
    setWasLoading(loading);
  }

  if (currentPages !== pages) {
    setPages(currentPages);
    setCountedList({ filters, sort });
    setRequested(false);
  }

  // After a few pages with no row for this victim, the user decides whether to keep looking.
  const paused = hasMore && !loading && currentPages.withoutRows >= MAX_PAGES_WITHOUT_ROWS;
  const requesting = requested && hasMore;

  // The whole selection counts, with the transactions that aren't listed.
  const overLimit = getTransactionsOverLimit(selection.length);

  const rowHeight = large ? 56 : 72;
  // A loaded page can hold no row for this victim: more pages may, so it isn't empty yet.
  const waiting =
    !loadFailed && (loading || requesting || (hasMore && listed.length === 0 && !paused));

  // The list scrolls inside the modal. Without rows it keeps its loading rows' height while the
  // window has room, so the empty state doesn't resize the modal; the load error takes one row more.
  const headerHeight = large ? HEADER_HEIGHT : 0;
  const rowsHeight =
    headerHeight +
    (shown.length === 0
      ? LOADING_ROWS + (loadFailed ? 1 : 0)
      : shown.length + (waiting ? LOADING_ROWS : 0)) *
      rowHeight;

  // The heights of everything the picker shows around the list, and of the load error, measured
  // once laid out.
  const [aroundList, setAroundList] = useState<number>();
  const [loadErrorHeight, setLoadErrorHeight] = useState<number>();

  const minHeight = getPickerListMinHeight({
    headerHeight,
    rowHeight,
    rowsHeight,
    loadFailed,
    loadErrorHeight,
  });

  // Re-renders the list only when its height changes, not on each resize event.
  const listHeight = useSyncExternalStore(windowSize.subscribe, () =>
    getPickerListHeight({
      rowsHeight,
      room: getPickerListRoom({ windowHeight: windowSize.get().height, modalLarge, aroundList }),
      minHeight,
      maxHeight: MAX_LIST_HEIGHT,
    }),
  );

  const onLayout = ({ nativeEvent: { layout } }: LayoutChangeEvent) => {
    const list = listRef.current as unknown as HTMLElement | null;

    if (list != null) {
      setAroundList(layout.height - list.offsetHeight);
    }
  };

  const selectAllValue = getSelectAllValue(selection, shown);
  const selectAllDisabled = shown.length === 0;
  const toggleAll = () => onSelectionChange(toggleAllTransactions(selection, shown));

  // The list asks for the next page when its end comes into view, once per callback. A new
  // callback after each page makes it ask again while the end is still in view, which happens
  // when a page holds few rows for this victim, or none.
  // biome-ignore lint/correctness/useExhaustiveDependencies(rows.length): see above
  const askForMore = useCallback(() => onEndReached?.(), [onEndReached, rows.length]);

  const loadMore = () => {
    setRequested(true);
    onEndReached?.();
  };

  return (
    <View onLayout={onLayout}>
      <LakeText variant="smallRegular" color={colors.gray[700]}>
        {t("fraudReport.picker.description", { max: MAX_TRANSACTIONS })}
      </LakeText>

      <Space height={24} />

      {onFiltersPatch == null ? null : (
        <>
          <TransactionPickerFilters filters={filters} large={large} onChange={onFiltersPatch} />
          <Space height={24} />
        </>
      )}

      {large ? null : (
        <>
          {/* The compact rows have no header, so "select all" comes above them. */}
          <View style={styles.selectAll}>
            <LakeLabelledCheckbox
              value={selectAllValue}
              disabled={selectAllDisabled}
              label={t("fraudReport.picker.selectAll")}
              onValueChange={toggleAll}
            />
          </View>

          <Space height={8} />
        </>
      )}

      <View ref={listRef} style={{ height: listHeight }}>
        <PlainListView
          data={shown}
          keyExtractor={({ id }) => id}
          extraInfo={{
            sort,
            onSortChange,
            selection,
            selectAllValue,
            selectAllDisabled,
            onToggle: transaction => onSelectionChange(toggleTransaction(selection, transaction)),
            onToggleAll: toggleAll,
          }}
          columns={columns}
          smallColumns={smallColumns}
          headerStyle={styles.listRow}
          rowStyle={() => styles.listRow}
          // The picker already measured its width: the list follows it.
          breakpoint={large ? 0 : Number.POSITIVE_INFINITY}
          headerHeight={HEADER_HEIGHT}
          rowHeight={rowHeight}
          // PlainListView counts one group header in its scroll height, even without groups.
          groupHeaderHeight={0}
          loading={{ isLoading: waiting, count: LOADING_ROWS }}
          keepHeaderWhenEmpty={true}
          renderEmptyList={() =>
            loadFailed ? (
              <View
                ref={errorRef}
                role="alert"
                tabIndex={-1}
                onLayout={({ nativeEvent: { layout } }) => setLoadErrorHeight(layout.height)}
              >
                <EmptyView
                  icon="lake-inbox-empty"
                  borderedIcon={true}
                  title={t("fraudReport.picker.loadErrorTitle")}
                  subtitle={t("fraudReport.picker.loadError")}
                >
                  {onRetry == null ? null : (
                    <>
                      <Space height={16} />

                      <LakeButton
                        mode="secondary"
                        size="small"
                        loading={loading}
                        ariaLabel={loading ? t("fraudReport.picker.tryAgain") : undefined}
                        onPress={onRetry}
                      >
                        {t("fraudReport.picker.tryAgain")}
                      </LakeButton>
                    </>
                  )}
                </EmptyView>
              </View>
            ) : (
              <EmptyView
                icon="lake-inbox-empty"
                borderedIcon={true}
                title={t(
                  paused
                    ? "fraudReport.picker.noneYetTitle"
                    : hasPickerFilters(filters)
                      ? "fraudReport.picker.noMatchTitle"
                      : "fraudReport.picker.emptyTitle",
                )}
              />
            )
          }
          onEndReached={hasMore && !loading && !paused && !loadFailed ? askForMore : undefined}
        />
      </View>

      {paused && !requesting && !loadFailed ? (
        <>
          <Space height={16} />

          <LakeButton mode="secondary" size="small" style={styles.loadMore} onPress={loadMore}>
            {t("fraudReport.picker.loadMore")}
          </LakeButton>
        </>
      ) : null}

      <Space height={24} />

      {overLimit > 0 ? (
        <>
          {/* Announced when it shows: it is below the list, away from the ticked row. */}
          <View role="alert">
            <LakeAlert
              variant="error"
              title={getTransactionsLimitMessage({ toRemove: overLimit })}
            />
          </View>

          <Space height={24} />
        </>
      ) : null}

      <Box direction={large ? "row" : "column"} alignItems={large ? "center" : "stretch"}>
        <TransactionsTotals transactions={selection} overLimit={overLimit > 0} />
        <Fill minWidth={24} />
        {large ? null : <Space height={24} />}

        <LakeButton
          color="current"
          size={large ? "small" : "large"}
          style={large ? undefined : styles.confirm}
          disabled={overLimit > 0 || selection.length === 0}
          onPress={onConfirm}
        >
          {t("fraudReport.picker.confirm")}
        </LakeButton>
      </Box>
    </View>
  );
};

const NO_FILTERS: FraudReportPickerFilters = {};

export const TransactionPicker = ({
  visible,
  selected,
  onConfirm,
  onClose,
  onFiltersChange,
  onSortChange,
  ...props
}: Props) => {
  const [selection, setSelection] = useState(selected);
  const [wasVisible, setWasVisible] = useState(visible);
  const [filters, setFilters] = useState(NO_FILTERS);
  const [sort, setSort] = useState<FraudReportDateSort>("Desc");
  const [openCount, setOpenCount] = useState(0);

  const listedCount = useMemo(
    () => getPickerTransactions(props.rows, props.victimAccountMembershipId).length,
    [props.rows, props.victimAccountMembershipId],
  );

  // Each opening starts from the step's selection: what was ticked before a close is dropped.
  if (visible !== wasVisible) {
    setWasVisible(visible);

    if (visible) {
      setSelection(selected);
      setFilters(NO_FILTERS);
      setSort("Desc");
      setOpenCount(openCount + 1);
    }
  }

  // A search can come after the close, while the modal fades out with the content of its last
  // render: only a ref tells it that the picker is closed.
  const open = useRef(visible);

  useEffect(() => {
    open.current = visible;
  }, [visible]);

  const changeFilters = (next: FraudReportPickerFilters) => {
    if (!isSamePickerFilters(filters, next)) {
      setFilters(next);
      onFiltersChange?.(next);
    }
  };

  const changeSort = (next: FraudReportDateSort) => {
    if (next !== sort) {
      setSort(next);
      onSortChange(next);
    }
  };

  // The app goes back to the rows without filters, ready for the next opening.
  const leave = (callback: () => void) => {
    changeFilters(NO_FILTERS);
    changeSort("Desc");
    callback();
  };

  return (
    <LakeModal
      visible={visible}
      title={t("fraudReport.picker.title")}
      titleEnd={listedCount > 0 ? <Tag color="gray">{String(listedCount)}</Tag> : undefined}
      maxWidth={915}
      onPressClose={() => leave(onClose)}
    >
      {({ large: modalLarge }) => (
        // The table needs more room than the modal's own breakpoint gives it.
        <ResponsiveContainer breakpoint={TABLE_BREAKPOINT}>
          {({ large }) => (
            <TransactionPickerContent
              {...props}
              // Each opening starts again: the text typed in the filter bar and the count of
              // pages without rows go.
              key={openCount}
              large={large}
              modalLarge={modalLarge}
              filters={filters}
              onFiltersPatch={
                onFiltersChange == null
                  ? undefined
                  : patch => {
                      if (open.current) {
                        changeFilters(setPickerFilters(filters, patch));
                      }
                    }
              }
              sort={sort}
              onSortChange={changeSort}
              selection={selection}
              onSelectionChange={setSelection}
              onConfirm={() => leave(() => onConfirm(selection))}
            />
          )}
        </ResponsiveContainer>
      )}
    </LakeModal>
  );
};
