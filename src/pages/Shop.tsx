
import { useMemo, useState, useEffect } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { useSearchParams } from "react-router-dom";

import ProductGrid from "../components/products/ProductGrid";
import { products } from "../data/products";
import { useShop } from "../context/ShopContext";

type SortOption = "featured" | "price-low" | "price-high" | "rating";

function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [searchQuery, setSearchQuery] = useState(
    searchParams.get("search") || "",
  );

  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get("category") || "All",
  );

  const [sortOption, setSortOption] = useState<SortOption>("featured");

  const { wishlistIds, addToCart, toggleWishlist } = useShop();

  useEffect(() => {
    setSearchQuery(searchParams.get("search") || "");
    setSelectedCategory(searchParams.get("category") || "All");
  }, [searchParams]);

  const categories = useMemo(
    () => ["All", ...new Set(products.map((product) => product.category))],
    [],
  );

  const filteredProducts = useMemo(() => {
    const searchTerms = searchQuery
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);

    const result = products.filter((product) => {
      const searchableText = [
        product.name,
        product.brand,
        product.series,
        product.model,
        product.category,
        product.description,
        product.color,
        product.material,
        ...product.features,
        ...(product.sizes || []),
        ...(product.specifications || []).flatMap((specification) => [
          specification.label,
          specification.value,
        ]),
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchTerms.every((term) =>
        searchableText.includes(term),
      );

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
    }

    return result;
  }, [searchQuery, selectedCategory, sortOption]);

  const updateCategory = (category: string) => {
    setSelectedCategory(category);

    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete("category");

    if (category !== "All") {
      nextParams.set("category", category);
    }

    setSearchParams(nextParams);
  };

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSortOption("featured");
    setSearchParams({});
  };

  return (
    <main className="min-h-screen w-full min-w-0 bg-white px-3 py-10 sm:px-5 sm:py-12">
      <div className="mx-auto w-full max-w-[1440px] min-w-0">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#16264C]">
            Explore our collection
          </p>

          <h1 className="mt-3 text-3xl font-bold text-[#16264C] sm:text-4xl">
            Shop All Products
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-[#16264C]/65 sm:text-base">
            Discover products selected for your everyday lifestyle.
          </p>
        </div>

        <div className="mb-7 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <label className="flex w-full items-center gap-3 rounded-xl border border-[#E9D6B1] bg-white px-4 py-3 transition-colors focus-within:border-[#F58A1F] md:max-w-md">
            <Search size={20} className="shrink-0 text-[#16264C]/50" />

            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search products..."
              aria-label="Search products"
              className="min-w-0 w-full bg-transparent text-sm text-[#16264C] outline-none"
            />
          </label>

          <label className="flex items-center gap-3 text-sm font-medium text-[#16264C]">
            <SlidersHorizontal size={18} />
            <span>Sort by</span>

            <select
              value={sortOption}
              onChange={(event) =>
                setSortOption(event.target.value as SortOption)
              }
              className="min-w-0 rounded-xl border border-[#E9D6B1] bg-white px-3 py-3 outline-none focus:border-[#F58A1F]"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to high</option>
              <option value="price-high">Price: High to low</option>
              <option value="rating">Top rated</option>
            </select>
          </label>
        </div>

        <div className="mb-7 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => updateCategory(category)}
              aria-pressed={selectedCategory === category}
              className={`rounded-full px-4 py-2.5 text-xs font-semibold transition-colors sm:text-sm ${
                selectedCategory === category
                  ? "bg-[#16264C] text-white"
                  : "border border-[#E9D6B1] bg-white text-[#16264C] hover:border-[#F58A1F]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-[#16264C]">
            Showing {filteredProducts.length} products
          </p>

          <button
            type="button"
            onClick={clearFilters}
            className="text-sm font-semibold text-[#16264C] hover:text-[#F58A1F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F58A1F] focus-visible:ring-offset-2"
          >
            Clear filters
          </button>
        </div>

        {filteredProducts.length > 0 ? (
          <ProductGrid
            products={filteredProducts}
            wishlistIds={wishlistIds}
            onAddToCart={addToCart}
            onToggleWishlist={toggleWishlist}
          />
        ) : (
          <div className="rounded-xl border border-[#E9D6B1] px-4 py-16 text-center">
            <h2 className="text-xl font-bold text-[#16264C]">
              No Products Found
            </h2>

            <p className="mt-2 text-sm text-[#16264C]">
              Try another product name, brand or category.
            </p>

            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 rounded-md bg-[#F58A1F] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#16264C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F58A1F] focus-visible:ring-offset-2"
            >
              Clear Search
            </button>
          </div>
        )}
      </div>
    </main>
  );
}

export default Shop;
