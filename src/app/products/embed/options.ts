import type { CSSProperties } from "react";
import { productViewOptions, productSortOptions } from "@/config/product-display";

export type EmbedSearchParams = Record<string, string | string[] | undefined>;

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function color(value: string | undefined, fallback: string) {
  const hex = value?.replace(/^#/, "");
  if (hex && /^(?:[a-f0-9]{3}|[a-f0-9]{6})$/i.test(hex)) return `#${hex}`;
  return fallback;
}

export function getEmbedOptions(params: EmbedSearchParams) {
  const background = color(first(params.bg), "#ffffff");
  const foreground = color(first(params.color), "#171717");
  let fontSize = Number(first(params.fontSize));
  if (!Number.isFinite(fontSize) || fontSize <= 0) fontSize = 14;
  fontSize = Math.min(24, Math.max(10, fontSize));
  const baseFontSize = `${fontSize / 16}rem`;
  const view = first(params.view);
  const sort = first(params.sort);
  const initialSort = productSortOptions.find((option) => option.queryValue === sort)?.value ?? productSortOptions[0].value;
  const initialView = productViewOptions.find((option) => option.value === view)?.value ?? productViewOptions[0].value;
  const rawLimit = first(params.limit);
  let limit: number | undefined;
  if (rawLimit && /^\d+$/.test(rawLimit)) limit = Math.min(100, Math.max(1, Number(rawLimit)));
  const categories = [params.tag ?? []].flat().map((tag) => tag.trim()).filter(Boolean);
  const muted = `color-mix(in srgb, ${foreground} 65%, ${background})`;
  const surface = `color-mix(in srgb, ${foreground} 8%, ${background})`;
  const border = `color-mix(in srgb, ${foreground} 20%, ${background})`;
  const themeStyle: CSSProperties & Record<`--${string}`, string> = {
    backgroundColor: background,
    color: foreground,
    fontSize: baseFontSize,
    "--text-xs": `calc(${baseFontSize} * 12 / 14)`,
    "--text-sm": baseFontSize,
    "--text-base": `calc(${baseFontSize} * 16 / 14)`,
    "--text-lg": `calc(${baseFontSize} * 18 / 14)`,
    "--text-xl": `calc(${baseFontSize} * 20 / 14)`,
    "--spacing": `max(0.1875rem, calc(${baseFontSize} / 4))`,
    "--background": background,
    "--foreground": foreground,
    "--card": background,
    "--card-foreground": foreground,
    "--popover": background,
    "--popover-foreground": foreground,
    "--secondary": surface,
    "--secondary-foreground": foreground,
    "--muted": surface,
    "--muted-foreground": muted,
    "--accent": surface,
    "--accent-foreground": foreground,
    "--input": border,
    "--border": border,
    "--ring": foreground,
  };
  return { categories, initialView, initialSort, limit, themeStyle };
}
