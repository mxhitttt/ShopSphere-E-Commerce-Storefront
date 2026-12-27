
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Star,
} from "lucide-react";

import { products } from "../data/products";
import { useShop } from "../context/ShopContext";

function ProductDetails() {
  const { id } = useParams();
  const product = products.find((item) => item.id === Number(id));

  const [quantity, setQuantity] = useState(1);

  const { addToCart, wishlistIds, toggleWishlist } = useShop();

  if (!product) {
    return (
      <section className="grid min-h-[60vh] w-full min-w-0 place-items-center px-4 py-12 text-center">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Product Not Found
          </h1>

          <p className="mt-3 text-sm leading-6 text-gray-500 sm:text-base">
            The product you're looking for doesn't exist.
          </p>

          <Link
            to="/shop"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-gray-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-gray-700"
          >
            <ArrowLeft size={18} />
            Back to Shop
          </Link>
        </div>
      </section>
    );
  }

  const isWishlisted = wishlistIds.includes(product.id);

  const formatPrice = (price: number) =>
    `₹${price.toLocaleString("en-IN")}`;

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
  };

  return (
    <main className="w-full min-w-0 bg-white">
      <section className="mx-auto w-full max-w-7xl min-w-0 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <Link
          to="/shop"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition-colors hover:text-gray-900 sm:mb-8"
        >
          <ArrowLeft size={17} />
          Back to Shop
        </Link>

        <div className="grid w-full min-w-0 grid-cols-1 items-start gap-7 sm:gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="min-w-0 overflow-hidden rounded-2xl bg-gray-100">
            <img
              src={product.image}
              alt={product.name}
              className="aspect-square w-full object-cover"
            />
          </div>

          <div className="flex min-w-0 flex-col justify-center lg:py-4">
            <p className="break-words text-xs font-semibold uppercase tracking-wider text-gray-500 sm:text-sm">
              {product.category}
            </p>

            <h1 className="mt-3 break-words text-2xl font-bold leading-tight text-gray-900 sm:text-3xl lg:text-4xl">
              {product.name}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-2 sm:mt-5">
              <div className="flex items-center gap-1 text-amber-500">
                <Star size={18} fill="currentColor" />
                <span className="font-semibold">{product.rating}</span>
              </div>

              <span className="text-sm text-gray-500">
                Customer rating
              </span>
            </div>

            <p className="mt-5 break-words text-2xl font-bold text-gray-900 sm:mt-7 sm:text-3xl">
              {formatPrice(product.price)}
            </p>

            <div className="mt-6 border-t border-gray-200 pt-5 sm:mt-6 sm:pt-6">
              <p className="text-sm font-semibold text-gray-900">
                Product Color
              </p>

              <p className="mt-2 break-words text-sm text-gray-600">
                {product.color}
              </p>
            </div>

            <div className="mt-6">
              <p className="mb-3 text-sm font-semibold text-gray-900">
                Quantity
              </p>

              <div className="inline-flex items-center rounded-lg border border-gray-200">
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((current) => Math.max(1, current - 1))
                  }
                  disabled={quantity === 1}
                  aria-label="Decrease quantity"
                  className="flex h-11 w-11 items-center justify-center text-gray-700 transition-colors hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Minus size={17} />
                </button>

                <span
                  aria-live="polite"
                  className="min-w-12 text-center font-semibold tabular-nums"
                >
                  {quantity}
                </span>

                <button
                  type="button"
                  onClick={() => setQuantity((current) => current + 1)}
                  aria-label="Increase quantity"
                  className="flex h-11 w-11 items-center justify-center text-gray-700 transition-colors hover:bg-gray-100"
                >
                  <Plus size={17} />
                </button>
              </div>
            </div>

            <div className="mt-7 grid w-full min-w-0 grid-cols-1 gap-3 sm:mt-8 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleAddToCart}
                className="flex min-w-0 items-center justify-center gap-2 rounded-lg bg-gray-900 px-4 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-gray-700 sm:px-5 sm:py-4"
              >
                <ShoppingBag size={19} className="shrink-0" />
                Add to Cart
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-pressed={isWishlisted}
                className={`flex min-w-0 items-center justify-center gap-2 rounded-lg border px-4 py-3.5 text-sm font-semibold transition-colors sm:px-5 sm:py-4 ${
                  isWishlisted
                    ? "border-pink-200 bg-pink-50 text-pink-600"
                    : "border-gray-300 text-gray-700 hover:bg-gray-50"
                }`}
              >
                <Heart
                  size={19}
                  className="shrink-0"
                  fill={isWishlisted ? "currentColor" : "none"}
                />

                <span className="min-w-0">
                  {isWishlisted ? "Wishlisted" : "Add to Wishlist"}
                </span>
              </button>
            </div>

            <div className="mt-7 grid min-w-0 grid-cols-1 gap-3 border-t border-gray-200 pt-6 sm:mt-8 sm:grid-cols-2">
              <div className="min-w-0 rounded-lg bg-gray-50 p-4">
                <p className="font-semibold text-gray-900">
                  Secure Shopping
                </p>

                <p className="mt-1 text-sm leading-6 text-gray-500">
                  A simple and secure shopping experience.
                </p>
              </div>

              <div className="min-w-0 rounded-lg bg-gray-50 p-4">
                <p className="font-semibold text-gray-900">
                  Easy Shopping
                </p>

                <p className="mt-1 text-sm leading-6 text-gray-500">
                  Manage your cart and wishlist easily.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default ProductDetails;
