
import { Heart, ShoppingBag, Star } from "lucide-react";
import { Link } from "react-router-dom";
import type { Product } from "../../data/products";

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (id: number) => void;
}

function ProductCard({
  product,
  isWishlisted,
  onAddToCart,
  onToggleWishlist,
}: ProductCardProps) {
  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition-all duration-300 hover:shadow-xl sm:hover:-translate-y-1">
      <div className="relative min-w-0 overflow-hidden bg-[#F7F5F0]">
        <Link
          to={`/product/${product.id}`}
          className="block overflow-hidden"
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        <button
          type="button"
          onClick={() => onToggleWishlist(product.id)}
          aria-label={
            isWishlisted ? "Remove from wishlist" : "Add to wishlist"
          }
          aria-pressed={isWishlisted}
          className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-md transition-colors hover:bg-[#16264C] hover:text-white sm:right-3 sm:top-3 sm:h-10 sm:w-10"
        >
          <Heart
            size={18}
            className={
              isWishlisted ? "fill-red-500 text-red-500" : ""
            }
          />
        </button>

        <span className="absolute bottom-2 left-2 max-w-[calc(100%-16px)] truncate rounded-full bg-white px-2.5 py-1 text-[10px] font-medium text-[#16264C] sm:bottom-3 sm:left-3 sm:px-3 sm:text-xs">
          {product.category}
        </span>
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-3 sm:p-4">
        <Link to={`/product/${product.id}`} className="min-w-0">
          <h3
            title={product.name}
            className="truncate text-sm font-semibold text-[#16264C] transition-colors hover:text-[#F58A1F] sm:text-base"
          >
            {product.name}
          </h3>
        </Link>

        <div className="mt-2 flex items-center gap-1 text-xs text-gray-500 sm:text-sm">
          <Star
            size={14}
            className="shrink-0 fill-[#F58A1F] text-[#F58A1F]"
          />
          <span>{product.rating}</span>
        </div>

        <div className="mt-auto flex min-w-0 flex-col items-stretch gap-2 pt-3 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
          <span className="min-w-0 break-words text-base font-bold text-[#16264C] sm:text-lg">
            ₹{product.price.toLocaleString("en-IN")}
          </span>

          <button
            type="button"
            onClick={() => onAddToCart(product)}
            className="inline-flex min-w-0 items-center justify-center gap-1.5 rounded-lg bg-[#16264C] px-2.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#F58A1F] sm:px-3 sm:text-sm"
          >
            <ShoppingBag size={15} className="shrink-0" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
