
import { useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  Clock,
  MapPin,
  Package,
  PackageCheck,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { Link } from "react-router-dom";

const deliverySteps = [
  {
    number: "01",
    title: "Order Placed",
    description: "Your order details are received and prepared for processing.",
    icon: Package,
  },
  {
    number: "02",
    title: "Order Processing",
    description: "Your items are prepared for dispatch.",
    icon: PackageCheck,
  },
  {
    number: "03",
    title: "Ready for Dispatch",
    description: "Your order is prepared for the shipping process.",
    icon: Truck,
  },
  {
    number: "04",
    title: "Delivery",
    description: "Your package is delivered to your provided address.",
    icon: MapPin,
  },
];

const faqs = [
  {
    question: "How long does delivery take?",
    answer:
      "Delivery timelines may vary depending on your location and order details. An estimated delivery timeline should be communicated when a confirmed shipping service is available.",
  },
  {
    question: "Can I change my delivery address?",
    answer:
      "Please review your delivery address before completing checkout. Address changes after an order is placed may not be possible.",
  },
  {
    question: "How can I track my order?",
    answer:
      "Live order tracking is not currently available on ShopSphere. We will introduce tracking information when the feature becomes available.",
  },
  {
    question: "What happens if my package is delayed?",
    answer:
      "Delivery delays can depend on the shipping location and delivery service. Please contact us if you need assistance with a shipping-related question.",
  },
  {
    question: "Is shipping free?",
    answer:
      "Shipping charges and any applicable delivery offers should be checked during checkout. No fixed shipping fee or free-delivery offer is currently guaranteed.",
  },
];

function Shipping() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main className="min-h-screen bg-white text-[#16264C]">
      <section className="border-b border-[#E9D6B1] px-4 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.75fr] lg:items-center">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#F58A1F]">
              Shipping Information
            </p>

            <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Getting your order to you, made simple.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-[#16264C]/65">
              Find helpful information about the shipping process, delivery
              expectations, and the steps involved in getting your order to
              your doorstep.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#16264C] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#F58A1F]"
              >
                Contact Support
                <ArrowRight size={17} />
              </Link>

              <Link
                to="/address"
                className="inline-flex items-center gap-2 rounded-lg border border-[#E9D6B1] px-5 py-3 text-sm font-semibold text-[#16264C] transition-colors hover:border-[#F58A1F] hover:text-[#F58A1F]"
              >
                Manage Address
              </Link>
            </div>
          </div>

          <div className="flex min-h-[280px] flex-col items-center justify-center rounded-2xl border border-[#E9D6B1] bg-[#E9D6B1]/20 p-8 text-center sm:min-h-[340px]">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white text-[#16264C]">
              <Truck size={52} strokeWidth={1.4} />
            </div>

            <h2 className="mt-6 text-2xl font-bold">
              Your order journey
            </h2>

            <p className="mt-3 max-w-sm text-sm leading-7 text-[#16264C]/65">
              A clear overview of the steps involved in preparing and
              delivering your order.
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#F58A1F]">
              Delivery Process
            </p>

            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              How shipping works
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#16264C]/65">
              Here's a simple overview of the journey from placing an order
              to receiving your package.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {deliverySteps.map((step) => {
              const Icon = step.icon;

              return (
                <article
                  key={step.number}
                  className="rounded-xl border border-[#E9D6B1] bg-white p-6 transition-colors hover:border-[#F58A1F]"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#E9D6B1]/40 text-[#16264C]">
                      <Icon size={23} />
                    </div>

                    <span className="text-2xl font-bold text-[#F58A1F]/70">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold">{step.title}</h3>

                  <p className="mt-3 text-sm leading-7 text-[#16264C]/65">
                    {step.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-[#E9D6B1] bg-[#E9D6B1]/20 px-4 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#F58A1F]">
              Important Information
            </p>

            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Before your order arrives
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#16264C]/65">
              A few things to keep in mind when placing and receiving an order.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <article className="rounded-xl border border-[#E9D6B1] bg-white p-6">
              <Clock size={27} className="text-[#F58A1F]" />
              <h3 className="mt-5 text-lg font-bold">
                Delivery Estimates
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#16264C]/65">
                Delivery estimates can vary by destination and shipping
                arrangements. Check the available information during checkout.
              </p>
            </article>

            <article className="rounded-xl border border-[#E9D6B1] bg-white p-6">
              <MapPin size={27} className="text-[#F58A1F]" />
              <h3 className="mt-5 text-lg font-bold">
                Correct Address
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#16264C]/65">
                Always provide a complete address, correct PIN code, and
                reachable phone number during checkout.
              </p>
            </article>

            <article className="rounded-xl border border-[#E9D6B1] bg-white p-6">
              <ShieldCheck size={27} className="text-[#F58A1F]" />
              <h3 className="mt-5 text-lg font-bold">
                Delivery Assistance
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#16264C]/65">
                If you have questions about shipping or delivery, contact
                our support team for assistance.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-9 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#F58A1F]">
              Frequently Asked Questions
            </p>

            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Shipping FAQs
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#16264C]/65">
              Quick answers to common shipping and delivery questions.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={faq.question}
                className="overflow-hidden rounded-xl border border-[#E9D6B1] bg-white"
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenFaq(openFaq === index ? null : index)
                  }
                  aria-expanded={openFaq === index}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:text-[#F58A1F] sm:px-6"
                >
                  <span className="text-sm font-semibold sm:text-base">
                    {faq.question}
                  </span>

                  <ChevronDown
                    size={19}
                    className={`shrink-0 transition-transform ${
                      openFaq === index ? "rotate-180 text-[#F58A1F]" : ""
                    }`}
                  />
                </button>

                {openFaq === index && (
                  <div className="border-t border-[#E9D6B1] px-5 py-5 text-sm leading-7 text-[#16264C]/65 sm:px-6">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#E9D6B1] px-4 py-14 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 rounded-2xl bg-[#16264C] p-7 text-white sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">
              Still have shipping questions?
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-white/70">
              Get in touch with us and we'll help you with your questions.
            </p>
          </div>

          <Link
            to="/contact"
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-lg bg-[#F58A1F] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-[#16264C]"
          >
            Contact Us
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Shipping;
