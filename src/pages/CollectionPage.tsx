
import { useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import ProductGrid from "../components/products/ProductGrid";
import { products } from "../data/products";
import { useShop } from "../context/ShopContext";

const collections = {
  "/new-arrivals": {
    title: "New Arrivals",
    accent: "Just landed.",
    description:
      "Meet the latest picks from ShopSphere. Explore thoughtfully selected products that bring something fresh to your everyday collection.",
    buttonText: "Explore New Arrivals",
    ids: [14, 15, 16, 17, 18, 19, 20, 21],
  },
  "/best-sellers": {
    title: "Popular Picks",
    accent: "Selected for you.",
    description:
      "Discover a curated selection of featured products. Find something you'll love and make it part of your collection.",
    buttonText: "Explore Featured Picks",
    ids: [1, 2, 4, 7, 8, 13, 14, 23],
  },
  "/deals": {
    title: "Special Picks",
    accent: "Worth discovering.",
    description:
      "Explore selected products from across ShopSphere. Take a closer look at the collection and find your next favourite.",
    buttonText: "Explore Special Picks",
    ids: [3, 5, 6, 9, 12, 16, 19, 22],
  },
};

function CollectionPage() {
  const location = useLocation();
  const collection =
    collections[location.pathname as keyof typeof collections];

  const { wishlistIds, addToCart, toggleWishlist } = useShop();

  const collectionProducts = useMemo(
    () =>
      collection
        ? products.filter((product) => collection.ids.includes(product.id))
        : [],
    [collection],
  );

  const featuredProducts = collectionProducts.slice(0, 4);

  if (!collection) return null;

  return (
    <main className="min-h-screen w-full overflow-hidden bg-white">
      <section className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden bg-[#16264C] text-white">
        <div className="mx-auto grid min-h-[540px] w-full max-w-[1600px] grid-cols-1 items-center gap-10 px-[2px] py-12 sm:min-h-[600px] sm:gap-12 sm:py-14 lg:min-h-[650px] lg:grid-cols-[1fr_0.95fr] lg:gap-8 lg:py-16">
          <div className="relative z-10 min-w-0 px-3 sm:px-5 lg:px-8">
            <p className="mb-5 text-sm font-bold tracking-[0.12em] text-[#F58A1F] sm:text-base">
              {collection.accent}
            </p>

            <h1 className="max-w-2xl text-5xl font-extrabold leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-7xl xl:text-[84px]">
              {collection.title}
              <span className="text-[#F58A1F]">.</span>
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-7 text-white/75 sm:text-base sm:leading-8">
              {collection.description}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#collection-products"
                className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-md bg-[#F58A1F] px-6 py-3 text-sm font-bold text-[#16264C] transition-colors hover:bg-[#E9D6B1]"
              >
                {collection.buttonText}
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>

              <Link
                to="/shop"
                className="inline-flex min-h-12 items-center justify-center rounded-md border border-[#E9D6B1]/50 px-6 py-3 text-sm font-semibold text-[#E9D6B1] transition-colors hover:border-[#E9D6B1] hover:bg-white/10 hover:text-white"
              >
                Shop All Products
              </Link>
            </div>

            <div className="mt-12 flex items-center gap-5 border-t border-white/20 pt-6">
              <div>
                <p className="text-2xl font-extrabold text-[#E9D6B1]">
                  {String(collectionProducts.length).padStart(2, "0")}
                </p>
                <p className="mt-1 text-xs text-white/60">
                  Curated products
                </p>
              </div>

              <div className="h-10 w-px bg-white/20" />

              <div>
                <p className="text-sm font-bold text-white">
                  Find your next favourite
                </p>
                <p className="mt-1 text-xs text-white/60">
                  Explore the collection
                </p>
              </div>
            </div>
          </div>

          <div className="relative mx-auto grid w-full max-w-[620px] grid-cols-2 items-center gap-3 px-2 sm:gap-4 lg:px-5">
            {featuredProducts.map((product, index) => (
              <Link
                key={product.id}
                to={`/product/${product.id}#reviews`}
                aria-label={`View ${product.name} details and reviews`}
                className={`group relative block min-w-0 overflow-hidden rounded-xl border border-white/15 bg-white shadow-xl transition-transform duration-300 hover:-translate-y-1 ${
                  index === 0
                    ? "aspect-[1/1.05]"
                    : index === 1
                      ? "mt-8 aspect-[1/0.95] sm:mt-12"
                      : index === 2
                        ? "-mt-7 aspect-[1/0.95] sm:-mt-10"
                        : "aspect-[1/1.05]"
                }`}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-105 sm:p-5"
                />

                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-[#16264C] px-3 py-3 text-white">
                  <span className="min-w-0 truncate text-xs font-semibold sm:text-sm">
                    {product.name}
                  </span>
                  <ArrowUpRight
                    size={17}
                    className="shrink-0 text-[#F58A1F] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </div>
              </Link>
            ))}

            {featuredProducts.length === 0 && (
              <div className="col-span-2 rounded-xl border border-white/20 p-10 text-center text-sm text-white/70">
                Products coming soon.
              </div>
            )}
          </div>
        </div>
      </section>

      <section
        id="collection-products"
        className="mx-auto w-full max-w-[1600px] scroll-mt-6 px-1 pb-14 pt-12 sm:pt-16"
      >
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#E9D6B1] pb-5">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-[#16264C] sm:text-3xl">
              Explore {collection.title}
              <span className="text-[#F58A1F]">.</span>
            </h2>
            <p className="mt-2 text-sm text-[#16264C]/60">
              Find something made for you.
            </p>
          </div>

          <span className="text-sm font-semibold text-[#16264C]/65">
            {collectionProducts.length} Products
          </span>
        </div>

        {collectionProducts.length > 0 ? (
          <ProductGrid
            products={collectionProducts}
            wishlistIds={wishlistIds}
            onAddToCart={addToCart}
            onToggleWishlist={toggleWishlist}
          />
        ) : (
          <div className="py-16 text-center">
            <h3 className="text-lg font-bold text-[#16264C]">
              Products coming soon
            </h3>
            <Link
              to="/shop"
              className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#F58A1F] hover:text-[#16264C]"
            >
              Explore Shop <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}

export default CollectionPage;
