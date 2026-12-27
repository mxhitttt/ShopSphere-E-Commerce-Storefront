
import ProductCard from "./ProductCard";
import type { Product } from "../../data/products";

interface ProductGridProps {
  products: Product[];
  wishlistIds: number[];
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (id: number) => void;
  loading?: boolean;
}

function ProductGrid({
  products,
  wishlistIds,
  onAddToCart,
  onToggleWishlist,
  loading = false,
}: ProductGridProps) {
  if (loading) {
    return (
      <div className="grid w-full grid-cols-2 items-start gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5 xl:grid-cols-5">
        {Array.from({ length: 10 }).map((_, index) => (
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
    );
  }

  if (products.length === 0) {
    return (
      <div className="flex min-h-[240px] flex-col items-center justify-center rounded-xl border border-[#E9D6B1] bg-white px-4 py-12 text-center">
        <h3 className="text-lg font-semibold text-[#16264C] sm:text-xl">
          No products found
        </h3>
        <p className="mt-2 max-w-sm text-sm leading-6 text-[#16264C]/65">
          Try exploring other products or changing your search.
        </p>
      </div>
    );
  }

  return (
    <div className="grid w-full grid-cols-2 items-start gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5 xl:grid-cols-5">
      {products.map((product, index) => (
        <div key={product.id} className="min-w-0 self-start">
          <ProductCard
            product={product}
            isWishlisted={wishlistIds.includes(product.id)}
            onAddToCart={onAddToCart}
            onToggleWishlist={onToggleWishlist}
            priority={index < 4}
          />
        </div>
      ))}
    </div>
  );
}

export default ProductGrid;
