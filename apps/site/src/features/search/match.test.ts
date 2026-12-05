import { expect, test } from "bun:test";
import { matchSearchDocuments } from "./match";
import type { SearchDocument } from "./types";

function doc(title: string, fields: Partial<SearchDocument> = {}): SearchDocument {
  return {
    title,
    url: "/docs",
    description: "",
    category: "guide",
    headings: [],
    searchText: "",
    ...fields,
  };
}

const button = doc("Button 按钮", {
  url: "/docs/components/button",
  description: "控件的常用样式与操作",
  headings: ["键盘交互", "Appearance"],
  searchText: "使用主题颜色与玻璃材质",
});
const select = doc("Select 选择器", { headings: ["键盘交互"] });

test("matches Chinese substrings across headings and prose", () => {
  expect(matchSearchDocuments([select, button], "键盘 材质")).toEqual([button]);
});

test("matches English case-insensitively and supports punctuation in slugs", () => {
  const presets = doc("Command presets", { url: "/en/docs/tool-presets" });
  expect(matchSearchDocuments([presets], "TOOL-Presets")).toEqual([presets]);
});

test("requires every token in a mixed-language query", () => {
  expect(matchSearchDocuments([select, button], "button 键盘")).toEqual([button]);
  expect(matchSearchDocuments([select, button], "button键盘")).toEqual([button]);
  expect(matchSearchDocuments([select, button], "button 选择器")).toEqual([]);
});

test("returns no results for empty queries", () => {
  expect(matchSearchDocuments([button], "")).toEqual([]);
  expect(matchSearchDocuments([button], "   ")).toEqual([]);
});

test("ranks exact title, title prefix, slug, heading, description, then prose", () => {
  const ranked = [
    doc("Button"),
    doc("Button group"),
    doc("Control", { url: "/docs/components/button" }),
    doc("Guide", { headings: ["Button setup"] }),
    doc("Installation", { description: "Add a Button" }),
    doc("Overview", { searchText: "Use a button to proceed." }),
  ];
  const reversed = [...ranked].reverse();
  expect(matchSearchDocuments(reversed, "button")).toEqual(ranked);
  expect(matchSearchDocuments(reversed, "button", 2)).toEqual(ranked.slice(0, 2));
});
