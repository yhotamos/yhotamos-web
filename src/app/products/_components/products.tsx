"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { CategoryFilter } from "@/components/ui/category-filter";
import type { Product } from "@/types/product";
import { PageHero } from "@/components/layout/page-hero";

import { ProductBrowser } from "@/components/products/product-browser";

export { ProductPage };

function ProductPageInner({ items, categories, categoryCounts }: { items?: Product[]; categories: string[]; categoryCounts: Record<string, number> }) {
  const searchParams = useSearchParams();
  const selectedCategories = searchParams.getAll("category");

  const updateURL = (params: URLSearchParams) => {
    window.history.replaceState(null, "", `/products?${decodeURIComponent(params.toString())}`);
  };

  const handleCategory = (key: string) => {
    let newCategories = [...selectedCategories];
    if (selectedCategories.includes(key)) {
      newCategories = selectedCategories.filter((c) => c !== key);
    } else {
      newCategories.push(key);
    }

    const params = new URLSearchParams();
    newCategories.forEach((c) => params.append("category", c));
    if (newCategories.length === 0) {
      params.delete("category");
    }

    updateURL(params);
  };

  return (
    <div className="max-w-full my-3">
      <PageHero className="mb-6" title="Products" description="開発したツールやWEBサービスなどをまとめています．" />

      <div className="flex flex-col gap-5">
        <CategoryFilter heading="カテゴリから絞り込む" categories={categories} selectedCategories={selectedCategories} onCategoryClick={handleCategory} counts={categoryCounts} />
        <ProductBrowser items={items} categories={selectedCategories} />
      </div>
    </div>
  );
}

function ProductPage(props: Parameters<typeof ProductPageInner>[0]) {
  return (
    <Suspense fallback={null}>
      <ProductPageInner {...props} />
    </Suspense>
  );
}
