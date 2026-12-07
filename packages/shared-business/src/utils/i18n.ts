import { BadStatusError } from "@bloodyowl/request";
import { createIntl, createIntlCache } from "@formatjs/intl";
import { isNullish } from "@swan-io/lake/src/utils/nullish";
import { getRifmProps, RifmProps } from "@swan-io/lake/src/utils/rifm";
import dayjs from "dayjs";
import dayjsLocaleDE from "dayjs/locale/de";
import dayjsLocaleEN from "dayjs/locale/en";
import dayjsLocaleES from "dayjs/locale/es";
import dayjsLocaleFI from "dayjs/locale/fi";
import dayjsLocaleFR from "dayjs/locale/fr";
import dayjsLocaleIT from "dayjs/locale/it";
import dayjsLocaleNL from "dayjs/locale/nl";
import dayjsLocalePT from "dayjs/locale/pt";
import customParseFormat from "dayjs/plugin/customParseFormat";
import localizedFormat from "dayjs/plugin/localizedFormat";
import relativeTime from "dayjs/plugin/relativeTime";
import timezone from "dayjs/plugin/timezone";
import utc from "dayjs/plugin/utc";
import { cloneElement, isValidElement, ReactElement, ReactNode } from "react";
import { match, P } from "ts-pattern";
import translationDE from "../locales/de.json";
import translationEN from "../locales/en.json";
import translationES from "../locales/es.json";
import translationFI from "../locales/fi.json";
import translationFR from "../locales/fr.json";
import translationIT from "../locales/it.json";
import translationNL from "../locales/nl.json";
import translationPT from "../locales/pt.json";
import { getLanguagesHelpers, LANGUAGE_FALLBACK } from "./languages";

export type DateFormat = "DD/MM/YYYY" | "MM/DD/YYYY";

// https://day.js.org/docs/en/plugin/plugin
dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.extend(customParseFormat);
dayjs.extend(relativeTime);
dayjs.extend(localizedFormat);

const supportedLanguages = ["en", "es", "de", "fr", "it", "nl", "pt", "fi"] as const;
export type SupportedLanguage = (typeof supportedLanguages)[number];

type TranslationParams = Record<string, string | number>;
export type TranslationKey = keyof typeof translationEN;

type Locale = {
  language: SupportedLanguage;
  translations: Record<string, string>;
  dayjsLocale: ILocale;
  dateFormat: DateFormat;
  datePlaceholder: string;
  timeFormat: string;
  timePlaceholder: string;
};

const locales: Record<SupportedLanguage, () => Locale> = {
  en: () => ({
    language: "en",
    translations: translationEN,
    dayjsLocale: dayjsLocaleEN,
    dateFormat: "DD/MM/YYYY",
    datePlaceholder: "DD/MM/YYYY",
    timeFormat: "HH:mm:ss",
    timePlaceholder: "HH:mm:ss",
  }),
  de: () => ({
    language: "de",
    translations: translationDE,
    dayjsLocale: dayjsLocaleDE,
    dateFormat: "DD/MM/YYYY",
    datePlaceholder: "DD/MM/YYYY",
    timeFormat: "HH:mm:ss",
    timePlaceholder: "HH:mm:ss",
  }),
  fr: () => ({
    language: "fr",
    translations: translationFR,
    dayjsLocale: dayjsLocaleFR,
    dateFormat: "DD/MM/YYYY",
    datePlaceholder: "JJ/MM/AAAA",
    timeFormat: "HH:mm:ss",
    timePlaceholder: "HH:mm:ss",
  }),
  it: () => ({
    language: "it",
    translations: translationIT,
    dayjsLocale: dayjsLocaleIT,
    dateFormat: "DD/MM/YYYY",
    datePlaceholder: "DD/MM/YYYY",
    timeFormat: "HH:mm:ss",
    timePlaceholder: "HH:mm:ss",
  }),
  nl: () => ({
    language: "nl",
    translations: translationNL,
    dayjsLocale: dayjsLocaleNL,
    dateFormat: "DD/MM/YYYY",
    datePlaceholder: "DD/MM/YYYY",
    timeFormat: "HH:mm:ss",
    timePlaceholder: "HH:mm:ss",
  }),
  es: () => ({
    language: "es",
    translations: translationES,
    dayjsLocale: dayjsLocaleES,
    dateFormat: "DD/MM/YYYY",
    datePlaceholder: "DD/MM/YYYY",
    timeFormat: "HH:mm:ss",
    timePlaceholder: "HH:mm:ss",
  }),
  pt: () => ({
    language: "pt",
    translations: translationPT,
    dayjsLocale: dayjsLocalePT,
    dateFormat: "DD/MM/YYYY",
    datePlaceholder: "DD/MM/YYYY",
    timeFormat: "HH:mm:ss",
    timePlaceholder: "HH:mm:ss",
  }),
  fi: () => ({
    language: "fi",
    translations: translationFI,
    dayjsLocale: dayjsLocaleFI,
    dateFormat: "DD/MM/YYYY",
    datePlaceholder: "DD/MM/YYYY",
    timeFormat: "HH:mm:ss",
    timePlaceholder: "HH:mm:ss",
  }),
};

