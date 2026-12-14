import type { PublicShopProduct } from "../../shop/types/shop.types.js";

/** Title, meta description and Google Product data for a live product page. */
export type ProductPageSeo = {
  title: string;
  description: string;
  schema: Record<string, unknown>;
};

function rupees(paise: number): string {
  return (paise / 100).toFixed(2);
}

export function productPageSeo(product: PublicShopProduct, shopName: string, pageUrl: string): ProductPageSeo {
  const title = product.seoTitle || `${product.name} | ${shopName}`;
  const description =
    product.seoDescription || product.description?.trim() || `${product.name} from ${shopName}. Order online today.`;

  const prices = product.variants.map((variant) => variant.pricePaise).filter((paise) => paise > 0);
  const inStock = product.variants.some((variant) => variant.quantity > 0);
  const images = [
    ...product.images.map((image) => image.url),
    ...product.variants.flatMap((variant) => variant.images.map((image) => image.url)),
  ].filter((url, index, all) => url && all.indexOf(url) === index);

  const availability = inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock";
  const low = prices.length ? Math.min(...prices) : 0;
  const high = prices.length ? Math.max(...prices) : 0;
  const offers =
    prices.length === 0
      ? undefined
      : low === high
        ? { "@type": "Offer", url: pageUrl, priceCurrency: "INR", price: rupees(low), availability }
        : {
            "@type": "AggregateOffer",
            url: pageUrl,
            priceCurrency: "INR",
            lowPrice: rupees(low),
            highPrice: rupees(high),
            offerCount: prices.length,
            availability,
          };

  return {
    title,
    description,
    schema: {
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.name,
      description,
      url: pageUrl,
      ...(images.length ? { image: images.slice(0, 8) } : {}),
      ...(product.categoryName ? { category: product.categoryName } : {}),
      brand: { "@type": "Brand", name: shopName },
      ...(offers ? { offers } : {}),
    },
  };
}
