
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Heart,
  Search,
  ShoppingBag,
  Truck,
  ChevronDown,
  ShieldCheck,
  Headphones,
  ArrowUpRight,
} from "lucide-react";

import ProductGrid from "../components/products/ProductGrid";
import { products } from "../data/products";
import { useShop } from "../context/ShopContext";
import {
  getOptimizedImageUrl,
  getResponsiveImageSrcSet,
} from "../utils/optimizedImage";

type SortOption = "featured" | "price-low" | "price-high" | "rating";

const INITIAL_PRODUCTS = 8;
const PRODUCTS_PER_LOAD = 4;

function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOption, setSortOption] = useState<SortOption>("featured");
  const [visibleCount, setVisibleCount] = useState(INITIAL_PRODUCTS);

  const { wishlistIds, addToCart, toggleWishlist } = useShop();

  const heroProducts = products.slice(0, 3);
  const editorProducts = products.slice(8, 12);

  const categories = useMemo(
    () => ["All", ...new Set(products.map((product) => product.category))],
    [],
  );

  const categoryProducts = useMemo(
    () =>
      categories
        .filter((category) => category !== "All")
        .map((category) => ({
          name: category,
          product: products.find((product) => product.category === category),
        }))
        .filter(
          (item): item is {
            name: string;
            product: (typeof products)[number];
          } => Boolean(item.product),
        ),
    [categories],
  );

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (searchQuery.trim()) {
      const query = searchQuery.trim().toLowerCase();

      result = result.filter(
        (product) =>
          product.name.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query) ||
          product.brand.toLowerCase().includes(query),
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

  useEffect(() => {
    setVisibleCount(INITIAL_PRODUCTS);
  }, [searchQuery, selectedCategory, sortOption]);

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const hasMoreProducts = visibleCount < filteredProducts.length;

  const handleLoadMore = () => {
    setVisibleCount((current) =>
      Math.min(current + PRODUCTS_PER_LOAD, filteredProducts.length),
    );
  };

  return (
    <div className="w-full min-w-0 overflow-x-clip bg-white px-[2px] text-[#16264C]">
      <main className="w-full min-w-0">
        {/* Hero */}
        <section
          id="home"
          className="relative isolate left-1/2 w-screen min-w-0 -translate-x-1/2 overflow-hidden bg-[#16264C] text-[#E9D6B1]"
        >
          <div className="relative mx-auto grid min-h-[500px] w-full max-w-[1600px] grid-cols-1 items-center gap-8 bg-[#16264C] px-3 py-9 sm:gap-10 sm:px-5 sm:py-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8 lg:px-8 lg:py-12 xl:px-10">
            <div className="relative z-10 min-w-0">
              <h1 className="mt-5 text-[clamp(2rem,5vw,4.1rem)] font-extrabold leading-[1.08] tracking-tight">
                Find your
                <span className="block text-[#E9D6B1]">everyday</span>
                <span className="block">favourites.</span>
              </h1>

              <p className="mt-5 max-w-lg text-sm leading-7 text-[#E9D6B1]/80 sm:text-base">
                From the latest styles to everyday essentials, discover
                products that bring more to your day. Explore, find your
                favourites and make every choice count.
              </p>

              <div className="mt-7 flex flex-wrap gap-2.5">
                <Link
                  to="/shop"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#F58A1F] px-5 py-3 text-sm font-bold text-[#16264C] transition-colors hover:bg-[#E9D6B1]"
                >
                  Shop collection
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>

                <a
                  href="#products"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[#E9D6B1]/40 px-5 py-3 text-sm font-semibold text-[#E9D6B1] transition-colors hover:border-[#F58A1F] hover:text-[#E9D6B1]"
                >
                  Explore products
                </a>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs font-medium text-[#E9D6B1]/75 sm:text-sm">
                <span className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F58A1F]" />
                  Fashion & lifestyle
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F58A1F]" />
                  Tech & essentials
                </span>
              </div>
            </div>

            <div className="grid min-w-0 grid-cols-2 gap-3 lg:h-[470px] lg:grid-rows-2">
              {heroProducts[0] && (
                <Link
                  to={`/product/${heroProducts[0].id}#reviews`}
                  aria-label={`View ${heroProducts[0].name}`}
                  className="group relative col-span-2 flex min-h-[300px] min-w-0 flex-col overflow-hidden rounded-xl bg-[#E9D6B1] shadow-lg shadow-black/10 transition-shadow hover:shadow-xl sm:min-h-[350px] lg:col-span-1 lg:row-span-2"
                >
                  <div className="relative flex min-h-[220px] flex-1 items-center justify-center overflow-hidden p-5 sm:p-7">
                    <span className="absolute left-3 top-3 z-10 rounded-full bg-[#F58A1F] px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-[#16264C] sm:left-4 sm:top-4">
                      Featured pick
                    </span>
                    <img
                      src={getOptimizedImageUrl(heroProducts[0].image, 640)}
                      srcSet={getResponsiveImageSrcSet(heroProducts[0].image)}
                      sizes="(max-width: 1024px) 90vw, 640px"
                      alt={heroProducts[0].name}
                      loading="eager"
                      fetchPriority="high"
                      decoding="async"
                      className="relative z-[1] h-full max-h-[310px] w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="shrink-0 bg-[#16264C] p-4 sm:p-5">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#E9D6B1]">
                      {heroProducts[0].category}
                    </p>
                    <h2 className="mt-2 line-clamp-2 text-base font-bold text-[#E9D6B1] sm:text-lg">
                      {heroProducts[0].name}
                    </h2>
                    <span className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-[#E9D6B1] transition-all group-hover:gap-3">
                      Explore product
                      <ArrowRight size={14} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              )}

              {heroProducts.slice(1, 3).map((product, index) => (
                <Link
                  key={product.id}
                  to={`/product/${product.id}#reviews`}
                  aria-label={`View ${product.name}`}
                  className="group flex min-w-0 flex-col overflow-hidden rounded-xl bg-[#E9D6B1] shadow-md shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="relative flex h-[150px] min-w-0 items-center justify-center overflow-hidden p-3 sm:h-[180px] sm:p-4 lg:h-auto lg:min-h-0 lg:flex-1">
                    <span className="absolute left-2.5 top-2.5 z-10 rounded-full border border-[#16264C]/10 bg-white/80 px-2.5 py-1 text-[8px] font-bold uppercase tracking-wider text-[#16264C]">
                      {index === 0 ? "Popular pick" : "Discover"}
                    </span>
                    <img
                      src={getOptimizedImageUrl(product.image, 320)}
                      srcSet={getResponsiveImageSrcSet(product.image)}
                      sizes="(max-width: 640px) calc(50vw - 20px), (max-width: 1023px) 28vw, 280px"
                      alt={product.name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="shrink-0 bg-[#16264C] p-3 sm:p-4">
                    <p className="text-[9px] font-bold uppercase tracking-wider text-[#E9D6B1]">
                      {product.category}
                    </p>
                    <h3 className="mt-1 line-clamp-2 text-xs font-bold leading-5 text-[#E9D6B1] sm:text-sm">
                      {product.name}
                    </h3>
                    <span className="mt-2 inline-flex items-center gap-1.5 text-[10px] font-semibold text-[#E9D6B1] sm:text-xs">
                      View product
                      <ArrowRight size={13} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Shopping highlights */}
        <section className="w-full border-b border-[#E9D6B1] bg-white">
          <div className="grid grid-cols-1 divide-y divide-[#E9D6B1] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="flex items-center gap-3 px-3 py-4 sm:justify-center sm:py-5">
              <Truck size={22} aria-hidden="true" className="shrink-0 text-[#A94F00]" />
              <div>
                <p className="text-xs font-bold text-[#16264C]">Easy delivery experience</p>
                <p className="mt-1 text-[10px] text-[#16264C]">Simple shopping from start to finish</p>
              </div>
            </div>

            <div className="flex items-center gap-3 px-3 py-4 sm:justify-center sm:py-5">
              <ShieldCheck size={22} aria-hidden="true" className="shrink-0 text-[#A94F00]" />
              <div>
                <p className="text-xs font-bold text-[#16264C]">Secure account experience</p>
                <p className="mt-1 text-[10px] text-[#16264C]">Your account, your shopping space</p>
              </div>
            </div>

            <div className="flex items-center gap-3 px-3 py-4 sm:justify-center sm:py-5">
              <Headphones size={22} aria-hidden="true" className="shrink-0 text-[#A94F00]" />
              <div>
                <p className="text-xs font-bold text-[#16264C]">A simple way to shop</p>
                <p className="mt-1 text-[10px] text-[#16264C]">Browse and discover with ease</p>
              </div>
            </div>
          </div>
        </section>

        {/* Shop by category */}
        <section className="w-full px-2 py-8 sm:px-3 sm:py-10">
          <div className="mb-5 flex items-end justify-between gap-3">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#A94F00] sm:text-xs">
                Find what you need
              </p>
              <h2 className="mt-1 text-xl font-extrabold text-[#16264C] sm:text-2xl">
                Shop by category
              </h2>
              <p className="mt-2 text-xs text-[#16264C] sm:text-sm">
                Explore collections made for everyday living.
              </p>
            </div>

            <Link
              to="/shop"
              className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-[#16264C] transition-colors hover:text-[#A94F00]"
            >
              View all
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid min-w-0 grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {categoryProducts.map(({ name, product }) => (
              <button
                key={name}
                type="button"
                onClick={() => {
                  setSelectedCategory(name);
                  document.getElementById("products")?.scrollIntoView({
                    behavior: "smooth",
                  });
                }}
                className="group min-w-0 overflow-hidden rounded-xl border border-[#E9D6B1] bg-white text-left transition-all hover:-translate-y-1 hover:border-[#F58A1F] hover:shadow-md"
              >
                <div className="flex h-32 items-center justify-center overflow-hidden bg-[#E9D6B1]/35 p-3 sm:h-40 sm:p-4">
                  <img
                    src={getOptimizedImageUrl(product.image, 320)}
                    srcSet={getResponsiveImageSrcSet(product.image)}
                    sizes="(max-width: 639px) calc(50vw - 20px), (max-width: 1023px) calc(33.333vw - 20px), (max-width: 1279px) calc(25vw - 24px), calc(20vw - 24px)"
                    alt={name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                <div className="flex items-center justify-between gap-2 p-3">
                  <span className="line-clamp-1 text-xs font-bold text-[#16264C] sm:text-sm">
                    {name}
                  </span>
                  <ArrowUpRight
                    size={15}
                    aria-hidden="true"
                    className="shrink-0 text-[#A94F00] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Popular products */}
        <section
          id="products"
          className="w-full min-w-0 scroll-mt-24 border-t border-[#E9D6B1] px-2 py-8 sm:px-3 sm:py-10"
        >
          <div className="flex min-w-0 flex-col gap-4 border-b border-[#E9D6B1] pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#A94F00] sm:text-xs">
                The ShopSphere edit
              </p>

              <h2 className="mt-2 text-xl font-extrabold tracking-tight text-[#16264C] sm:text-2xl">
                Popular products
              </h2>

              <p className="mt-2 text-xs leading-6 text-[#16264C]/65 sm:text-sm">
                Discover everyday favourites across our collection.
              </p>
            </div>

            <Link
              to="/shop"
              className="inline-flex w-fit shrink-0 items-center gap-2 text-xs font-bold text-[#16264C] transition-colors hover:text-[#A94F00] sm:text-sm"
            >
              View all products
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-5 flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <label className="flex min-w-0 items-center gap-3 rounded-lg border border-[#E9D6B1] bg-white px-3.5 py-3 transition-colors focus-within:border-[#F58A1F] sm:w-full sm:max-w-lg">
              <Search size={18} aria-hidden="true" className="shrink-0 text-[#16264C]/65" />

              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search products, brands and categories"
                aria-label="Search products"
                className="w-full min-w-0 bg-transparent text-xs text-[#16264C] outline-none placeholder:text-[#16264C]/45 sm:text-sm"
              />
            </label>

            <label className="flex min-w-0 items-center gap-2 text-xs font-semibold text-[#16264C] sm:text-sm">
              <span className="shrink-0">Sort by:</span>

              <select
                value={sortOption}
                onChange={(event) =>
                  setSortOption(event.target.value as SortOption)
                }
                className="min-w-0 max-w-full rounded-lg border border-[#E9D6B1] bg-white px-3 py-3 text-xs text-[#16264C] outline-none focus:border-[#F58A1F] sm:text-sm"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to high</option>
                <option value="price-high">Price: High to low</option>
                <option value="rating">Top rated</option>
              </select>
            </label>
          </div>

          <div className="mt-4 flex min-w-0 flex-wrap items-center justify-between gap-2">
            <p className="text-xs text-[#16264C]/65 sm:text-sm">
              Showing{" "}
              <span className="font-bold text-[#16264C]">
                {visibleProducts.length}
              </span>{" "}
              of{" "}
              <span className="font-bold text-[#16264C]">
                {filteredProducts.length}
              </span>{" "}
              products
            </p>

            {selectedCategory !== "All" && (
              <button
                type="button"
                onClick={() => setSelectedCategory("All")}
                className="text-xs font-semibold text-[#A94F00] transition-colors hover:text-[#16264C]"
              >
                Clear category filter
              </button>
            )}
          </div>

          <div className="mt-4 min-w-0">
            <ProductGrid
              products={visibleProducts}
              wishlistIds={wishlistIds}
              onAddToCart={addToCart}
              onToggleWishlist={toggleWishlist}
              priorityCount={0}
            />
          </div>

          <div className="mt-8 flex min-w-0 flex-col items-center gap-3 border-t border-[#E9D6B1] pt-6 text-center">
            {hasMoreProducts ? (
              <button
                type="button"
                onClick={handleLoadMore}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#F58A1F] px-6 py-3 text-sm font-bold text-[#16264C] transition-colors hover:bg-[#E9D6B1]"
              >
                View More Products
                <ChevronDown size={17} aria-hidden="true" />
              </button>
            ) : filteredProducts.length > 0 ? (
              <p className="text-xs font-medium text-[#16264C]/65 sm:text-sm">
                You've viewed all products
              </p>
            ) : null}

            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#16264C] transition-colors hover:text-[#A94F00] sm:text-sm"
            >
              Explore full collection
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* Editor's picks */}
        {editorProducts.length > 0 && (
          <section className="w-full min-w-0 border-t border-[#E9D6B1] bg-[#E9D6B1]/20 px-2 py-8 sm:px-3 sm:py-10">
            <div className="mb-5 flex items-end justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#A94F00] sm:text-xs">
                  A little inspiration
                </p>
                <h2 className="mt-1 text-xl font-extrabold text-[#16264C] sm:text-2xl">
                  Editor's picks
                </h2>
                <p className="mt-2 text-xs text-[#16264C]/65 sm:text-sm">
                  More finds worth exploring from our collection.
                </p>
              </div>

              <Link
                to="/shop"
                className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-[#16264C] transition-colors hover:text-[#A94F00]"
              >
                Explore all
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <ProductGrid
              products={editorProducts}
              wishlistIds={wishlistIds}
              onAddToCart={addToCart}
              onToggleWishlist={toggleWishlist}
              priorityCount={0}
            />
          </section>
        )}

        {/* Shopping banner */}
        <section className="w-full py-8 sm:py-10">
          <div className="relative flex min-w-0 flex-col items-start justify-between gap-6 overflow-hidden bg-[#16264C] px-5 py-7 text-[#E9D6B1] sm:flex-row sm:items-center sm:px-8 sm:py-9">
            <div className="pointer-events-none absolute -right-12 -top-20 h-56 w-56 rounded-full border border-[#E9D6B1]/10" />
            <div className="pointer-events-none absolute -bottom-20 right-1/3 h-48 w-48 rounded-full bg-[#F58A1F]/10 blur-3xl" />

            <div className="relative z-10 max-w-xl">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#E9D6B1] sm:text-xs">
                Your next favourite is waiting
              </p>
              <h2 className="mt-2 text-xl font-extrabold leading-snug sm:text-2xl">
                Make room for something you love.
              </h2>
              <p className="mt-2 text-xs leading-6 text-[#E9D6B1]/75 sm:text-sm">
                Browse the ShopSphere collection and discover something new for
                your everyday routine.
              </p>
            </div>

            <Link
              to="/shop"
              className="relative z-10 inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#F58A1F] px-5 py-3 text-sm font-bold text-[#16264C] transition-colors hover:bg-[#E9D6B1]"
            >
              Start exploring
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* Benefits */}
        <section
          id="benefits"
          className="w-full border-t border-[#E9D6B1] bg-white"
        >
          <div className="px-2 py-8 sm:px-3 sm:py-10">
            <div className="mb-5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#A94F00] sm:text-xs">
                The ShopSphere experience
              </p>
              <h2 className="mt-1 text-xl font-extrabold text-[#16264C] sm:text-2xl">
                Shopping made simpler
              </h2>
            </div>

            <div className="grid w-full min-w-0 grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="min-w-0 rounded-xl border border-[#E9D6B1] bg-white p-4 transition-shadow hover:shadow-md sm:p-5">
                <Truck size={24} aria-hidden="true" className="text-[#A94F00]" />
                <h3 className="mt-3 text-sm font-bold text-[#16264C]">
                  Delivery made easy
                </h3>
                <p className="mt-2 text-xs leading-6 text-[#16264C]/65 sm:text-sm">
                  A straightforward experience from browsing to delivery.
                </p>
              </div>

              <div className="min-w-0 rounded-xl border border-[#E9D6B1] bg-white p-4 transition-shadow hover:shadow-md sm:p-5">
                <Heart size={24} aria-hidden="true" className="text-[#F58A1F]" />
                <h3 className="mt-3 text-sm font-bold text-[#16264C]">
                  Thoughtful selection
                </h3>
                <p className="mt-2 text-xs leading-6 text-[#16264C]/65 sm:text-sm">
                  Discover a curated collection of everyday essentials.
                </p>
              </div>

              <div className="min-w-0 rounded-xl border border-[#E9D6B1] bg-white p-4 transition-shadow hover:shadow-md sm:p-5">
                <ShoppingBag size={24} aria-hidden="true" className="text-[#F58A1F]" />
                <h3 className="mt-3 text-sm font-bold text-[#16264C]">
                  Easy shopping
                </h3>
                <p className="mt-2 text-xs leading-6 text-[#16264C]/65 sm:text-sm">
                  A responsive storefront designed for easy browsing.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Home;
