
import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";

import ProductGrid from "../components/products/ProductGrid";
import { products } from "../data/products";
import { useShop } from "../context/ShopContext";

type SortOption = "featured" | "price-low" | "price-high" | "rating";

function Shop() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOption, setSortOption] = useState<SortOption>("featured");

  const { wishlistIds, addToCart, toggleWishlist } = useShop();

  const categories = useMemo(
    () => ["All", ...new Set(products.map((product) => product.category))],
    [],
  );

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const result = products.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(query);
      const matchesCategory =
        selectedCategory === "All" ||
        product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });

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

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSortOption("featured");
  };

  return (
    <main className="min-h-screen w-full min-w-0 bg-slate-50 px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <div className="mx-auto w-full max-w-7xl min-w-0">
        <div className="mb-8 min-w-0 sm:mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-500">
            Explore our collection
          </p>

          <h1 className="mt-3 break-words text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
            Shop All Products
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
            Discover products selected for your everyday lifestyle.
          </p>
        </div>

        <div className="mb-7 flex min-w-0 flex-col gap-4 sm:mb-8 md:flex-row md:items-center md:justify-between">
          <label className="flex w-full min-w-0 items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 transition-colors focus-within:border-orange-500 md:max-w-md">
            <Search size={20} className="shrink-0 text-slate-400" />

            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search products..."
              aria-label="Search products"
              className="min-w-0 w-full flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400"
            />
          </label>

          <label className="flex w-full min-w-0 items-center gap-2 text-sm font-medium text-slate-700 md:w-auto md:gap-3">
            <SlidersHorizontal
              size={18}
              className="shrink-0 text-slate-500"
            />

            <span className="shrink-0">Sort by</span>

            <select
              value={sortOption}
              onChange={(event) =>
                setSortOption(event.target.value as SortOption)
              }
              className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-3 py-3 outline-none transition-colors focus:border-orange-500 md:flex-none md:px-4"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to high</option>
              <option value="price-high">Price: High to low</option>
              <option value="rating">Top rated</option>
            </select>
          </label>
        </div>

        <div className="mb-7 flex min-w-0 flex-wrap gap-2 sm:mb-8">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              aria-pressed={selectedCategory === category}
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

        <div className="mb-6 flex min-w-0 flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-slate-500">
            Showing {filteredProducts.length} products
          </p>

          <button
            type="button"
            onClick={clearFilters}
            className="shrink-0 text-sm font-semibold text-orange-600 transition-colors hover:text-orange-700"
          >
            Clear filters
          </button>
        </div>

        <div className="w-full min-w-0">
          <ProductGrid
            products={filteredProducts}
            wishlistIds={wishlistIds}
            onAddToCart={addToCart}
            onToggleWishlist={toggleWishlist}
          />
        </div>
      </div>
    </main>
  );
}

export default Shop;
