import type { Metadata } from "next";
import { unstable_cache } from "next/cache";
import { ProductBrowser } from "@/components/products/product-browser";
import { getProductItems } from "@/lib/googleSheets";
import { getEmbedOptions, type EmbedSearchParams } from "./options";

export const metadata: Metadata = {
  title: "Products Embed",
  robots: { index: false, follow: false },
  other: { "responsive-embedded-sizing": "allow-origins=* chrome-extension:" },
};

// 色や表示条件が異なる埋め込みでも、プロダクトの取得結果は共有する
const getEmbedProducts = unstable_cache(getProductItems, ["embed-products"], { revalidate: 60 });

export default async function ProductsEmbed({ searchParams }: { searchParams: Promise<EmbedSearchParams> }) {
  const options = getEmbedOptions(await searchParams);
  const items = await getEmbedProducts();

  return (
    <>
      <style>{`body:has([data-products-embed]) { min-height: 0; background-color: ${options.themeStyle.backgroundColor}; }`}</style>
      <main data-products-embed className="text-sm" style={options.themeStyle}>
        <h1 className="sr-only">Products</h1>
        <ProductBrowser items={items} {...options} linkTarget="_blank" emptyMessage="該当するプロダクトはありません" responsiveSizing />
      </main>
    </>
  );
}