const { getBestLocale } = getLanguagesHelpers(supportedLanguages);
export const locale = getBestLocale(locales);

const intl = createIntl(
  {
    defaultLocale: LANGUAGE_FALLBACK,
    fallbackOnEmptyString: false,
    locale: locale.language,
    messages: locale.translations,
  },
  createIntlCache(),
);

// Hook to get the default intl or a specific language intl instance
const useIntl = (language?: SupportedLanguage) => {
  if (isNullish(language)) {
    return intl;
  }

  const localeData = locales[language]();
  return createIntl(
    {
      defaultLocale: LANGUAGE_FALLBACK,
      fallbackOnEmptyString: false,
      locale: localeData.language,
      messages: localeData.translations,
    },
    createIntlCache(),
  );
};

export const t = (key: TranslationKey, params?: TranslationParams) =>
  intl.formatMessage({ id: key, defaultMessage: translationEN[key] }, params).toString();

// Return translation helper for a specific language
export const useTranslation = (language?: SupportedLanguage) => {
  const intlInstance = useIntl(language);
  return (key: TranslationKey, params?: TranslationParams) =>
    intlInstance.formatMessage({ id: key, defaultMessage: translationEN[key] }, params).toString();
};

export const formatCurrencyIso = (value: number, currency: string) =>
  `${intl.formatNumber(value, { style: "decimal", minimumFractionDigits: 2 })} ${currency}`;

export const formatCurrencySymbol = (value: number, currency: string) =>
  intl.formatNumber(value, {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  });

export const formatNestedMessage = (
  key: TranslationKey,
  params: Record<string, string | number | ReactElement | ((children: ReactNode) => ReactNode)>,
) => {
  const result = intl.formatMessage(
    { id: key, defaultMessage: translationEN[key] },
    // @ts-expect-error
    params,
  );

  const resultArray: (string | ReactElement)[] = typeof result === "string" ? [result] : result;

  return resultArray.map((item, index) =>
    isValidElement(item) ? cloneElement(item, { key: `t-${key}-${index}` }) : item,
  );
};

export const rifmDateProps: RifmProps = getRifmProps({
  accept: "numeric",
  charMap: { 2: "/", 4: "/" },
  maxLength: 8,
});

const translationKeys = Object.keys(translationEN);

export const isTranslationKey = (value: unknown): value is TranslationKey =>
  typeof value === "string" && translationKeys.includes(value as TranslationKey);

export const translateError = (error: unknown) => {
  const key = match(error)
    .returnType<string>()
    .with({ __typename: P.select(P.string) }, __typename => `rejection.${__typename}`)
    .with(P.string, __typename => `rejection.${__typename}`)
    .with(P.instanceOf(BadStatusError), ({ status }) => `error.network.${status}`)
    .with(P.instanceOf(Error), ({ message }) => `rejection.${message}`)
    .otherwise(() => "error.generic");

  return t(isTranslationKey(key) ? key : "error.generic");
};

export const getRejectionReasonLabel = (reasonCode: string) => {
  const key = `common.rejectionReason.${reasonCode}`;
  return t(isTranslationKey(key) ? key : "common.rejectionReason.Other");
};
