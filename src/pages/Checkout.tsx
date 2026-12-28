
import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Lock, ShoppingBag } from "lucide-react";

import { useShop } from "../context/ShopContext";

function Checkout() {
  const { cart, subtotal } = useShop();
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [submitted, setSubmitted] = useState(false);

  const shipping = subtotal >= 2999 || subtotal === 0 ? 0 : 99;
  const total = subtotal + shipping;

  const formatPrice = (price: number) =>
    `₹${price.toLocaleString("en-IN")}`;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  if (cart.length === 0) {
    return (
      <main className="grid min-h-[60vh] w-full min-w-0 place-items-center px-4 py-12 text-center">
        <div className="w-full max-w-md min-w-0">
          <ShoppingBag size={44} className="mx-auto text-gray-600 sm:h-12 sm:w-12" />

          <h1 className="mt-5 text-2xl font-bold text-gray-900 sm:text-3xl">
            Your cart is empty
          </h1>

          <p className="mt-3 text-sm leading-6 text-gray-500 sm:text-base">
            Add some products before proceeding to checkout.
          </p>

          <Link
            to="/shop"
            className="mt-6 inline-flex max-w-full items-center justify-center rounded-lg bg-gray-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-gray-700 sm:text-base"
          >
            Explore Products
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="w-full min-w-0 bg-gray-50">
      <section className="mx-auto w-full max-w-7xl min-w-0 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="mb-7 sm:mb-10">
          <p className="text-xs font-medium text-gray-500 sm:text-sm">
            ShopSphere / Checkout
          </p>

          <h1 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">
            Checkout
          </h1>

          <p className="mt-2 text-sm leading-6 text-gray-500 sm:text-base">
            Complete your delivery and payment details.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid min-w-0 grid-cols-1 items-start gap-6 lg:grid-cols-3 lg:gap-8"
        >
          <div className="grid min-w-0 gap-5 sm:gap-7 lg:col-span-2">
            <div className="min-w-0 rounded-xl border border-gray-200 bg-white p-4 sm:p-7">
              <h2 className="text-lg font-bold text-gray-900 sm:text-xl">
                Contact Information
              </h2>

              <div className="mt-5 grid min-w-0 grid-cols-1 gap-4 sm:mt-6 sm:grid-cols-2 sm:gap-5">
                <div className="grid min-w-0 gap-2">
                  <label htmlFor="fullName" className="text-sm font-medium text-gray-700">
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    placeholder="Enter your full name"
                    required
                    className="w-full min-w-0 rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none transition focus:border-gray-900 sm:px-4 sm:text-base"
                  />
                </div>

                <div className="grid min-w-0 gap-2">
                  <label htmlFor="email" className="text-sm font-medium text-gray-700">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    required
                    className="w-full min-w-0 rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none transition focus:border-gray-900 sm:px-4 sm:text-base"
                  />
                </div>

                <div className="grid min-w-0 gap-2 sm:col-span-2">
                  <label htmlFor="phone" className="text-sm font-medium text-gray-700">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="numeric"
                    pattern="[0-9]{10}"
                    maxLength={10}
                    placeholder="10-digit mobile number"
                    title="Enter a valid 10-digit phone number"
                    required
                    className="w-full min-w-0 rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none transition focus:border-gray-900 sm:px-4 sm:text-base"
                  />
                </div>
              </div>
            </div>

            <div className="min-w-0 rounded-xl border border-gray-200 bg-white p-4 sm:p-7">
              <h2 className="text-lg font-bold text-gray-900 sm:text-xl">
                Delivery Address
              </h2>

              <div className="mt-5 grid min-w-0 grid-cols-1 gap-4 sm:mt-6 sm:grid-cols-2 sm:gap-5">
                <div className="grid min-w-0 gap-2 sm:col-span-2">
                  <label htmlFor="address" className="text-sm font-medium text-gray-700">
                    Street Address
                  </label>
                  <input
                    id="address"
                    name="address"
                    type="text"
                    autoComplete="street-address"
                    placeholder="House number, street, area"
                    required
                    className="w-full min-w-0 rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none transition focus:border-gray-900 sm:px-4 sm:text-base"
                  />
                </div>

                <div className="grid min-w-0 gap-2">
                  <label htmlFor="city" className="text-sm font-medium text-gray-700">
                    City
                  </label>
                  <input
                    id="city"
                    name="city"
                    type="text"
                    autoComplete="address-level2"
                    placeholder="Enter city"
                    required
                    className="w-full min-w-0 rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none transition focus:border-gray-900 sm:px-4 sm:text-base"
                  />
                </div>

                <div className="grid min-w-0 gap-2">
                  <label htmlFor="state" className="text-sm font-medium text-gray-700">
                    State
                  </label>
                  <input
                    id="state"
                    name="state"
                    type="text"
                    autoComplete="address-level1"
                    placeholder="Enter state"
                    required
                    className="w-full min-w-0 rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none transition focus:border-gray-900 sm:px-4 sm:text-base"
                  />
                </div>

                <div className="grid min-w-0 gap-2">
                  <label htmlFor="postalCode" className="text-sm font-medium text-gray-700">
                    PIN Code
                  </label>
                  <input
                    id="postalCode"
                    name="postalCode"
                    type="text"
                    autoComplete="postal-code"
                    inputMode="numeric"
                    pattern="[0-9]{6}"
                    maxLength={6}
                    placeholder="6-digit PIN code"
                    required
                    className="w-full min-w-0 rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none transition focus:border-gray-900 sm:px-4 sm:text-base"
                  />
                </div>
              </div>
            </div>

            <div className="min-w-0 rounded-xl border border-gray-200 bg-white p-4 sm:p-7">
              <h2 className="text-lg font-bold text-gray-900 sm:text-xl">
                Payment Method
              </h2>

              <label className="mt-5 flex min-w-0 cursor-pointer items-start gap-3 rounded-lg border border-gray-300 p-3 transition hover:border-gray-500 sm:p-4">
                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={paymentMethod === "cod"}
                  onChange={(event) => setPaymentMethod(event.target.value)}
                  className="mt-1 size-4 shrink-0 accent-gray-900"
                />

                <div className="min-w-0">
                  <p className="text-sm font-semibold text-gray-900 sm:text-base">
                    Cash on Delivery
                  </p>
                  <p className="mt-1 text-xs leading-5 text-gray-500 sm:text-sm">
                    Pay when your order arrives.
                  </p>
                </div>
              </label>
            </div>
          </div>

          <aside className="grid min-w-0 gap-5 rounded-xl border border-gray-200 bg-white p-4 sm:p-7 lg:sticky lg:top-24">
            <h2 className="text-lg font-bold text-gray-900 sm:text-xl">
              Order Summary
            </h2>

            <div className="grid min-w-0 gap-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="grid min-w-0 grid-cols-[56px_minmax(0,1fr)] items-center gap-3 sm:grid-cols-[64px_minmax(0,1fr)_auto]"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="size-14 rounded-lg bg-gray-100 object-cover sm:size-16"
                  />

                  <div className="min-w-0">
                    <p className="break-words text-sm font-semibold text-gray-900">
                      {item.name}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      Quantity: {item.quantity}
                    </p>
                  </div>

                  <p className="col-start-2 text-sm font-semibold text-gray-900 sm:col-start-auto sm:text-right">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid gap-4 border-t border-gray-200 pt-5 text-sm">
              <div className="flex items-center justify-between gap-3 text-gray-600">
                <span>Subtotal</span>
                <span className="shrink-0">{formatPrice(subtotal)}</span>
              </div>

              <div className="flex items-center justify-between gap-3 text-gray-600">
                <span>Shipping</span>
                <span className="shrink-0">
                  {shipping === 0 ? "Free" : formatPrice(shipping)}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-gray-200 pt-4 text-base font-bold text-gray-900">
                <span>Total</span>
                <span className="shrink-0">{formatPrice(total)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-gray-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-gray-700 sm:text-base"
            >
              <Lock size={17} className="shrink-0" />
              Confirm Details
            </button>

            {submitted && (
              <p
                role="status"
                className="break-words rounded-lg bg-amber-50 p-3 text-sm leading-6 text-amber-800"
              >
                Your details passed validation. Actual order placement requires
                backend integration.
              </p>
            )}

            <p className="text-center text-xs leading-5 text-gray-500">
              Review your details before continuing.
            </p>

            <Link
              to="/cart"
              className="flex min-h-10 items-center justify-center gap-2 text-sm font-medium text-gray-600 transition hover:text-gray-900"
            >
              <ArrowLeft size={16} />
              Back to Cart
            </Link>
          </aside>
        </form>
      </section>
    </main>
  );
}

export default Checkout;
