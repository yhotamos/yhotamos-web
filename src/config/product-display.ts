import { faTable, faGrip, faAlignLeft, faImage } from "@fortawesome/free-solid-svg-icons";

export const productViewOptions = [
  { value: "simple", label: "シンプル", icon: faAlignLeft },
  { value: "thumbnail", label: "サムネイル", icon: faImage },
  { value: "grid", label: "グリッド", icon: faGrip },
  { value: "table", label: "テーブル", icon: faTable },
] as const;

export const productSortOptions = [
  { value: "sort-popular", queryValue: "popular", label: "人気順" },
  { value: "sort-new", queryValue: "new", label: "新着順" },
  { value: "sort-update", queryValue: "updated", label: "更新順" },
] as const;

export type ProductView = (typeof productViewOptions)[number]["value"];
export type ProductSort = (typeof productSortOptions)[number]["value"];
