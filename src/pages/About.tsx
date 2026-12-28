
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { products } from "../data/products";

const featuredProducts = products.slice(0, 4);

const categories = [
  {
    name: "Fashion & Clothing",
    description: "Everyday styles and essentials.",
    image: products.find((product) => product.category === "Clothing")?.image,
    category: "Clothing",
  },
  {
    name: "Electronics",
    description: "Technology for everyday life.",
    image: products.find((product) => product.category === "Electronics")?.image,
    category: "Electronics",
  },
  {
    name: "Accessories",
    description: "The details that complete your look.",
    image: products.find((product) => product.category === "Accessories")?.image,
    category: "Accessories",
  },
];

function About() {
  return (
    <main className="min-h-screen w-full overflow-hidden bg-[#16264C] px-[2px] text-white">
      <div className="mx-auto w-full max-w-[1600px]">

        <section className="grid min-h-[570px] items-center gap-10 px-3 py-12 sm:px-5 sm:py-16 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-20">
          <div>
            <p className="mb-5 text-xs font-bold tracking-[0.2em] text-[#16264C] sm:text-sm">
              ABOUT SHOPSPHERE
            </p>

            <h1 className="max-w-2xl text-5xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
              Shopping made simple.
              <span className="block text-[#16264C]">
                Living made better.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-sm leading-7 text-white/75 sm:text-base sm:leading-8">
              Welcome to ShopSphere, a modern e-commerce experience
              designed to make discovering products simple, convenient
              and enjoyable. Explore different collections and find
              products that fit your everyday lifestyle.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                to="/shop"
                className="inline-flex min-h-12 items-center gap-3 rounded-md bg-[#F58A1F] px-6 py-3 text-sm font-bold text-[#16264C] transition-colors hover:bg-white"
              >
                Explore Shop
                <ArrowRight size={17} />
              </Link>

              <Link
                to="/categories"
                className="inline-flex min-h-12 items-center rounded-md border border-white/40 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#2EAA75] hover:bg-[#2EAA75]"
              >
                Browse Categories
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {featuredProducts.map((product, index) => (
              <Link
                key={product.id}
                to={`/product/${product.id}`}
                className={`group relative overflow-hidden rounded-xl bg-white ${
                  index === 0
                    ? "aspect-[1/1.05]"
                    : index === 1
                      ? "mt-7 aspect-[1/0.95]"
                      : index === 2
                        ? "-mt-7 aspect-[1/0.95]"
                        : "aspect-[1/1.05]"
                }`}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="h-full w-full object-contain p-4 transition-transform duration-500 group-hover:scale-105 sm:p-6"
                />

                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-[#16264C] px-3 py-3">
                  <span className="truncate text-xs font-semibold text-white sm:text-sm">
                    {product.name}
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="shrink-0 text-[#16264C]"
                  />
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="px-3 py-12 sm:px-5 sm:py-16 lg:px-8">
          <div className="grid gap-8 rounded-xl bg-white p-6 text-[#16264C] sm:p-9 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14 lg:p-12">
            <div>
              <p className="text-xs font-bold tracking-[0.18em] text-[#2EAA75]">
                WHO WE ARE
              </p>

              <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">
                More than a place to shop.
              </h2>
            </div>

            <div>
              <p className="text-sm leading-7 text-[#16264C]/75 sm:text-base sm:leading-8">
                ShopSphere is a frontend e-commerce project built around
                the idea of a clean, accessible and user-friendly shopping
                experience. It brings multiple product categories together
                in one place, with a focus on intuitive navigation,
                thoughtful presentation and responsive design.
              </p>

              <p className="mt-5 text-sm leading-7 text-[#16264C]/75 sm:text-base sm:leading-8">
                From browsing collections to exploring product details,
                managing a wishlist and adding items to your cart, every
                part of the experience is designed to feel straightforward
                and easy to use.
              </p>

              <Link
                to="/shop"
                className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#16264C] transition-colors hover:text-[#2EAA75]"
              >
                Discover the collection
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </section>

        <section className="px-3 py-12 sm:px-5 sm:py-16 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="text-xs font-bold tracking-[0.18em] text-[#16264C]">
                OUR MISSION
              </p>

              <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-5xl">
                A better way to discover what you need.
              </h2>

              <p className="mt-6 max-w-xl text-sm leading-7 text-white/70 sm:text-base sm:leading-8">
                Our goal is to demonstrate how online shopping can feel
                organized, intuitive and enjoyable. We bring product
                discovery, useful shopping features and a consistent
                visual experience together in one place.
              </p>
            </div>

            <div className="rounded-xl border border-white/15 bg-[#1D315B] p-6 sm:p-9">
              <div className="border-l-4 border-[#2EAA75] pl-5">
                <p className="text-2xl font-bold leading-snug text-white sm:text-3xl">
                  Simple to explore.
                  <span className="block text-[#16264C]">
                    Easy to experience.
                  </span>
                </p>
              </div>

              <p className="mt-7 text-sm leading-7 text-white/65">
                Every design decision is guided by clarity, usability
                and a consistent shopping experience across devices.
              </p>
            </div>
          </div>
        </section>

        <section className="px-3 py-12 sm:px-5 sm:py-16 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-[0.18em] text-[#2EAA75]">
                EXPLORE SHOPSPHERE
              </p>

              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                Something for every day.
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-7 text-white/65">
                Explore a range of collections, all brought together
                in one shopping experience.
              </p>
            </div>

            <Link
              to="/categories"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#16264C] hover:text-white"
            >
              All Categories
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {categories.map((category) => (
              <Link
                key={category.name}
                to={`/shop?category=${encodeURIComponent(category.category)}`}
                className="group overflow-hidden rounded-xl border border-white/15 bg-[#1D315B] transition-colors hover:border-[#2EAA75]"
              >
                <div className="flex h-48 items-center justify-center overflow-hidden bg-white sm:h-56">
                  {category.image ? (
                    <img
                      src={category.image}
                      alt={category.name}
                      loading="lazy"
                      className="h-full w-full object-contain p-6 transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <span className="text-sm font-semibold text-[#16264C]">
                      {category.name}
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between gap-3 p-5">
                  <div>
                    <h3 className="text-base font-bold text-white">
                      {category.name}
                    </h3>
                    <p className="mt-1 text-xs text-white/55">
                      {category.description}
                    </p>
                  </div>

                  <ArrowUpRight
                    size={19}
                    className="shrink-0 text-[#16264C] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="px-3 pb-14 pt-12 sm:px-5 sm:pb-20 sm:pt-16 lg:px-8">
          <div className="rounded-xl bg-[#F58A1F] px-6 py-12 text-center text-[#16264C] sm:px-10 sm:py-16">
            <p className="text-xs font-bold tracking-[0.18em]">
              YOUR NEXT DISCOVERY STARTS HERE
            </p>

            <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-extrabold leading-tight sm:text-5xl">
              Find something you'll love.
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#16264C]/75 sm:text-base">
              Explore our collections and discover products from
              across ShopSphere.
            </p>

           <Link
  to="/shop"
  className="mt-8 inline-flex min-h-12 items-center gap-3 rounded-md bg-white px-7 py-3 text-sm font-bold text-[#16264C] transition-colors hover:bg-[#2EAA75] hover:text-white"
>
  Start Exploring
  <ArrowRight size={17} />
</Link>
          </div>
        </section>

      </div>
    </main>
  );
}

export default About;
