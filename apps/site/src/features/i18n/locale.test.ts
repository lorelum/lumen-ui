import { expect, test } from "bun:test";
import { detectLocaleFromPath, localePath, switchLocalePath } from "./locale";

test("detects only a leading en path segment", () => {
  for (const path of ["/en", "/en/", "/en/docs/components/button"]) {
    expect(detectLocaleFromPath(path)).toBe("en");
  }
  for (const path of ["/", "/docs/en", "/english", "/en-US"]) {
    expect(detectLocaleFromPath(path)).toBe("zh");
  }
});

test("builds default and English routes", () => {
  for (const path of ["/", "/docs", "/lumen"]) {
    expect(localePath("zh", path)).toBe(path);
    expect(localePath("en", path)).toBe(path === "/" ? "/en" : `/en${path}`);
  }
});

test("switches locale without losing the document path, query, or fragment", () => {
  expect(switchLocalePath("/en", "zh")).toBe("/");
  expect(switchLocalePath("/", "en")).toBe("/en");
  expect(switchLocalePath("/en/docs/components/button", "en")).toBe("/en/docs/components/button");
  expect(switchLocalePath("/docs/components/button?mode=dark#props", "en")).toBe(
    "/en/docs/components/button?mode=dark#props",
  );
  expect(switchLocalePath("/en?mode=dark#example", "zh")).toBe("/?mode=dark#example");
});
