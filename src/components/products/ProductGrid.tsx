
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
      <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            className="animate-pulse overflow-hidden rounded-xl bg-gray-100"
          >
            <div className="aspect-square bg-gray-200" />
            <div className="space-y-3 p-4">
              <div className="h-4 w-3/4 rounded bg-gray-200" />
              <div className="h-4 w-1/2 rounded bg-gray-200" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="py-16 text-center">
        <h3 className="text-xl font-semibold text-[#16264C]">
          No products found
        </h3>
        <p className="mt-2 text-gray-500">
          Try exploring other products.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isWishlisted={wishlistIds.includes(product.id)}
          onAddToCart={onAddToCart}
          onToggleWishlist={onToggleWishlist}
        />
      ))}
    </div>
  );
}

export default ProductGrid;
