
import { Link } from "react-router-dom";
import {
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  ArrowRight,
} from "lucide-react";

import { useShop } from "../context/ShopContext";

function Cart() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    subtotal,
  } = useShop();

  const shipping = subtotal >= 2999 || subtotal === 0 ? 0 : 99;
  const total = subtotal + shipping;

  const formatPrice = (price: number) =>
    `₹${price.toLocaleString("en-IN")}`;

  if (cart.length === 0) {
    return (
      <main className="flex min-h-[65vh] w-full min-w-0 flex-col items-center justify-center px-4 py-12 text-center">
        <div className="mb-6 rounded-full bg-gray-100 p-5 sm:p-6">
          <ShoppingBag
            size={40}
            className="text-gray-500 sm:h-[42px] sm:w-[42px]"
          />
        </div>

        <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
          Your cart is empty
        </h1>

        <p className="mt-3 max-w-md text-sm leading-6 text-gray-500 sm:text-base">
          Looks like you haven't added anything to your cart yet.
        </p>

        <Link
          to="/shop"
          className="mt-7 inline-flex max-w-full items-center justify-center gap-2 rounded-lg bg-gray-900 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-gray-700 sm:px-6"
        >
          Continue Shopping
          <ArrowRight size={18} className="shrink-0" />
        </Link>
      </main>
    );
  }

  return (
    <main className="w-full min-w-0 bg-white">
      <section className="mx-auto w-full max-w-7xl min-w-0 px-4 py-9 sm:px-6 sm:py-12 lg:px-8">
        <div className="mb-8 min-w-0 sm:mb-10">
          <p className="text-sm font-medium text-gray-500">
            Your Shopping Bag
          </p>

          <h1 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
            Shopping Cart
          </h1>

          <p className="mt-2 text-sm leading-6 text-gray-500 sm:text-base">
            You have {cart.length} different products in your cart.
          </p>
        </div>

        <div className="grid w-full min-w-0 grid-cols-1 items-start gap-7 lg:grid-cols-3 lg:gap-10">
          <div className="min-w-0 space-y-4 lg:col-span-2 lg:space-y-5">
            {cart.map((item) => (
              <article
                key={item.id}
                className="flex min-w-0 flex-col gap-4 rounded-xl border border-gray-200 bg-white p-3 sm:flex-row sm:gap-5 sm:p-4"
              >
                <Link
                  to={`/product/${item.id}`}
                  className="block w-full shrink-0 sm:w-28 md:w-32"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="aspect-[16/10] w-full rounded-lg bg-gray-100 object-cover sm:aspect-square"
                  />
                </Link>

                <div className="flex min-w-0 flex-1 flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div className="min-w-0">
                    <p className="truncate text-xs text-gray-500 sm:text-sm">
                      {item.category}
                    </p>

                    <Link
                      to={`/product/${item.id}`}
                      className="mt-1 block break-words text-sm font-semibold text-gray-900 transition-colors hover:text-gray-600 sm:text-base"
                    >
                      {item.name}
                    </Link>

                    <p className="mt-2 text-sm font-semibold text-gray-900 sm:text-base">
                      {formatPrice(item.price)}
                    </p>
                  </div>

                  <div className="flex min-w-0 flex-wrap items-center justify-between gap-3 sm:flex-col sm:items-end sm:gap-3">
                    <div className="flex shrink-0 items-center rounded-lg border border-gray-200">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        disabled={item.quantity <= 1}
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="flex h-9 w-9 items-center justify-center text-gray-700 transition-colors hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <Minus size={16} />
                      </button>

                      <span className="min-w-9 text-center text-sm font-medium tabular-nums">
                        {item.quantity}
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        aria-label={`Increase quantity of ${item.name}`}
                        className="flex h-9 w-9 items-center justify-center text-gray-700 transition-colors hover:bg-gray-100"
                      >
                        <Plus size={16} />
                      </button>
                    </div>

                    <p className="text-sm font-semibold text-gray-900 sm:text-base">
                      {formatPrice(item.price * item.quantity)}
                    </p>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-red-500 transition-colors hover:text-red-700 sm:text-sm"
                    >
                      <Trash2 size={15} />
                      Remove
                    </button>
                  </div>
                </div>
              </article>
            ))}

            <Link
              to="/shop"
              className="inline-flex items-center gap-2 pt-2 text-sm font-medium text-gray-600 transition-colors hover:text-gray-900"
            >
              <ArrowRight size={16} className="rotate-180" />
              Continue Shopping
            </Link>
          </div>

          <aside className="h-fit min-w-0 rounded-xl border border-gray-200 bg-white p-4 sm:p-6 lg:sticky lg:top-24">
            <h2 className="text-lg font-bold text-gray-900 sm:text-xl">
              Order Summary
            </h2>

            <div className="mt-5 space-y-4 text-sm sm:mt-6">
              <div className="flex min-w-0 items-center justify-between gap-3 text-gray-600">
                <span>Subtotal</span>
                <span className="shrink-0 font-medium">
                  {formatPrice(subtotal)}
                </span>
              </div>

              <div className="flex min-w-0 items-center justify-between gap-3 text-gray-600">
                <span>Shipping</span>
                <span className="shrink-0 font-medium">
                  {shipping === 0 ? "Free" : formatPrice(shipping)}
                </span>
              </div>

              {subtotal > 0 && subtotal < 2999 && (
                <p className="break-words text-xs leading-5 text-gray-500">
                  Add {formatPrice(2999 - subtotal)} more to get free shipping.
                </p>
              )}

              <div className="border-t border-gray-200 pt-4">
                <div className="flex items-center justify-between gap-3 text-base font-bold text-gray-900">
                  <span>Total</span>
                  <span className="shrink-0">
                    {formatPrice(total)}
                  </span>
                </div>
              </div>
            </div>

            <Link
              to="/checkout"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-gray-900 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-gray-700 sm:mt-7"
            >
              Proceed to Checkout
              <ArrowRight size={18} />
            </Link>

            <p className="mt-4 text-center text-xs text-gray-500">
              Secure checkout experience
            </p>
          </aside>
        </div>
      </section>
    </main>
  );
}

export default Cart;
