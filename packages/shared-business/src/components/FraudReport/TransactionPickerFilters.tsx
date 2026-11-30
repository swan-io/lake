import { Box } from "@swan-io/lake/src/components/Box";
import { Icon } from "@swan-io/lake/src/components/Icon";
import { LakeButton } from "@swan-io/lake/src/components/LakeButton";
import { LakeCheckbox } from "@swan-io/lake/src/components/LakeCheckbox";
import { LakeText } from "@swan-io/lake/src/components/LakeText";
import { LakeTextInput } from "@swan-io/lake/src/components/LakeTextInput";
import { Popover } from "@swan-io/lake/src/components/Popover";
import { Pressable } from "@swan-io/lake/src/components/Pressable";
import { Space } from "@swan-io/lake/src/components/Space";
import { colors, radii, spacings } from "@swan-io/lake/src/constants/design";
import { useDebounce } from "@swan-io/lake/src/hooks/useDebounce";
import dayjs from "dayjs";
import { Ref, useCallback, useEffect, useId, useRef, useState } from "react";
import { StyleSheet, View } from "react-native";
import { match } from "ts-pattern";
import {
  FraudReportDateFilterError,
  FraudReportPickerFilters,
  PICKER_DATE_FORMAT,
  parseAmountFilter,
  pickerFilterTypes,
  togglePickerFilterType,
  validateFromDate,
  validateToDate,
} from "../../utils/fraudReport/pickerFilters";
import type { FraudReportTransactionType } from "../../utils/fraudReport/types";
import { locale, t } from "../../utils/i18n";
import { DatePickerDate, DatePickerModal } from "../DatePicker";
import { getPaymentMethodLabel } from "./TransactionRows";

const SEARCH_DEBOUNCE = 500;
const SEARCH_WIDTH = 350;
const SEARCH_MIN_WIDTH = 200;

const styles = StyleSheet.create({
  largeBar: {
    gap: 16,
  },
  smallBar: {
    gap: 12,
  },
  chips: {
    gap: 8,
  },
  chip: {
    alignItems: "center",
    borderColor: colors.gray[200],
    borderRadius: radii[8],
    borderStyle: "dashed",
    borderWidth: 1,
    flexDirection: "row",
    height: 28,
    overflow: "hidden",
  },
  chipWithValue: {
    borderStyle: "solid",
  },
  chipClear: {
    paddingLeft: spacings[8],
    paddingRight: spacings[4],
    paddingVertical: spacings[4],
  },
  chipButton: {
    alignItems: "center",
    alignSelf: "stretch",
    flexDirection: "row",
    gap: 2,
    paddingHorizontal: spacings[8],
    transitionDuration: "150ms",
    transitionProperty: "background-color",
  },
  chipButtonWithValue: {
    paddingLeft: 0,
  },
  chipButtonHovered: {
    backgroundColor: colors.gray[50],
  },
  chipButtonPressed: {
    backgroundColor: colors.gray[100],
  },
  chipSeparator: {
    backgroundColor: colors.gray[100],
    height: 16,
    marginHorizontal: spacings[8],
    width: 1,
  },
  chipValue: {
    maxWidth: 150,
  },
  popover: {
    padding: spacings[20],
  },
  list: {
    minWidth: 200,
    paddingVertical: spacings[12],
  },
  listItem: {
    alignItems: "center",
    flexDirection: "row",
    height: spacings[32],
    paddingHorizontal: spacings[20],
    transitionDuration: "150ms",
    transitionProperty: "background-color",
  },
  listItemHovered: {
    backgroundColor: colors.gray[50],
  },
  search: {
    // The search takes the room the chips leave, between its two widths: the chips wrap only
    // once it is at its smallest.
    flexBasis: SEARCH_MIN_WIDTH,
    flexGrow: 1,
    flexShrink: 0,
    marginLeft: "auto",
    maxWidth: SEARCH_WIDTH,
  },
  searchClear: {
    borderRadius: radii[4],
    padding: spacings[8],
  },
});

type ChipProps = {
  // Where the filter's popover is anchored.
  ref?: Ref<View>;
  label: string;
  value: string | undefined;
  expanded: boolean;
  popoverId?: string;
  onPress: () => void;
  onClear: () => void;
};

