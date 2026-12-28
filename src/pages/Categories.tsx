
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Dumbbell,
  Footprints,
  Headphones,
  House,
  Shirt,
  Watch,
  Flower2,
} from "lucide-react";

import { products } from "../data/products";

const categoryIcons = [
  { name: "Footwear", Icon: Footprints },
  { name: "Bags", Icon: BriefcaseBusiness },
  { name: "Accessories", Icon: Watch },
  { name: "Electronics", Icon: Headphones },
  { name: "Clothing", Icon: Shirt },
  { name: "Home & Kitchen", Icon: House },
  { name: "Beauty & Personal Care", Icon: Flower2 },
  { name: "Sports & Fitness", Icon: Dumbbell },
];

function Categories() {
  return (
    <main className="min-h-screen w-full bg-white px-[2px] pb-14 pt-9 sm:pt-12">
      <div className="mx-auto w-full max-w-[1600px]">
        <section className="mb-9 border-b border-[#E9D6B1] px-3 pb-8 sm:mb-12 sm:px-5 sm:pb-10">
          <p className="text-xs font-bold tracking-[0.16em] text-[#16264C]">
            SHOP BY CATEGORY
          </p>

          <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-[#16264C] sm:text-5xl">
                Explore Categories
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-[#16264C]/65 sm:text-base">
                Browse our collections and discover products that fit
                your everyday lifestyle.
              </p>
            </div>
<Link
  to="/shop"
  className="inline-flex items-center gap-2 rounded-md bg-[#F58A1F] px-4 py-3 text-sm font-semibold !text-white transition-colors hover:bg-[#16264C] hover:!text-white"
>
  View All Products
  <ArrowUpRight size={16} />
</Link>
          </div>
        </section>

        <section className="px-2 sm:px-3">
          <div className="mb-5 flex items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-[#16264C] sm:text-xl">
              Browse Collections
            </h2>

            <span className="text-xs font-medium text-[#16264C]/55">
              {categoryIcons.length} Categories
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
            {categoryIcons.map(({ name, Icon }) => {
              const count = products.filter(
                (product) => product.category === name,
              ).length;

              return (
                <Link
                  key={name}
                  to={`/shop?category=${encodeURIComponent(name)}`}
                  className="group flex min-h-[155px] flex-col justify-between rounded-lg border border-[#E9D6B1] bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F58A1F] hover:shadow-md hover:shadow-[#16264C]/5 sm:min-h-[180px] sm:p-5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-md bg-[#E9D6B1]/40 text-[#16264C] transition-colors group-hover:bg-[#F58A1F]">
                      <Icon size={21} strokeWidth={1.8} />
                    </div>

                    <ArrowUpRight
                      size={17}
                      strokeWidth={1.8}
                      className="text-[#16264C]/40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#16264C]"
                    />
                  </div>

                  <div className="mt-6">
                    <h3 className="text-sm font-bold leading-5 text-[#16264C] sm:text-base">
                      {name}
                    </h3>

                    <p className="mt-1.5 text-xs text-[#16264C]/55">
                      {count} {count === 1 ? "Product" : "Products"}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}

export default Categories;
