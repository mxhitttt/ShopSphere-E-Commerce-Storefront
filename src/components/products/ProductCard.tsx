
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
    <article className="group overflow-hidden rounded-xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative overflow-hidden bg-[#F7F5F0]">
        <Link to={`/product/${product.id}`}>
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
          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md transition hover:bg-[#16264C] hover:text-white"
        >
          <Heart
            size={19}
            className={
              isWishlisted ? "fill-red-500 text-red-500" : ""
            }
          />
        </button>

        <span className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1 text-xs font-medium text-[#16264C]">
          {product.category}
        </span>
      </div>

      <div className="p-4">
        <Link to={`/product/${product.id}`}>
          <h3 className="truncate text-base font-semibold text-[#16264C] transition-colors hover:text-[#F58A1F]">
            {product.name}
          </h3>
        </Link>

        <div className="mt-2 flex items-center gap-1 text-sm text-gray-500">
          <Star size={15} className="fill-[#F58A1F] text-[#F58A1F]" />
          <span>{product.rating}</span>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2">
          <span className="text-lg font-bold text-[#16264C]">
            ₹{product.price.toLocaleString("en-IN")}
          </span>

          <button
            type="button"
            onClick={() => onAddToCart(product)}
            className="flex items-center gap-2 rounded-lg bg-[#16264C] px-3 py-2 text-sm font-medium text-white transition hover:bg-[#F58A1F]"
          >
            <ShoppingBag size={16} />
            Add
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
