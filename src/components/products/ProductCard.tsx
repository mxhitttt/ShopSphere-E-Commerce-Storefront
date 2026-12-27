
import { Heart, ShoppingBag, Star } from "lucide-react";
import { Link } from "react-router-dom";
import type { Product } from "../../data/products";

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (id: number) => void;
  priority?: boolean;
}

function ProductCard({
  product,
  isWishlisted,
  onAddToCart,
  onToggleWishlist,
  priority = false,
}: ProductCardProps) {
  return (
    <article className="group flex h-auto min-w-0 flex-col overflow-hidden rounded-xl border border-[#E9D6B1] bg-white transition-shadow duration-200 hover:shadow-lg hover:shadow-[#16264C]/10">
      <div className="relative bg-[#E9D6B1]/40">
        <Link
          to={`/product/${product.id}`}
          className="flex aspect-square w-full items-center justify-center overflow-hidden p-3 sm:p-4"
          aria-label={`View ${product.name}`}
        >
          <img
            src={product.image}
            alt={product.name}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            decoding="async"
            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        <button
          type="button"
          onClick={() => onToggleWishlist(product.id)}
          aria-label={
            isWishlisted ? "Remove from wishlist" : "Add to wishlist"
          }
          aria-pressed={isWishlisted}
          className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full border border-[#E9D6B1] bg-white text-[#16264C] shadow-sm transition-colors hover:border-[#F58A1F] hover:bg-[#F58A1F]"
        >
          <Heart
            size={17}
            className={isWishlisted ? "fill-[#F58A1F] text-[#F58A1F]" : ""}
          />
        </button>

        <span className="absolute bottom-2 left-2 max-w-[calc(100%-16px)] truncate rounded-md bg-[#16264C] px-2.5 py-1 text-[10px] font-semibold text-white sm:text-xs">
          {product.category}
        </span>
      </div>

      <div className="flex min-w-0 flex-col gap-2 p-3 sm:p-4">
        <Link to={`/product/${product.id}`} className="min-w-0">
          <h3
            title={product.name}
            className="line-clamp-2 min-h-[2.5rem] text-sm font-medium leading-5 text-[#16264C] transition-colors group-hover:text-[#F58A1F] sm:text-base"
          >
            {product.name}
          </h3>
        </Link>

        {product.rating > 0 && (
          <div className="flex items-center gap-1 text-xs text-[#16264C]/75 sm:text-sm">
            <Star
              size={14}
              className="shrink-0 fill-[#F58A1F] text-[#F58A1F]"
            />
            <span>{product.rating}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="text-lg font-bold text-[#16264C] sm:text-xl">
            ₹{product.price.toLocaleString("en-IN")}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onAddToCart(product)}
          className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#F58A1F] px-3 py-2.5 text-xs font-semibold text-[#16264C] transition-colors hover:bg-[#16264C] hover:text-white sm:text-sm"
        >
          <ShoppingBag size={16} />
          Add to Cart
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
