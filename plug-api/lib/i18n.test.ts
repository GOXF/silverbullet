// @vitest-environment happy-dom
import { h, render } from "preact";
import { act } from "preact/test-utils";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import {
  getLocale,
  onLocaleChange,
  resolveLocale,
  setLocale,
  t,
  useLocale,
} from "./i18n.ts";

beforeEach(() => setLocale("zh-CN"));
afterEach(() => {
  setLocale("zh-CN");
  render(null, document.body);
  document.body.replaceChildren();
});

test("t() looks up the Chinese dictionary, default locale is Chinese", () => {
  expect(getLocale()).toBe("zh-CN");
  expect(t("Configuration")).toBe("设置");
  expect(t("Key bindings")).toBe("按键绑定");
});

test("t() falls back to the key itself (English) when untranslated", () => {
  expect(t("Not translated yet")).toBe("Not translated yet");
});

test("t() interpolates {var} placeholders, unknown ones stay as-is", () => {
  expect(t("Hello {name}", { name: "Caleb" })).toBe("Hello Caleb");
  expect(t("{count} items", { count: 3 })).toBe("3 items");
  expect(t("Hello {name}", {})).toBe("Hello {name}");
});

test("setLocale switches the dictionary, getLocale reports it", () => {
  setLocale("en");
  expect(getLocale()).toBe("en");
  expect(t("Configuration")).toBe("Configuration");
  setLocale("zh-CN");
  expect(t("Configuration")).toBe("设置");
});

test("resolveLocale coerces anything else to Chinese", () => {
  expect(resolveLocale("en")).toBe("en");
  expect(resolveLocale("zh-CN")).toBe("zh-CN");
  expect(resolveLocale("fr")).toBe("zh-CN");
  expect(resolveLocale(undefined)).toBe("zh-CN");
  expect(resolveLocale(null)).toBe("zh-CN");
});

test("onLocaleChange notifies on change only, unsubscribe stops it", () => {
  const listener = vi.fn();
  const off = onLocaleChange(listener);
  setLocale("en");
  expect(listener).toHaveBeenCalledTimes(1);
  expect(listener).toHaveBeenCalledWith("en");
  setLocale("en");
  expect(listener).toHaveBeenCalledTimes(1);
  off();
  setLocale("zh-CN");
  expect(listener).toHaveBeenCalledTimes(1);
});

test("useLocale re-renders the component when the locale changes", async () => {
  function Label() {
    useLocale();
    return h("span", null, t("Configuration"));
  }
  await act(() => render(h(Label, null), document.body));
  expect(document.body.textContent).toBe("设置");
  await act(() => setLocale("en"));
  expect(document.body.textContent).toBe("Configuration");
  await act(() => setLocale("zh-CN"));
  expect(document.body.textContent).toBe("设置");
});