const FilterChip = ({ ref, label, value, expanded, popoverId, onPress, onClear }: ChipProps) => {
  const hasValue = value != null;
  const buttonRef = useRef<View>(null);

  return (
    <View ref={ref} style={[styles.chip, hasValue && styles.chipWithValue]}>
      {hasValue ? (
        <Pressable
          role="button"
          aria-label={t("fraudReport.picker.filters.clear", { filter: label })}
          style={styles.chipClear}
          onPress={() => {
            // The clear button goes away: the focus stays on the chip.
            buttonRef.current?.focus();
            onClear();
          }}
        >
          <Icon name="dismiss-circle-regular" size={16} color={colors.gray[600]} />
        </Pressable>
      ) : null}

      <Pressable
        ref={buttonRef}
        role="button"
        aria-haspopup="dialog"
        aria-expanded={expanded}
        aria-controls={expanded ? popoverId : undefined}
        style={({ hovered, pressed }) => [
          styles.chipButton,
          hasValue && styles.chipButtonWithValue,
          hovered && styles.chipButtonHovered,
          pressed && styles.chipButtonPressed,
        ]}
        onPress={onPress}
      >
        {hasValue ? null : <Icon name="add-circle-regular" size={16} color={colors.gray[600]} />}

        <LakeText variant="smallMedium" color={colors.gray[700]} userSelect="none">
          {label}
        </LakeText>

        {hasValue ? (
          <>
            <View style={styles.chipSeparator} />

            <LakeText
              variant="smallMedium"
              color={colors.current[600]}
              numberOfLines={1}
              userSelect="none"
              style={styles.chipValue}
            >
              {value}
            </LakeText>
          </>
        ) : null}
      </Pressable>
    </View>
  );
};

type FilterProps<Value> = {
  label: string;
  value: Value | undefined;
  visible: boolean;
  onChange: (value: Value | undefined) => void;
  onOpen: () => void;
  onClose: () => void;
};

const toDisplayDate = (date: string) =>
  dayjs.utc(date, PICKER_DATE_FORMAT, true).format(locale.dateFormat);

// An invalid date stays invalid, so the validator rejects it.
const fromDisplayDate = (date: string) => {
  const parsed = dayjs.utc(date, locale.dateFormat, true);
  return parsed.isValid() ? parsed.format(PICKER_DATE_FORMAT) : "";
};

const fromPickerDate = ({ year, month, day }: DatePickerDate) =>
  dayjs.utc().year(year).month(month).date(day).format(PICKER_DATE_FORMAT);

const getDateError = (error: FraudReportDateFilterError | undefined) =>
  match(error)
    .with("InvalidDate", () => t("validation.invalidDate"))
    .with("StartAfterEnd", () => t("fraudReport.picker.filters.startAfterEnd"))
    .with(undefined, () => undefined)
    .exhaustive();

const DateFilter = ({
  label,
  value,
  visible,
  validate,
  onChange,
  onOpen,
  onClose,
}: FilterProps<string> & {
  validate: (date: string) => FraudReportDateFilterError | undefined;
}) => {
  const displayed = value == null ? undefined : toDisplayDate(value);

  return (
    <>
      <FilterChip
        label={label}
        value={displayed}
        expanded={visible}
        onPress={onOpen}
        onClear={() => onChange(undefined)}
      />

      <DatePickerModal
        // Its input keeps the last date it was given: a cleared filter starts empty again.
        key={displayed ?? ""}
        visible={visible}
        format={locale.dateFormat}
        firstWeekDay="monday"
        label={label}
        cancelLabel={t("common.cancel")}
        confirmLabel={t("fraudReport.picker.filters.apply")}
        value={displayed}
        isSelectable={date => validate(fromPickerDate(date)) == null}
        // Applying an empty date changes nothing.
        validate={date => (date === "" ? undefined : getDateError(validate(fromDisplayDate(date))))}
        onChange={date => onChange(fromDisplayDate(date))}
        onDismiss={onClose}
      />
    </>
  );
};

const AmountFilter = ({
  label,
  value,
  visible,
  onChange,
  onOpen,
  onClose,
}: FilterProps<string>) => {
  const ref = useRef<View>(null);
  const popoverId = useId();
  const [text, setText] = useState(value ?? "");
  const [invalid, setInvalid] = useState(false);

  const open = () => {
    setText(value ?? "");
    setInvalid(false);
    onOpen();
  };

  const submit = () => {
    const parsed = parseAmountFilter(text);

    if ("error" in parsed) {
      return setInvalid(true);
    }

    onChange(parsed.amount);
    onClose();
  };

  return (
    <>
      <FilterChip
        ref={ref}
        label={label}
        value={value}
        expanded={visible}
        popoverId={popoverId}
        onPress={open}
        onClear={() => onChange(undefined)}
      />

      <Popover
        id={popoverId}
        label={label}
        placement="left"
        referenceRef={ref}
        visible={visible}
        onDismiss={onClose}
      >
        <View style={styles.popover}>
          <LakeTextInput
            aria-label={label}
            placeholder={label}
            inputMode="decimal"
            value={text}
            error={invalid ? t("fraudReport.picker.filters.invalidAmount") : undefined}
            onChangeText={value => {
              setText(value);
              setInvalid(false);
            }}
            onSubmitEditing={submit}
          />

          <Space height={8} />

          <LakeButton color="current" size="small" onPress={submit}>
            {t("fraudReport.picker.filters.apply")}
          </LakeButton>
        </View>
      </Popover>
    </>
  );
};

