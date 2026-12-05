export type SearchCategory = "component" | "pro" | "theme" | "extension" | "guide";

export interface SearchDocument {
  url: string;
  title: string;
  description: string;
  category: SearchCategory;
  headings: string[];
  searchText: string;
}
