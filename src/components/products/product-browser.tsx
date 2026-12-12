"use client";

import React, { useLayoutEffect, useState, useSyncExternalStore, type CSSProperties } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import type { Product } from "@/types/product";
import { ProductGrid } from "@/components/layout/product";
import { filterProducts } from "@/utils/filterProducts";
import { ProductRows, ProductThumbnails, ProductTable } from "./views";
import { ChevronDown } from "lucide-react";
import { productViewOptions, productSortOptions, type ProductView, type ProductSort } from "@/config/product-display";
import { cn } from "@/lib/utils";

const subscribeToHydration = () => () => undefined;

export function ProductBrowser({ items, className, categories, initialView = "simple", initialSort = "sort-popular", limit, linkTarget, themeStyle, emptyMessage, responsiveSizing = false }: {
  items?: Product[];
  className?: string;
  categories?: string[];
  initialView?: ProductView;
  initialSort?: ProductSort;
  limit?: number;
  linkTarget?: "_blank";
  themeStyle?: CSSProperties;
  emptyMessage?: string;
  responsiveSizing?: boolean;
}) {
  const [view, setView] = useState<ProductView>(initialView);
  const [sort, setSort] = useState<ProductSort>(initialSort);
  // iOS Chromeが初期HTMLの隠しselectに属性を追加するため，Selectはhydration後に描画する
  const hasHydrated = useSyncExternalStore(subscribeToHydration, () => true, () => false);

  const filteredItems = filterProducts({ items, categories, sort });
  const visibleItems = filteredItems.slice(0, limit);
  const selectedView = productViewOptions.find((option) => option.value === view) ?? productViewOptions[0];
  useLayoutEffect(() => {
    if (!responsiveSizing || window.self === window.top) return;
    if ("requestResize" in window && typeof window.requestResize === "function") {
      try {
        window.requestResize();
      } catch (error) {
        // file://など、サイズ共有が許可されない埋め込み元では従来表示を維持する
        if (!(error instanceof DOMException && error.name === "NotAllowedError")) throw error;
      }
    }
  }, [responsiveSizing, view, sort, visibleItems.length, hasHydrated]);
  let sortStyles = {
    text: "text-gray-500",
    button: "hover:text-black dark:hover:text-white",
    active: "text-black underline dark:text-white",
  };
  if (themeStyle) {
    sortStyles = { text: "text-muted-foreground", button: "hover:text-foreground", active: "text-foreground underline" };
  }

  return (
    <div className={cn(className)} style={themeStyle}>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        {/* 件数表示 */}
        <h2 className="text-lg font-semibold ms-3">{visibleItems.length}件{visibleItems.length < filteredItems.length && <span className="ml-2 text-xs font-normal text-muted-foreground">全{filteredItems.length}件</span>}</h2>
        <div className="flex flex-wrap items-center gap-3 justify-end">
          {/* 並べ替えオプション */}
          <div className={cn("flex items-center gap-2 text-sm", sortStyles.text)}>
            {productSortOptions.map(({ value, label }, index) => (
              <React.Fragment key={value}>
                <button id={value} className={cn("cursor-pointer", sortStyles.button, sort === value && sortStyles.active)} onClick={() => setSort(value)}>
                  {label}
                </button>
                {index < productSortOptions.length - 1 && <span>|</span>}
              </React.Fragment>
            ))}
          </div>
          {/* 表示オプション */}
          {!hasHydrated && (
            <Button type="button" variant="outline" disabled className="h-9 gap-2 bg-transparent px-3 py-2 text-muted-foreground" aria-label="表示形式" title={selectedView.label}>
              <FontAwesomeIcon icon={selectedView.icon} />
              <ChevronDown className="size-4 opacity-50" />
            </Button>
          )}
          {hasHydrated && (
            <Select value={view} onValueChange={(value) => setView(value as ProductView)}>
              <SelectTrigger className="cursor-pointer justify-center" aria-label="表示形式" title={selectedView.label}>
                <SelectValue>
                  <FontAwesomeIcon icon={selectedView.icon} />
                  <span className="sr-only">{selectedView.label}</span>
                </SelectValue>
              </SelectTrigger>
              <SelectContent style={themeStyle}>
                {productViewOptions.map(({ value, label, icon }) => (
                  <SelectItem key={value} className="cursor-pointer" value={value}>
                    <FontAwesomeIcon icon={icon} />
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </div>
      </div>

      {filteredItems.length === 0 && emptyMessage && <p className="px-3 py-8 text-sm text-muted-foreground">{emptyMessage}</p>}
      {view === "grid" && <ProductGrid items={visibleItems} linkTarget={linkTarget} />}
      {view === "table" && <ProductTable items={visibleItems} linkTarget={linkTarget} />}
      {view === "simple" && <ProductRows items={visibleItems} linkTarget={linkTarget} />}
      {view === "thumbnail" && <ProductThumbnails items={visibleItems} linkTarget={linkTarget} />}
    </div>
  );
}