const TypesFilter = ({
  label,
  value,
  visible,
  onChange,
  onOpen,
  onClose,
}: FilterProps<FraudReportTransactionType[]>) => {
  const ref = useRef<View>(null);
  const popoverId = useId();
  const selected = value ?? [];

  return (
    <>
      <FilterChip
        ref={ref}
        label={label}
        value={selected.length === 0 ? undefined : selected.map(getPaymentMethodLabel).join(", ")}
        expanded={visible}
        popoverId={popoverId}
        onPress={onOpen}
        onClear={() => onChange(undefined)}
      />

      <Popover
        id={popoverId}
        label={label}
        placement="left"
        referenceRef={ref}
        visible={visible}
        onDismiss={onClose}
      >
        <View role="group" aria-label={label} style={styles.list}>
          {pickerFilterTypes.map(type => {
            const checked = selected.includes(type);

            return (
              <Pressable
                key={type}
                role="checkbox"
                aria-checked={checked}
                style={({ hovered }) => [styles.listItem, hovered && styles.listItemHovered]}
                onPress={() => onChange(togglePickerFilterType(selected, type))}
              >
                <LakeCheckbox value={checked} />
                <Space width={12} />

                <LakeText variant="smallRegular" color={colors.gray[900]} userSelect="none">
                  {getPaymentMethodLabel(type)}
                </LakeText>
              </Pressable>
            );
          })}
        </View>
      </Popover>
    </>
  );
};

const SearchFilter = ({
  initialValue,
  large,
  onChange,
}: {
  initialValue: string;
  large: boolean;
  onChange: (search: string) => void;
}) => {
  const [text, setText] = useState(initialValue);
  const cancel = useRef<() => void>(undefined);
  // A search comes late: it has to reach the callback of the latest render, which holds the
  // filters changed in the meantime.
  const latestOnChange = useRef(onChange);

  useEffect(() => {
    latestOnChange.current = onChange;
  });

  const debounced = useDebounce(
    useCallback((value: string) => latestOnChange.current(value), []),
    SEARCH_DEBOUNCE,
  );

  // A search still waiting when the picker closes is dropped.
  useEffect(() => () => cancel.current?.(), []);

  const change = (value: string) => {
    setText(value);
    cancel.current = debounced(value);
  };

  const clear = () => {
    cancel.current?.();
    setText("");
    onChange("");
  };

  return (
    <View style={large ? styles.search : undefined}>
      <LakeTextInput
        aria-label={t("fraudReport.picker.search")}
        placeholder={t("fraudReport.picker.search")}
        icon="search-filled"
        inputMode="search"
        hideErrors={true}
        value={text}
        onChangeText={change}
        renderEnd={() =>
          text === "" ? null : (
            <Pressable
              role="button"
              aria-label={t("fraudReport.picker.clearSearch")}
              style={styles.searchClear}
              onPress={clear}
            >
              <Icon name="dismiss-filled" size={12} color={colors.gray[600]} />
            </Pressable>
          )
        }
      />
    </View>
  );
};

type Filter = "fromDate" | "toDate" | "amount" | "types";

type Props = {
  filters: FraudReportPickerFilters;
  large: boolean;
  // Gets the filters that change. One that is cleared comes as `undefined`.
  onChange: (patch: FraudReportPickerFilters) => void;
};

export const TransactionPickerFilters = ({ filters, large, onChange }: Props) => {
  const [open, setOpen] = useState<Filter>();
  const close = () => setOpen(undefined);

  const chips = (
    <Box direction="row" wrap="wrap" alignItems="center" shrink={1} style={styles.chips}>
      <DateFilter
        label={t("fraudReport.picker.filters.startDate")}
        value={filters.fromDate}
        visible={open === "fromDate"}
        validate={date => validateFromDate(date, filters.toDate)}
        onChange={fromDate => onChange({ fromDate })}
        onOpen={() => setOpen("fromDate")}
        onClose={close}
      />

      <DateFilter
        label={t("fraudReport.picker.filters.endDate")}
        value={filters.toDate}
        visible={open === "toDate"}
        validate={date => validateToDate(date, filters.fromDate)}
        onChange={toDate => onChange({ toDate })}
        onOpen={() => setOpen("toDate")}
        onClose={close}
      />

      <AmountFilter
        label={t("fraudReport.transactions.amount")}
        value={filters.amount}
        visible={open === "amount"}
        onChange={amount => onChange({ amount })}
        onOpen={() => setOpen("amount")}
        onClose={close}
      />

      <TypesFilter
        label={t("fraudReport.transactions.paymentMethod")}
        value={filters.types}
        visible={open === "types"}
        onChange={types => onChange({ types })}
        onOpen={() => setOpen("types")}
        onClose={close}
      />
    </Box>
  );

  const search = (
    <SearchFilter
      initialValue={filters.search ?? ""}
      large={large}
      onChange={value => onChange({ search: value })}
    />
  );

  // One tree and one order for both layouts, the search placed by the direction alone: the
  // picker measures its width after its first render, and a search being typed must keep its
  // text and its focus through the change of layout. The cost: on a small screen the search
  // shows first but comes after the chips for the keyboard and screen readers.
  return (
    <Box
      direction={large ? "row" : "columnReverse"}
      alignItems={large ? "center" : "stretch"}
      style={large ? styles.largeBar : styles.smallBar}
    >
      {chips}
      {search}
    </Box>
  );
};
