
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Check,
  Code2,
  CreditCard,
  Globe,
  Headphones,
  Mail,
  Package,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Truck,
  UserRound,
} from "lucide-react";
import { Link } from "react-router-dom";

const shopLinks = [
  ["Shop All Products", "/shop"],
  ["New Arrivals", "/new-arrivals"],
  ["Categories", "/categories"],
  ["Best Sellers", "/best-sellers"],
  ["Special Deals", "/deals"],
  ["My Wishlist", "/wishlist"],
];

const customerLinks = [
  ["My Account", "/login"],
  ["My Cart", "/cart"],
  ["Track My Order", "/track-order"],
  ["Shipping Information", "/shipping"],
  ["Returns & Refunds", "/shipping"],
  ["FAQs & Help", "/contact"],
];

const companyLinks = [
  ["About ShopSphere", "/about"],
  ["Contact Us", "/contact"],
  ["Our Story", "/about"],
  ["Why ShopSphere?", "/about"],
  ["Blog & Updates", "/about"],
];

const policyLinks = [
  ["Privacy Policy", "/about"],
  ["Terms & Conditions", "/about"],
  ["Refund Policy", "/shipping"],
  ["Shipping Policy", "/shipping"],
  ["Cookie Policy", "/about"],
];

function Footer() {
  const [copied, setCopied] = useState(false);
  const email = "mxhitttt.09@gmail.com";

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  const currentYear = new Date().getFullYear();

  const renderLinks = (links: string[][]) => (
    <ul className="min-w-0 space-y-3">
      {links.map(([label, to]) => (
        <li key={label} className="min-w-0">
          <Link
            to={to}
            className="group inline-block max-w-full break-words text-sm leading-6 text-white/65 transition-all duration-200 ease-out hover:translate-x-1 hover:text-[#F58A1F] focus-visible:translate-x-1 focus-visible:text-[#F58A1F] focus-visible:outline-none"
          >
            {label}
            <span className="relative block h-[1.5px] w-0 bg-[#F58A1F] transition-all duration-200 ease-out group-hover:w-full group-focus-visible:w-full" />
          </Link>
        </li>
      ))}
    </ul>
  );

  return (
    <footer className="w-full min-w-0 bg-[#16264C] text-white">
      <section className="w-full min-w-0 border-b border-white/10">
        <div className="mx-auto grid w-full max-w-[1440px] min-w-0 grid-cols-1 gap-8 px-[10px] py-10 sm:gap-10 sm:px-[10px] sm:py-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-16 lg:px-[10px]">
          <div className="min-w-0">
            <Link
              to="/"
              aria-label="ShopSphere home"
              className="inline-flex max-w-full items-center gap-3 transition-transform duration-200 hover:scale-[1.02]"
            >
              <img
                src="/shopsphere-logo.png"
                alt="ShopSphere logo"
                className="h-11 w-11 shrink-0 rounded-full object-cover sm:h-14 sm:w-14"
              />

              <div className="min-w-0">
                <h2 className="break-words font-serif text-2xl font-bold tracking-wide text-[#E9D6B1] sm:text-3xl">
                  ShopSphere
                </h2>
                <p className="mt-1 text-[9px] font-semibold uppercase tracking-[2px] text-white/55 sm:text-[10px] sm:tracking-[3px]">
                  Thoughtful Living
                </p>
              </div>
            </Link>

            <p className="mt-5 max-w-xl break-words text-sm leading-7 text-white/70">
              Welcome to ShopSphere — a place to discover thoughtfully
              selected products for everyday living. Explore our collection,
              find your favourites and enjoy a simpler shopping experience.
            </p>

            <Link
              to="/shop"
              className="mt-6 inline-flex max-w-full items-center justify-center gap-2 rounded-lg bg-[#E9D6B1] px-5 py-3 text-sm font-bold text-[#16264C] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F58A1F] hover:text-white hover:shadow-lg hover:shadow-[#F58A1F]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F58A1F]"
            >
              Explore Collection
              <ArrowRight size={17} className="shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>

            <div className="mt-8 flex min-w-0 flex-wrap gap-x-5 gap-y-4">
              <div className="flex min-w-0 items-center gap-2 text-xs text-white/70">
                <ShoppingBag size={17} className="shrink-0 text-[#F58A1F]" />
                <span>Thoughtful Finds</span>
              </div>

              <div className="flex min-w-0 items-center gap-2 text-xs text-white/70">
                <BadgeCheck size={17} className="shrink-0 text-[#F58A1F]" />
                <span>Curated Collection</span>
              </div>

              <div className="flex min-w-0 items-center gap-2 text-xs text-white/70">
                <Headphones size={17} className="shrink-0 text-[#F58A1F]" />
                <span>Customer Focused</span>
              </div>
            </div>
          </div>

          <div className="relative min-w-0 overflow-hidden rounded-2xl border border-[#E9D6B1]/20 bg-[#101E3D] p-4 sm:p-7">
            <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#F58A1F]/10 blur-3xl" />

            <div className="relative min-w-0">
              <div className="mb-5 flex min-w-0 items-center justify-between gap-2">
                <span className="min-w-0 break-words text-[10px] font-bold uppercase tracking-[2px] text-[#E9D6B1] sm:text-xs sm:tracking-[2.5px]">
                  Meet the Developer
                </span>
               
              </div>

              <div className="flex min-w-0 items-center gap-4">
                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-[#F58A1F] shadow-lg sm:h-16 sm:w-16">
                  <img
                    src="/profile.png"
                    alt="Mohit - Frontend Developer"
                    loading="lazy"
                    className="h-full w-full scale-[1.4] object-cover object-[center_30%]"
                  />
                </div>

                <div className="min-w-0">
                  <h3 className="text-xl font-bold text-white">Mohit</h3>
                  <p className="mt-1 break-words text-sm text-[#E9D6B1]">
                    Frontend Developer
                  </p>
                </div>
              </div>

              <p className="mt-5 break-words text-sm leading-6 text-white/65">
                Building modern, responsive and user-friendly web experiences
                with a focus on clean design, thoughtful details and useful
                functionality.
              </p>

              <div className="mt-5 min-w-0 space-y-3">
                <a
                  href={`mailto:${email}`}
                  className="group flex min-w-0 items-center gap-3 text-sm text-white/75 transition-all duration-200 hover:translate-x-1 hover:text-[#F58A1F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F58A1F]"
                >
                  <Mail size={17} className="shrink-0 text-[#F58A1F]" />
                  <span className="min-w-0 break-all">{email}</span>
                  <ArrowUpRight size={14} className="ml-auto shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>

                <a
                  href="https://mohitttt.site.je"
                  target="_blank"
                  rel="noreferrer"
                  className="group flex min-w-0 items-center gap-3 text-sm text-white/75 transition-all duration-200 hover:translate-x-1 hover:text-[#F58A1F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F58A1F]"
                >
                  <Globe size={17} className="shrink-0 text-[#F58A1F]" />
                  <span className="min-w-0 break-words">
                    Portfolio Website
                  </span>
                  <ArrowUpRight size={14} className="ml-auto shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>

              <div className="mt-6 flex min-w-0 flex-wrap gap-2 border-t border-white/10 pt-5">
                <a
                  href="https://github.com/mxhitttt"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-w-0 items-center gap-2 rounded-lg border border-white/15 px-3 py-2.5 text-xs font-semibold text-white/85 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F58A1F] hover:bg-[#F58A1F] hover:shadow-md hover:shadow-[#F58A1F]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F58A1F]"
                >
                  <Code2 size={15} className="shrink-0" />
                  GitHub
                  <ArrowUpRight size={13} className="shrink-0" />
                </a>

                <a
                  href="https://www.linkedin.com/in/mohit-sharma/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-w-0 items-center gap-2 rounded-lg border border-white/15 px-3 py-2.5 text-xs font-semibold text-white/85 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F58A1F] hover:bg-[#F58A1F] hover:shadow-md hover:shadow-[#F58A1F]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F58A1F]"
                >
                  <UserRound size={15} className="shrink-0" />
                  LinkedIn
                  <ArrowUpRight size={13} className="shrink-0" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-w-0 items-center gap-2 rounded-lg border border-white/15 px-3 py-2.5 text-xs font-semibold text-white/85 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F58A1F] hover:bg-[#F58A1F] hover:shadow-md hover:shadow-[#F58A1F]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F58A1F]"
                >
                  {copied ? (
                    <Check size={15} className="shrink-0" />
                  ) : (
                    <Mail size={15} className="shrink-0" />
                  )}
                  {copied ? "Copied!" : "Copy Email"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1440px] min-w-0 px-[10px] py-10 sm:px-[10px] sm:py-12 lg:px-[10px]">
        <div className="grid min-w-0 grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-5 lg:gap-8">
          <div className="min-w-0">
            <h3 className="mb-5 flex min-w-0 items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E9D6B1] sm:text-sm">
              <ShoppingBag size={17} className="shrink-0 text-[#F58A1F]" />
              Shop
            </h3>
            {renderLinks(shopLinks)}
          </div>

          <div className="min-w-0">
            <h3 className="mb-5 flex min-w-0 items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E9D6B1] sm:text-sm">
              <Headphones size={17} className="shrink-0 text-[#F58A1F]" />
              Customer Care
            </h3>
            {renderLinks(customerLinks)}
          </div>

          <div className="min-w-0">
            <h3 className="mb-5 flex min-w-0 items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E9D6B1] sm:text-sm">
              <Globe size={17} className="shrink-0 text-[#F58A1F]" />
              Company
            </h3>
            {renderLinks(companyLinks)}
          </div>

          <div className="min-w-0">
            <h3 className="mb-5 flex min-w-0 items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E9D6B1] sm:text-sm">
              <ShieldCheck size={17} className="shrink-0 text-[#F58A1F]" />
              Policies
            </h3>
            {renderLinks(policyLinks)}
          </div>

          <div className="col-span-2 min-w-0 sm:col-span-1">
            <h3 className="mb-5 flex min-w-0 items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E9D6B1] sm:text-sm">
              <Mail size={17} className="shrink-0 text-[#F58A1F]" />
              Get In Touch
            </h3>

            <p className="break-words text-sm leading-6 text-white/65">
              Need assistance or have a question? Visit our contact page
              and get in touch with us.
            </p>

            <Link
              to="/contact"
              className="group mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#F58A1F] transition-all duration-200 hover:translate-x-1 hover:gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F58A1F]"
            >
              Contact Us
              <ArrowRight size={16} className="shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>

            <div className="mt-7 border-t border-white/10 pt-5">
              <p className="mb-4 text-xs font-bold uppercase tracking-wider text-white/80">
                Shopping Information
              </p>

              <div className="space-y-3">
                <Link
                  to="/shipping"
                  className="group flex min-w-0 items-center gap-2 text-xs text-white/60 transition-all duration-200 hover:translate-x-1 hover:text-[#F58A1F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F58A1F]"
                >
                  <Truck size={16} className="shrink-0 text-[#E9D6B1] transition-colors duration-200 group-hover:text-[#F58A1F]" />
                  <span className="min-w-0 break-words">
                    Delivery Information
                  </span>
                </Link>

                <Link
                  to="/shipping"
                  className="group flex min-w-0 items-center gap-2 text-xs text-white/60 transition-all duration-200 hover:translate-x-1 hover:text-[#F58A1F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F58A1F]"
                >
                  <RotateCcw size={16} className="shrink-0 text-[#E9D6B1] transition-colors duration-200 group-hover:text-[#F58A1F]" />
                  <span className="min-w-0 break-words">
                    Returns & Refunds
                  </span>
                </Link>

                <Link
                  to="/checkout"
                  className="group flex min-w-0 items-center gap-2 text-xs text-white/60 transition-all duration-200 hover:translate-x-1 hover:text-[#F58A1F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F58A1F]"
                >
                  <CreditCard size={16} className="shrink-0 text-[#E9D6B1] transition-colors duration-200 group-hover:text-[#F58A1F]" />
                  <span className="min-w-0 break-words">
                    Payment Information
                  </span>
                </Link>

                <Link
                  to="/track-order"
                  className="group flex min-w-0 items-center gap-2 text-xs text-white/60 transition-all duration-200 hover:translate-x-1 hover:text-[#F58A1F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F58A1F]"
                >
                  <Package size={16} className="shrink-0 text-[#E9D6B1] transition-colors duration-200 group-hover:text-[#F58A1F]" />
                  <span className="min-w-0 break-words">
                    Order Assistance
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full border-y border-white/10 bg-[#101E3D]">
        <div className="mx-auto grid w-full max-w-[1440px] min-w-0 grid-cols-1 gap-5 px-[10px] py-6 sm:grid-cols-3 sm:gap-4 sm:px-[10px] lg:px-[10px]">
          <div className="flex min-w-0 items-center justify-center gap-3 sm:justify-start">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E9D6B1]/10">
              <Truck size={19} className="text-[#F58A1F]" />
            </div>
            <div className="min-w-0">
              <p className="break-words text-sm font-semibold text-white">
                Delivery Information
              </p>
              <p className="mt-1 break-words text-xs text-white/50">
                Shipping details and updates
              </p>
            </div>
          </div>

          <div className="flex min-w-0 items-center justify-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E9D6B1]/10">
              <RotateCcw size={19} className="text-[#F58A1F]" />
            </div>
            <div className="min-w-0">
              <p className="break-words text-sm font-semibold text-white">
                Returns & Refunds
              </p>
              <p className="mt-1 break-words text-xs text-white/50">
                Return and refund information
              </p>
            </div>
          </div>

          <div className="flex min-w-0 items-center justify-center gap-3 sm:justify-end">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E9D6B1]/10">
              <ShieldCheck size={19} className="text-[#F58A1F]" />
            </div>
            <div className="min-w-0">
              <p className="break-words text-sm font-semibold text-white">
                Shopping Information
              </p>
              <p className="mt-1 break-words text-xs text-white/50">
                Helpful store policies
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[1440px] min-w-0 px-[10px] sm:px-[10px] lg:px-[10px]">
        <div className="grid min-w-0 grid-cols-1 items-center gap-4 py-6 text-center sm:grid-cols-3 sm:text-left">
          <p className="break-words text-xs font-medium tracking-wide text-white/65">
            Turn Ideas Into Digital Experiences.
          </p>

          <p className="break-words text-center text-xs text-white/55">
            © {currentYear} ShopSphere. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
