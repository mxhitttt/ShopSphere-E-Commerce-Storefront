
import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  RotateCcw,
  Package,
  Info,
  MessageSquare,
  Sparkles,
  Tag,
} from "lucide-react";

import { products } from "../data/products";
import { useShop } from "../context/ShopContext";
import ProductReviews from "../components/products/ProductReviews";

function ProductDetails() {
  const { id } = useParams();
  const product = products.find((item) => item.id === Number(id));

  const [quantity, setQuantity] = useState(1);
  const [cartMessage, setCartMessage] = useState(false);

  const { addToCart, wishlistIds, toggleWishlist } = useShop();

  const relatedProducts = useMemo(() => {
    if (!product) return [];

    const sameCategory = products.filter(
      (item) =>
        item.id !== product.id && item.category === product.category,
    );

    const otherProducts = products.filter(
      (item) =>
        item.id !== product.id && item.category !== product.category,
    );

    return [...sameCategory, ...otherProducts].slice(0, 8);
  }, [product]);

  const formatPrice = (price: number) =>
    `₹${price.toLocaleString("en-IN")}`;

  if (!product) {
    return (
<section className="grid min-h-[60vh] w-full place-items-center bg-white px-1 text-center">
        <div className="w-full rounded-2xl border border-[#E9D6B1] p-8">
          <ShoppingBag size={38} className="mx-auto text-[#F58A1F]" />
          <h1 className="mt-4 text-2xl font-extrabold text-[#16264C]">
            Product Not Found
          </h1>
          <p className="mt-2 text-sm text-[#16264C]/60">
            The product you're looking for doesn't exist.
          </p>
          <Link
            to="/shop"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#16264C] px-5 py-3 text-sm font-bold text-white hover:bg-[#F58A1F] hover:text-[#16264C]"
          >
            <ArrowLeft size={17} />
            Back to Shop
          </Link>
        </div>
      </section>
    );
  }

  const isWishlisted = wishlistIds.includes(product.id);
 const isInStock = true;

  const handleAddToCart = () => {
    if (!isInStock) return;

    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }

    setCartMessage(true);
    window.setTimeout(() => setCartMessage(false), 2200);
  };

  return (
   <main className="w-full min-w-0 bg-white px-1 text-[#16264C]">
      <section className="pb-7 pt-4 sm:pb-10 sm:pt-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex min-w-0 flex-wrap items-center gap-1.5 text-xs text-[#16264C]/55">
            <Link to="/" className="transition-colors hover:text-[#F58A1F]">
              Home
            </Link>
            <ChevronRight size={13} />
            <Link
              to="/shop"
              className="transition-colors hover:text-[#F58A1F]"
            >
              Shop
            </Link>
            <ChevronRight size={13} />
            <span className="font-semibold text-[#16264C]">
              {product.category}
            </span>
          </div>

          <Link
            to="/shop"
            className="inline-flex shrink-0 items-center gap-1.5 text-xs font-bold text-[#16264C] transition-colors hover:text-[#F58A1F]"
          >
            <ArrowLeft size={15} />
            Back to Shop
          </Link>
        </div>

        <div className="grid min-w-0 grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-7">
          <div className="min-w-0">
            <div className="relative overflow-hidden rounded-2xl border border-[#E9D6B1] bg-[#E9D6B1]/20">
              <div className="absolute left-3 top-3 z-10 flex items-center gap-1.5 rounded-lg border border-[#E9D6B1] bg-white px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-[#16264C] shadow-sm">
                <Tag size={12} className="text-[#F58A1F]" />
                {product.category}
              </div>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={
                  isWishlisted
                    ? "Remove from wishlist"
                    : "Add to wishlist"
                }
                className={`absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border bg-white shadow-sm transition-colors ${
                  isWishlisted
                    ? "border-[#F58A1F] text-[#F58A1F]"
                    : "border-[#E9D6B1] text-[#16264C] hover:border-[#F58A1F] hover:text-[#F58A1F]"
                }`}
              >
                <Heart
                  size={19}
                  fill={isWishlisted ? "currentColor" : "none"}
                />
              </button>

              <div className="flex aspect-square w-full items-center justify-center p-5 sm:p-9">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-contain transition-transform duration-500 hover:scale-105"
                />
              </div>

              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                <span className="rounded-lg border border-[#E9D6B1] bg-white/95 px-3 py-2 text-[10px] font-bold text-[#16264C]">
                  ShopSphere Product
                </span>
                <span
                  className={`rounded-lg px-3 py-2 text-[10px] font-bold ${
                    isInStock
                      ? "bg-[#16264C] text-white"
                      : "bg-[#F58A1F] text-[#16264C]"
                  }`}
                >
                  {isInStock ? "In Stock" : "Out of Stock"}
                </span>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2">
              <div className="rounded-xl border border-[#E9D6B1] bg-white p-3 text-center">
                <ShieldCheck
                  size={19}
                  className="mx-auto text-[#F58A1F]"
                />
                <p className="mt-2 text-[10px] font-bold text-[#16264C] sm:text-xs">
                  Secure Shopping
                </p>
              </div>

              <div className="rounded-xl border border-[#E9D6B1] bg-white p-3 text-center">
                <Truck size={19} className="mx-auto text-[#F58A1F]" />
                <p className="mt-2 text-[10px] font-bold text-[#16264C] sm:text-xs">
                  Easy Shopping
                </p>
              </div>

              <div className="rounded-xl border border-[#E9D6B1] bg-white p-3 text-center">
                <RotateCcw
                  size={19}
                  className="mx-auto text-[#F58A1F]"
                />
                <p className="mt-2 text-[10px] font-bold text-[#16264C] sm:text-xs">
                  Easy Management
                </p>
              </div>
            </div>
          </div>

          <div className="min-w-0">
            <div className="rounded-2xl border border-[#E9D6B1] bg-white p-4 sm:p-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#E9D6B1]/45 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#16264C]">
                  {product.category}
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#16264C]/55">
                  <CheckCircle2 size={13} className="text-[#F58A1F]" />
                  ShopSphere Collection
                </span>
              </div>

              <h1 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-[#16264C] sm:text-3xl xl:text-[34px]">
                {product.name}
              </h1>

              {product.rating > 0 ? (
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <div className="flex items-center gap-1 rounded-lg bg-[#E9D6B1]/40 px-2.5 py-1.5 text-sm font-bold text-[#16264C]">
                    {product.rating.toFixed(1)}
                    <Star
                      size={15}
                      fill="currentColor"
                      className="text-[#F58A1F]"
                    />
                  </div>
                  <a
                    href="#reviews"
                    className="text-xs font-semibold text-[#16264C]/60 underline decoration-[#E9D6B1] underline-offset-4 hover:text-[#F58A1F]"
                  >
                    View customer reviews
                  </a>
                </div>
              ) : (
                <a
                  href="#reviews"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#16264C]/60 hover:text-[#F58A1F]"
                >
                  <MessageSquare size={14} />
                  Be the first to review this product
                </a>
              )}

              <div className="mt-5 rounded-xl border border-[#E9D6B1] bg-[#E9D6B1]/15 p-4">
                <p className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#16264C]/55">
                  Product Price
                </p>

                <div className="mt-1 flex flex-wrap items-end justify-between gap-2">
                  <p className="text-3xl font-extrabold tracking-tight text-[#F58A1F] sm:text-4xl">
                    {formatPrice(product.price)}
                  </p>
                  <span className="rounded-lg bg-white px-3 py-1.5 text-[10px] font-semibold text-[#16264C]/60">
                    Price shown in INR
                  </span>
                </div>

                <p className="mt-2 text-xs text-[#16264C]/55">
                  Product price displayed by ShopSphere.
                </p>
              </div>

              <div className="mt-5">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <h2 className="text-sm font-bold text-[#16264C]">
                    Product Information
                  </h2>
                  <span className="text-[10px] font-medium text-[#16264C]/45">
                    Product details
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-xl border border-[#E9D6B1] p-3">
                    <div className="flex items-center gap-2 text-[#F58A1F]">
                      <Package size={16} />
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#16264C]/55">
                        Product ID
                      </span>
                    </div>
                    <p className="mt-2 text-sm font-bold text-[#16264C]">
                      #{product.id}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#E9D6B1] p-3">
                    <div className="flex items-center gap-2 text-[#F58A1F]">
                      <Tag size={16} />
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#16264C]/55">
                        Category
                      </span>
                    </div>
                    <p className="mt-2 truncate text-sm font-bold text-[#16264C]">
                      {product.category}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#E9D6B1] p-3">
                    <div className="flex items-center gap-2 text-[#F58A1F]">
                      <Sparkles size={16} />
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#16264C]/55">
                        Color
                      </span>
                    </div>
                    <p className="mt-2 truncate text-sm font-bold text-[#16264C]">
                      {product.color}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#E9D6B1] p-3">
                    <div className="flex items-center gap-2 text-[#F58A1F]">
                      <CheckCircle2 size={16} />
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#16264C]/55">
                        Availability
                      </span>
                    </div>
                    <p
                      className={`mt-2 text-sm font-bold ${
                        isInStock ? "text-[#16264C]" : "text-[#F58A1F]"
                      }`}
                    >
                     {"Available"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 border-t border-[#E9D6B1] pt-5">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-sm font-bold text-[#16264C]">
                    Select Quantity
                  </h2>
                  <span className="text-[10px] text-[#16264C]/50">
                    {isInStock ? "Choose your quantity" : "Currently unavailable"}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex h-11 items-center overflow-hidden rounded-xl border border-[#E9D6B1]">
                    <button
                      type="button"
                      onClick={() =>
                        setQuantity((current) => Math.max(1, current - 1))
                      }
                      disabled={quantity <= 1}
                      aria-label="Decrease quantity"
                      className="flex h-full w-11 items-center justify-center text-[#16264C] transition-colors hover:bg-[#E9D6B1]/40 disabled:opacity-30"
                    >
                      <Minus size={16} />
                    </button>

                    <span className="min-w-10 text-center text-sm font-bold tabular-nums text-[#16264C]">
                      {quantity}
                    </span>

                  <button
  type="button"
  onClick={() => setQuantity((current) => current + 1)}
  aria-label="Increase quantity"
  className="flex h-full w-11 items-center justify-center text-[#16264C] transition-colors hover:bg-[#E9D6B1]/40"
>
  <Plus size={16} />
</button>
                  </div>

                  <p className="text-xs text-[#16264C]/60">
                    Subtotal{" "}
                    <span className="text-sm font-extrabold text-[#16264C]">
                      {formatPrice(product.price * quantity)}
                    </span>
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={!isInStock}
                  className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#16264C] px-4 py-3 text-sm font-bold text-white transition-all hover:bg-[#F58A1F] hover:text-[#16264C] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <ShoppingBag size={18} />
                  {cartMessage
                    ? "Added to Cart"
                    : isInStock
                      ? "Add to Cart"
                      : "Out of Stock"}
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  className={`flex min-h-12 items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-bold transition-colors ${
                    isWishlisted
                      ? "border-[#F58A1F] bg-[#E9D6B1]/35 text-[#16264C]"
                      : "border-[#E9D6B1] bg-white text-[#16264C] hover:border-[#F58A1F] hover:bg-[#E9D6B1]/20"
                  }`}
                >
                  <Heart
                    size={18}
                    fill={isWishlisted ? "currentColor" : "none"}
                    className={isWishlisted ? "text-[#F58A1F]" : ""}
                  />
                  {isWishlisted ? "Wishlisted" : "Add to Wishlist"}
                </button>
              </div>

              {cartMessage && (
                <div
                  role="status"
                  className="mt-3 flex items-center gap-2 rounded-xl border border-[#E9D6B1] bg-[#E9D6B1]/30 px-3 py-2.5 text-xs font-semibold text-[#16264C]"
                >
                  <CheckCircle2 size={16} className="text-[#F58A1F]" />
                  Product successfully added to your cart.
                  <Link to="/cart" className="ml-auto underline">
                    View Cart
                  </Link>
                </div>
              )}
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="rounded-xl border border-[#E9D6B1] bg-white p-3">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={17} className="text-[#F58A1F]" />
                  <p className="text-xs font-bold text-[#16264C]">
                    Secure Shopping
                  </p>
                </div>
                <p className="mt-1.5 text-[10px] leading-4 text-[#16264C]/55">
                  Manage your shopping with your ShopSphere account.
                </p>
              </div>

              <div className="rounded-xl border border-[#E9D6B1] bg-white p-3">
                <div className="flex items-center gap-2">
                  <Heart size={17} className="text-[#F58A1F]" />
                  <p className="text-xs font-bold text-[#16264C]">
                    Save for Later
                  </p>
                </div>
                <p className="mt-1.5 text-[10px] leading-4 text-[#16264C]/55">
                  Keep products in your wishlist for easy access.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#E9D6B1] bg-[#E9D6B1]/15 py-7 sm:py-9">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[1.7px] text-[#F58A1F]">
              Explore More
            </p>
            <h2 className="mt-1 text-xl font-extrabold text-[#16264C] sm:text-2xl">
              You May Also Like
            </h2>
            <p className="mt-1 text-xs text-[#16264C]/55">
              Discover more products from ShopSphere.
            </p>
          </div>

          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#16264C] transition-colors hover:text-[#F58A1F]"
          >
            Explore All Products
            <ArrowRight size={15} />
          </Link>
        </div>

        {relatedProducts.length > 0 ? (
          <div className="group relative overflow-hidden">
            <div className="product-marquee-track flex w-max gap-4">
              {[0, 1].map((copy) => (
                <div
                  key={copy}
                  className="flex shrink-0 gap-4 pr-0"
                  aria-hidden={copy === 1}
                >
                  {relatedProducts.map((item) => {
                    const itemWishlisted = wishlistIds.includes(item.id);

                    return (
                      <article
                        key={`${copy}-${item.id}`}
                        className="w-[205px] shrink-0 overflow-hidden rounded-xl border border-[#E9D6B1] bg-white transition-shadow hover:shadow-lg sm:w-[225px]"
                      >
                        <div className="relative">
                          <Link
                            to={`/product/${item.id}`}
                            tabIndex={copy === 1 ? -1 : 0}
                            className="flex aspect-square items-center justify-center overflow-hidden bg-[#E9D6B1]/20 p-4"
                          >
                            <img
                              src={item.image}
                              alt={item.name}
                              loading="lazy"
                              className="h-full w-full object-contain transition-transform duration-300 hover:scale-105"
                            />
                          </Link>

                          <button
                            type="button"
                            onClick={() => toggleWishlist(item.id)}
                            aria-label={
                              itemWishlisted
                                ? `Remove ${item.name} from wishlist`
                                : `Add ${item.name} to wishlist`
                            }
                            tabIndex={copy === 1 ? -1 : 0}
                            className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full border border-[#E9D6B1] bg-white text-[#16264C] transition-colors hover:text-[#F58A1F]"
                          >
                            <Heart
                              size={16}
                              fill={
                                itemWishlisted ? "currentColor" : "none"
                              }
                              className={
                                itemWishlisted ? "text-[#F58A1F]" : ""
                              }
                            />
                          </button>
                        </div>

                        <div className="p-3">
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#F58A1F]">
                            {item.category}
                          </p>

                          <Link
                            to={`/product/${item.id}`}
                            tabIndex={copy === 1 ? -1 : 0}
                            className="mt-1 block min-h-10 text-xs font-bold leading-5 text-[#16264C] hover:text-[#F58A1F]"
                          >
                            {item.name}
                          </Link>

                          {item.rating > 0 && (
                            <div className="mt-2 flex items-center gap-1 text-[10px] font-semibold text-[#16264C]">
                              <Star
                                size={12}
                                fill="currentColor"
                                className="text-[#F58A1F]"
                              />
                              {item.rating.toFixed(1)}
                            </div>
                          )}

                          <div className="mt-2 flex items-center justify-between gap-2">
                            <p className="text-sm font-extrabold text-[#16264C]">
                              {formatPrice(item.price)}
                            </p>

                            <button
                              type="button"
                              tabIndex={copy === 1 ? -1 : 0}
                              onClick={() => addToCart(item)}
                          disabled={false}
                              aria-label={`Add ${item.name} to cart`}
                              className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#16264C] text-white transition-colors hover:bg-[#F58A1F] hover:text-[#16264C] disabled:opacity-40"
                            >
                              <ShoppingBag size={15} />
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="rounded-xl border border-[#E9D6B1] bg-white p-6 text-center text-sm text-[#16264C]/60">
            More products are coming soon.
          </div>
        )}

        <div className="mt-4 flex items-center justify-center gap-2 text-[10px] font-medium text-[#16264C]/45">
          <span className="h-1.5 w-1.5 rounded-full bg-[#F58A1F]" />
          Keep exploring more products
          <span className="h-1.5 w-1.5 rounded-full bg-[#F58A1F]" />
        </div>
      </section>

      <section className="py-8 sm:py-10">
        <div className="mb-5">
          <p className="text-[10px] font-bold uppercase tracking-[1.7px] text-[#F58A1F]">
            More About This Item
          </p>
          <h2 className="mt-1 text-xl font-extrabold text-[#16264C] sm:text-2xl">
            Product Details
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-2xl border border-[#E9D6B1] bg-white p-4 sm:p-5">
            <div className="flex items-center gap-2">
              <Info size={19} className="text-[#F58A1F]" />
              <h3 className="text-sm font-bold text-[#16264C]">
                About This Product
              </h3>
            </div>

            <p className="mt-3 text-sm leading-7 text-[#16264C]/70">
              Explore the {product.name} from our {product.category} collection.
              Review the product information, check its listed color and
              availability, and add it to your cart or wishlist whenever
              you're ready.
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <div className="rounded-xl bg-[#E9D6B1]/25 p-3">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#16264C]/50">
                  Product Name
                </p>
                <p className="mt-1 text-xs font-bold text-[#16264C]">
                  {product.name}
                </p>
              </div>

              <div className="rounded-xl bg-[#E9D6B1]/25 p-3">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#16264C]/50">
                  Product Color
                </p>
                <p className="mt-1 text-xs font-bold text-[#16264C]">
                  {product.color}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E9D6B1] bg-white p-4 sm:p-5">
            <h3 className="text-sm font-bold text-[#16264C]">
              Shopping at ShopSphere
            </h3>

            <div className="mt-4 space-y-4">
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E9D6B1]/40 text-[#F58A1F]">
                  <ShoppingBag size={17} />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#16264C]">
                    Easy Cart Management
                  </p>
                  <p className="mt-1 text-[11px] leading-5 text-[#16264C]/55">
                    Add products and manage quantities from your cart.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E9D6B1]/40 text-[#F58A1F]">
                  <Heart size={17} />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#16264C]">
                    Personal Wishlist
                  </p>
                  <p className="mt-1 text-[11px] leading-5 text-[#16264C]/55">
                    Save products and revisit them whenever you like.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E9D6B1]/40 text-[#F58A1F]">
                  <MessageSquare size={17} />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#16264C]">
                    Customer Reviews
                  </p>
                  <p className="mt-1 text-[11px] leading-5 text-[#16264C]/55">
                    Read feedback and share your own product experience.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProductReviews productId={product.id} />
    </main>
  );
}

export default ProductDetails;
