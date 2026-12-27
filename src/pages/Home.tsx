
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Heart,
  Search,
  ShoppingBag,
  Truck,
} from "lucide-react";

import ProductGrid from "../components/products/ProductGrid";
import { products } from "../data/products";
import { useShop } from "../context/ShopContext";

type SortOption = "featured" | "price-low" | "price-high" | "rating";

function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOption, setSortOption] = useState<SortOption>("featured");

  const { wishlistIds, addToCart, toggleWishlist } = useShop();

  const categories = useMemo(
    () => ["All", ...new Set(products.map((product) => product.category))],
    [],
  );

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (searchQuery.trim()) {
      const query = searchQuery.trim().toLowerCase();

      result = result.filter((product) =>
        product.name.toLowerCase().includes(query),
      );
    }

    if (selectedCategory !== "All") {
      result = result.filter(
        (product) => product.category === selectedCategory,
      );
    }

    switch (sortOption) {
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }

    return result;
  }, [searchQuery, selectedCategory, sortOption]);

  return (
    <div className="w-full min-w-0 bg-white text-slate-900">
      <div className="w-full bg-slate-950 px-3 py-2.5 text-center text-[10px] font-medium tracking-wide text-white sm:px-4 sm:text-xs">
        FREE SHIPPING ON ORDERS OVER ₹2,999
      </div>

      <main className="w-full min-w-0">
        <section
          id="home"
          className="mx-auto grid w-full max-w-7xl min-w-0 grid-cols-1 items-center gap-8 px-4 py-10 sm:gap-10 sm:px-6 sm:py-16 lg:grid-cols-2 lg:px-8 lg:py-20"
        >
          <div className="min-w-0">
            <span className="inline-flex max-w-full rounded-full bg-orange-50 px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-orange-600 sm:px-4 sm:text-xs">
              Your everyday, upgraded
            </span>

            <h1 className="mt-5 break-words text-[clamp(2.6rem,9vw,4.5rem)] font-black leading-[1.08] tracking-tight sm:mt-6 sm:text-6xl lg:text-7xl">
              Find your
              <br />
              next{" "}
              <span className="text-orange-500">favorite.</span>
            </h1>

            <p className="mt-5 max-w-md text-sm leading-7 text-slate-500 sm:mt-6 sm:text-lg">
              Thoughtfully selected essentials, timeless designs,
              and everyday products made to fit your lifestyle.
            </p>

            <Link
              to="/shop"
              className="mt-7 inline-flex max-w-full items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-orange-500 sm:mt-8 sm:px-7 sm:py-4"
            >
              Explore collection
              <ArrowRight size={18} className="shrink-0" />
            </Link>

            <div className="mt-7 flex min-w-0 flex-wrap gap-x-5 gap-y-3 text-xs text-slate-500 sm:mt-8 sm:text-sm">
              <span>✓ Quality essentials</span>
              <span>✓ Easy returns</span>
            </div>
          </div>

          <div className="relative min-w-0">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=90"
              alt="Modern retail storefront"
              fetchPriority="high"
              className="h-[260px] w-full rounded-2xl object-cover sm:h-[400px] sm:rounded-3xl lg:h-[480px]"
            />

            <div className="absolute bottom-3 left-3 max-w-[calc(100%-24px)] rounded-xl bg-white p-3 shadow-xl sm:bottom-7 sm:left-7 sm:rounded-2xl sm:p-4">
              <p className="text-[11px] text-slate-500 sm:text-xs">
                Curated for you
              </p>

              <p className="mt-1 text-base font-bold sm:text-lg">
                The new essentials
              </p>
            </div>
          </div>
        </section>

        <section
          id="products"
          className="w-full min-w-0 scroll-mt-24 bg-slate-50 px-4 py-12 sm:px-6 sm:py-20 lg:px-8"
        >
          <div className="mx-auto w-full max-w-7xl min-w-0">
            <div className="flex min-w-0 flex-col items-start justify-between gap-5 sm:flex-row sm:flex-wrap sm:items-end">
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-500">
                  The collection
                </p>

                <h2 className="mt-3 break-words text-3xl font-black tracking-tight sm:text-4xl">
                  Popular right now
                </h2>

                <p className="mt-3 text-sm text-slate-500 sm:text-base">
                  {filteredProducts.length} products to explore
                </p>
              </div>

              <label className="flex w-full min-w-0 items-center gap-2 text-sm font-medium sm:w-auto">
                <span className="shrink-0">Sort by</span>

                <select
                  value={sortOption}
                  onChange={(event) =>
                    setSortOption(event.target.value as SortOption)
                  }
                  className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2.5 outline-none transition-colors focus:border-orange-500 sm:flex-none"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to high</option>
                  <option value="price-high">Price: High to low</option>
                  <option value="rating">Top rated</option>
                </select>
              </label>
            </div>

            <label className="mt-7 flex w-full min-w-0 max-w-xl items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 transition-colors focus-within:border-orange-500 sm:mt-8">
              <Search size={20} className="shrink-0 text-slate-400" />

              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search sneakers, watches, bags..."
                aria-label="Search products"
                className="min-w-0 w-full flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400"
              />
            </label>

            <div className="mt-5 flex min-w-0 flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  aria-pressed={selectedCategory === category}
                  onClick={() => setSelectedCategory(category)}
                  className={`max-w-full rounded-full px-4 py-2.5 text-xs font-semibold transition-colors sm:px-5 sm:text-sm ${
                    selectedCategory === category
                      ? "bg-slate-950 text-white"
                      : "border border-slate-200 bg-white text-slate-600 hover:border-slate-950"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="mt-7 w-full min-w-0 sm:mt-8">
              <ProductGrid
                products={filteredProducts}
                wishlistIds={wishlistIds}
                onAddToCart={addToCart}
                onToggleWishlist={toggleWishlist}
              />
            </div>

            <div className="mt-10 text-center sm:mt-12">
              <Link
                to="/shop"
                className="inline-flex max-w-full items-center justify-center gap-2 rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold transition-colors hover:border-orange-500 hover:text-orange-500 sm:px-7"
              >
                View all products
                <ArrowRight size={18} className="shrink-0" />
              </Link>
            </div>
          </div>
        </section>

        <section
          id="benefits"
          className="w-full min-w-0 px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
        >
          <div className="mx-auto grid w-full max-w-7xl min-w-0 grid-cols-1 gap-9 sm:grid-cols-3 sm:gap-6 lg:gap-10">
            <div className="min-w-0">
              <Truck className="text-orange-500" size={30} />

              <h3 className="mt-4 font-bold">
                Delivery made easy
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                A straightforward experience from browsing to delivery.
              </p>
            </div>

            <div className="min-w-0">
              <Heart className="text-orange-500" size={30} />

              <h3 className="mt-4 font-bold">
                Thoughtful selection
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Discover a curated collection of everyday essentials.
              </p>
            </div>

            <div className="min-w-0">
              <ShoppingBag className="text-orange-500" size={30} />

              <h3 className="mt-4 font-bold">
                Easy shopping
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                A responsive storefront for desktop, tablet, and mobile.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Home;
