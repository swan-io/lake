import { Box } from "@swan-io/lake/src/components/Box";
import { Cell, HeaderCell } from "@swan-io/lake/src/components/Cells";
import { EmptyView } from "@swan-io/lake/src/components/EmptyView";
import { LakeButton } from "@swan-io/lake/src/components/LakeButton";
import { InformationTooltip } from "@swan-io/lake/src/components/LakeTooltip";
import { ColumnConfig, PlainListView } from "@swan-io/lake/src/components/PlainListView";
import { Space } from "@swan-io/lake/src/components/Space";
import { Tag } from "@swan-io/lake/src/components/Tag";
import { Tile } from "@swan-io/lake/src/components/Tile";
import { backgroundColor } from "@swan-io/lake/src/constants/design";
import { ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { View } from "react-native";
import {
  FraudReportDateSort,
  removeDuplicateTransactions,
} from "../../utils/fraudReport/transactions";
import type { FraudReportTransaction } from "../../utils/fraudReport/types";
import { t } from "../../utils/i18n";
import {
  FraudReportFooter,
  FraudReportStepProps,
  useFraudReportSmallLayout,
} from "./FraudReportLayout";
import {
  formatTransactionAmount,
  formatTransactionDate,
  getLastRowStyle,
  getTransactionColumns,
  getTransactionSmallColumns,
  TransactionList,
  TransactionsTotals,
} from "./TransactionRows";

export type FraudReportTransactionPickerProps = {
  visible: boolean;
  selected: FraudReportTransaction[];
  onConfirm: (transactions: FraudReportTransaction[]) => void;
  onClose: () => void;
};

type Props = FraudReportStepProps<"transactions"> & {
  onPrevious: () => void;
  loading?: boolean;
  renderPicker: (props: FraudReportTransactionPickerProps) => ReactNode;
};

type ExtraInfo = {
  disabled: boolean;
  sort: FraudReportDateSort;
  onSortChange: (direction: FraudReportDateSort) => void;
  onRemove: (id: string) => void;
  setRemoveButton: (id: string, element: View | null) => void;
};

const removeColumn: ColumnConfig<FraudReportTransaction, ExtraInfo> = {
  id: "remove",
  width: 56,
  title: t("fraudReport.transactions.removeHelp"),
  renderTitle: ({ title }) => (
    <Cell align="center">
      <InformationTooltip
        text={title}
        focusable={true}
        placement="left"
        iconSize={18}
        width={192}
      />
    </Cell>
  ),
  renderCell: ({ item, extraInfo: { disabled, onRemove, setRemoveButton } }) => (
    <Cell align="right">
      <LakeButton
        ref={element => setRemoveButton(item.id, element)}
        mode="tertiary"
        size="small"
        color="negative"
        icon="subtract-circle-regular"
        disabled={disabled}
        ariaLabel={t("fraudReport.transactions.remove", {
          counterparty: item.counterparty,
          amount: formatTransactionAmount(item),
          date: formatTransactionDate(item),
        })}
        onPress={() => onRemove(item.id)}
      />
    </Cell>
  ),
};

const columns: ColumnConfig<FraudReportTransaction, ExtraInfo>[] = [
  ...getTransactionColumns<ExtraInfo>().map(
    (column): ColumnConfig<FraudReportTransaction, ExtraInfo> =>
      column.id === "date"
        ? {
            ...column,
            renderTitle: ({ title, extraInfo: { sort, onSortChange } }) => (
              <HeaderCell text={title} sort={sort} onPress={onSortChange} />
            ),
          }
        : column,
  ),
  removeColumn,
];

const smallColumns: ColumnConfig<FraudReportTransaction, ExtraInfo>[] = [
  ...getTransactionSmallColumns<ExtraInfo>(),
  removeColumn,
];

export const TransactionsStep = ({ values, onNext, onPrevious, loading, renderPicker }: Props) => {
  const small = useFraudReportSmallLayout();
  const [transactions, setTransactions] = useState(values.transactions);
  const [sort, setSort] = useState<FraudReportDateSort>("Desc");
  const [pickerVisible, setPickerVisible] = useState(false);
  const removeButtons = useRef(new Map<string, View>());
  const selectButtonRef = useRef<View>(null);
  const [focusAfterRemove, setFocusAfterRemove] = useState<{ id: string | null }>();

  useEffect(() => {
    if (focusAfterRemove !== undefined) {
      const element =
        focusAfterRemove.id === null
          ? selectButtonRef.current
          : removeButtons.current.get(focusAfterRemove.id);

      (element as unknown as HTMLElement | null | undefined)?.focus();
    }
  }, [focusAfterRemove]);

  const sortedTransactions = useMemo(
    () =>
      [...transactions].sort(
        (a, b) => (sort === "Asc" ? 1 : -1) * a.executionDate.localeCompare(b.executionDate),
      ),
    [transactions, sort],
  );

  const removeTransaction = (id: string) => {
    const index = sortedTransactions.findIndex(item => item.id === id);
    const next = sortedTransactions[index + 1] ?? sortedTransactions[index - 1];
    setFocusAfterRemove({ id: next?.id ?? null });
    setTransactions(transactions.filter(item => item.id !== id));
  };

  const empty = transactions.length === 0;

  const selectButton = (
    <LakeButton
      ref={selectButtonRef}
      size="small"
      grow={small}
      mode="secondary"
      icon="add-circle-regular"
      disabled={loading}
      onPress={() => setPickerVisible(true)}
    >
      {t("fraudReport.transactions.select")}
    </LakeButton>
  );

  return (
    <>
      <Tile
        title={t("fraudReport.transactions.title")}
        description={t("fraudReport.transactions.description")}
      >
        <Box direction={small ? "column" : "row"}>
          <TransactionsTotals transactions={transactions} />
        </Box>
      </Tile>

      <Space height={24} />

      <Tile
        title={
          <>
            {t("fraudReport.transactions.listTitle")}
            <Space width={8} />
            <Tag color={empty ? "negative" : "gray"}>{String(transactions.length)}</Tag>
          </>
        }
        headerEnd={small ? undefined : selectButton}
      >
        {empty ? (
          <EmptyView
            icon="lake-inbox-empty"
            borderedIcon={true}
            title={t("fraudReport.transactions.emptyTitle")}
            subtitle={small ? undefined : t("fraudReport.transactions.emptySubtitle")}
          />
        ) : (
          <TransactionList>
            <PlainListView
              data={sortedTransactions}
              keyExtractor={({ id }) => id}
              rowStyle={getLastRowStyle(sortedTransactions)}
              extraInfo={{
                disabled: loading === true,
                sort,
                onSortChange: setSort,
                onRemove: removeTransaction,
                setRemoveButton: (id, element) => {
                  if (element === null) {
                    removeButtons.current.delete(id);
                  } else {
                    removeButtons.current.set(id, element);
                  }
                },
              }}
              columns={columns}
              smallColumns={smallColumns}
              breakpoint={small ? Number.POSITIVE_INFINITY : 0}
              withoutScroll={true}
              headerHeight={48}
              rowHeight={small ? 72 : 56}
              groupHeaderHeight={48}
              headerBackgroundColor={backgroundColor.accented}
            />
          </TransactionList>
        )}

        {small ? (
          <>
            <Space height={24} />
            {selectButton}
          </>
        ) : null}
      </Tile>

      {renderPicker({
        visible: pickerVisible,
        selected: transactions,
        onConfirm: selected => {
          setTransactions(removeDuplicateTransactions(selected));
          setPickerVisible(false);
        },
        onClose: () => setPickerVisible(false),
      })}

      <FraudReportFooter
        onPrevious={onPrevious}
        onNext={() => onNext({ transactions })}
        loading={loading}
        nextDisabled={empty}
      />
    </>
  );
};
