
import { Link } from "react-router-dom";
import { Heart, ShoppingBag, ArrowRight } from "lucide-react";

import ProductGrid from "../components/products/ProductGrid";
import { products } from "../data/products";
import { useShop } from "../context/ShopContext";

function Wishlist() {
  const { wishlistIds, toggleWishlist, addToCart } = useShop();

  const wishlistProducts = products.filter((product) =>
    wishlistIds.includes(product.id),
  );

  return (
    <main className="min-h-[65vh] w-full min-w-0 bg-white">
      <section className="mx-auto w-full max-w-7xl min-w-0 px-4 py-9 sm:px-6 sm:py-12 lg:px-8">
        <div className="mb-8 grid min-w-0 grid-cols-1 gap-4 sm:mb-10 sm:grid-cols-2 sm:items-end">
          <div className="min-w-0">
            <div className="mb-3 flex items-center gap-2 text-sm font-medium text-pink-600">
              <Heart size={17} className="shrink-0" />
              Your Favorites
            </div>

            <h1 className="break-words text-3xl font-bold text-gray-900 sm:text-4xl">
              My Wishlist
            </h1>

            <p className="mt-2 text-sm leading-6 text-gray-500 sm:text-base">
              All the products you love, saved in one place.
            </p>
          </div>

          <div className="min-w-0 sm:text-right">
            <span className="inline-flex max-w-full rounded-full bg-pink-50 px-4 py-2 text-xs font-semibold text-pink-600 sm:text-sm">
              {wishlistProducts.length} Saved Products
            </span>
          </div>
        </div>

        {wishlistProducts.length > 0 ? (
          <ProductGrid
            products={wishlistProducts}
            wishlistIds={wishlistIds}
            onToggleWishlist={toggleWishlist}
            onAddToCart={addToCart}
          />
        ) : (
          <div className="grid min-h-[320px] w-full min-w-0 place-items-center rounded-2xl border border-dashed border-gray-300 bg-gray-50 px-4 py-10 text-center sm:min-h-[350px] sm:py-12">
            <div className="w-full max-w-md min-w-0">
              <div className="mx-auto mb-5 grid size-16 place-items-center rounded-full bg-pink-100 sm:size-20">
                <Heart
                  size={32}
                  className="text-pink-500 sm:h-9 sm:w-9"
                />
              </div>

              <h2 className="break-words text-xl font-bold text-gray-900 sm:text-2xl">
                Your wishlist is empty
              </h2>

              <p className="mt-3 text-sm leading-6 text-gray-500 sm:text-base">
                You haven't saved any products yet. Explore our collection
                and add your favorite products here.
              </p>

              <Link
                to="/shop"
                className="mt-6 inline-flex max-w-full items-center justify-center gap-2 rounded-lg bg-gray-900 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-gray-700 sm:mt-7 sm:px-6"
              >
                <ShoppingBag size={18} className="shrink-0" />
                Explore Products
                <ArrowRight size={18} className="shrink-0" />
              </Link>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}

export default Wishlist;
