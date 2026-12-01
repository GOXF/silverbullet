// Minimal i18n for the client: one central dictionary per locale, a tiny
// `t()` lookup, and a locale switch. No i18n library: the whole mechanism
// is this file plus `locales/*.ts`.
//
// Keys are the English strings themselves, so English needs no dictionary:
// a missing translation falls back to the key (i.e. to English). A key
// containing `{name}` is interpolated with `t(key, { name })`.
// Chinese has no plural inflection, so no plural rules are needed for zh;
// plural-sensitive English stays in the source strings.
// Known limitation: the same English string in two places with different
// meanings shares one translation; if that ever matters, add a
// disambiguated key then (see the string inventory doc).
import { useEffect, useState } from "preact/hooks";
import { zh } from "./locales/zh.ts";

export type Locale = "zh-CN" | "en";

export const DEFAULT_LOCALE: Locale = "zh-CN";

export const SUPPORTED_LOCALES: { code: Locale; label: string }[] = [
  { code: "zh-CN", label: "中文" },
  { code: "en", label: "English" },
];

const dictionaries: Record<Locale, Record<string, string>> = {
  "zh-CN": zh,
  // English is the key itself, so no dictionary is needed for it.
  en: {},
};

let currentLocale: Locale = DEFAULT_LOCALE;
const listeners = new Set<(locale: Locale) => void>();

/** Coerces any value to a supported locale, defaulting to Chinese. */
export function resolveLocale(value: unknown): Locale {
  return value === "en" ? "en" : DEFAULT_LOCALE;
}

export function getLocale(): Locale {
  return currentLocale;
}

export function setLocale(locale: Locale): void {
  const resolved = resolveLocale(locale);
  if (resolved === currentLocale) return;
  currentLocale = resolved;
  for (const listener of listeners) listener(resolved);
}

/** Calls `listener` on every locale change; returns an unsubscribe function. */
export function onLocaleChange(listener: (locale: Locale) => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/**
 * Translates `key`, interpolating `{var}` placeholders. Falls back to the
 * English dictionary, then to the key itself (English).
 */
export function t(key: string, vars?: Record<string, string | number>): string {
  const translated =
    dictionaries[currentLocale][key] ?? dictionaries.en[key] ?? key;
  if (!vars) return translated;
  return translated.replace(/\{(\w+)\}/g, (_, name) =>
    vars[name] === undefined ? `{${name}}` : String(vars[name]),
  );
}

/** Re-renders the calling component when the locale changes. */
export function useLocale(): Locale {
  const [locale, setLocaleState] = useState(getLocale());
  useEffect(() => onLocaleChange(setLocaleState), []);
  return locale;
}
