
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
      <div className="grid w-full min-w-0 grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            className="min-w-0 animate-pulse overflow-hidden rounded-xl border border-gray-200 bg-white"
          >
            <div className="aspect-square bg-gray-200" />

            <div className="space-y-3 p-3 sm:p-4">
              <div className="h-4 w-3/4 rounded bg-gray-200" />
              <div className="h-4 w-1/2 rounded bg-gray-200" />
              <div className="h-9 w-full rounded bg-gray-200" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="flex min-h-[240px] w-full min-w-0 flex-col items-center justify-center px-4 py-12 text-center">
        <h3 className="text-lg font-semibold text-[#16264C] sm:text-xl">
          No products found
        </h3>

        <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
          Try exploring other products.
        </p>
      </div>
    );
  }

  return (
    <div className="grid w-full min-w-0 grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
      {products.map((product) => (
        <div key={product.id} className="min-w-0">
          <ProductCard
            product={product}
            isWishlisted={wishlistIds.includes(product.id)}
            onAddToCart={onAddToCart}
            onToggleWishlist={onToggleWishlist}
          />
        </div>
      ))}
    </div>
  );
}

export default ProductGrid;
