
import { useMemo } from "react";
import ProductCard from "./ProductCard";
import type { Product } from "../../data/products";

interface ProductGridProps {
  products: Product[];
  wishlistIds: number[];
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (id: number) => void;
  loading?: boolean;
  priorityCount?: number;
}

const SKELETON_ITEMS = Array.from({ length: 10 }, (_, index) => index);

function ProductGrid({
  products,
  wishlistIds,
  onAddToCart,
  onToggleWishlist,
  loading = false,
  priorityCount = 2,
}: ProductGridProps) {
  const wishlistSet = useMemo(() => new Set(wishlistIds), [wishlistIds]);

  if (loading) {
    return (
      <section aria-label="Products" aria-busy="true" className="w-full">
        <p className="sr-only" role="status" aria-live="polite">
          Loading products. Please wait.
        </p>

        <div
          aria-hidden="true"
          className="grid w-full grid-cols-2 items-start gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5 xl:grid-cols-5"
        >
          {SKELETON_ITEMS.map((index) => (
            <div
              key={index}
              className="min-w-0 overflow-hidden rounded-xl border border-[#E9D6B1] bg-white"
            >
              <div className="aspect-square animate-pulse bg-[#E9D6B1]/50" />

              <div className="space-y-3 p-3 sm:p-4">
                <div className="h-3 w-1/3 animate-pulse rounded bg-[#E9D6B1]" />
                <div className="h-4 w-full animate-pulse rounded bg-[#E9D6B1]" />
                <div className="h-4 w-2/3 animate-pulse rounded bg-[#E9D6B1]" />
                <div className="h-5 w-1/2 animate-pulse rounded bg-[#E9D6B1]" />
                <div className="h-9 w-full animate-pulse rounded-lg bg-[#F58A1F]/40" />
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (products.length === 0) {
    return (
      <section
        aria-label="Product results"
        className="flex min-h-[240px] flex-col items-center justify-center rounded-xl border border-[#E9D6B1] bg-white px-4 py-12 text-center"
      >
        <h2 className="text-lg font-semibold text-[#16264C] sm:text-xl">
          No products found
        </h2>

        <p className="mt-2 max-w-sm text-sm leading-6 text-[#16264C]">
          Try exploring other products or changing your search.
        </p>
      </section>
    );
  }

  return (
    <div
      className="grid w-full grid-cols-2 items-start gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5 xl:grid-cols-5"
      role="list"
      aria-label={`Products, ${products.length} items`}
    >
      {products.map((product, index) => (
        <div key={product.id} role="listitem" className="min-w-0 self-start">
          <ProductCard
            product={product}
            isWishlisted={wishlistSet.has(product.id)}
            onAddToCart={onAddToCart}
            onToggleWishlist={onToggleWishlist}
            priority={index < priorityCount}
          />
        </div>
      ))}
    </div>
  );
}

export default ProductGrid;
