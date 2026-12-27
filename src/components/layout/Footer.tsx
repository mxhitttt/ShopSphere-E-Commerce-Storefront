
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
  ["Returns & Refunds", "/returns"],
  ["FAQs & Help", "/faq"],
];

const companyLinks = [
  ["About ShopSphere", "/about"],
  ["Contact Us", "/contact"],
  ["Our Story", "/our-story"],
  ["Why ShopSphere?", "/why-shopsphere"],
  ["Blog & Updates", "/blog"],
];

const policyLinks = [
  ["Privacy Policy", "/privacy-policy"],
  ["Terms & Conditions", "/terms"],
  ["Refund Policy", "/refund-policy"],
  ["Shipping Policy", "/shipping-policy"],
  ["Cookie Policy", "/cookie-policy"],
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
    <ul className="space-y-3">
      {links.map(([label, to]) => (
        <li key={to}>
          <Link
            to={to}
            className="inline-block text-sm text-white/65 transition-all duration-200 hover:translate-x-1 hover:text-[#F58A1F]"
          >
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );

  return (
    <footer className="bg-[#16264C] text-white">

      {/* Brand and Developer */}
      <section className="border-b border-white/10">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-12 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:gap-16">

          {/* ShopSphere Introduction */}
          <div>
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src="/shopsphere-logo.png"
                alt="ShopSphere logo"
                className="h-14 w-14 rounded-full object-cover"
              />

              <div>
                <h2 className="font-serif text-3xl font-bold tracking-wide text-[#E9D6B1]">
                  ShopSphere
                </h2>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-[3px] text-white/55">
                  Thoughtful Living
                </p>
              </div>
            </Link>

            <p className="mt-5 max-w-xl text-sm leading-7 text-white/70">
              Welcome to ShopSphere — a place to discover thoughtfully
              selected products for everyday living. Explore our collection,
              find your favourites and enjoy a simpler shopping experience.
            </p>

            <Link
              to="/shop"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#E9D6B1] px-5 py-3 text-sm font-bold text-[#16264C] transition hover:bg-[#F58A1F] hover:text-white"
            >
              Explore Collection
              <ArrowRight size={17} />
            </Link>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-4">
              <div className="flex items-center gap-2 text-xs text-white/70">
                <ShoppingBag size={17} className="text-[#F58A1F]" />
                Thoughtful Finds
              </div>
              <div className="flex items-center gap-2 text-xs text-white/70">
                <BadgeCheck size={17} className="text-[#F58A1F]" />
                Curated Collection
              </div>
              <div className="flex items-center gap-2 text-xs text-white/70">
                <Headphones size={17} className="text-[#F58A1F]" />
                Customer Focused
              </div>
            </div>
          </div>

          {/* Developer Profile */}
          <div className="relative overflow-hidden rounded-2xl border border-[#E9D6B1]/20 bg-[#101E3D] p-6 sm:p-7">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#F58A1F]/10 blur-3xl" />

            <div className="relative">
              <div className="mb-5 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-[2.5px] text-[#E9D6B1]">
                  Meet the Developer
                </span>
                <Code2 size={21} className="text-[#F58A1F]" />
              </div>

              <div className="flex items-center gap-4">
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-[#F58A1F] shadow-lg">
  <img
    src="/profile.png"
    alt="Mohit - Frontend Developer"
    className="h-full w-full scale-[1.4] object-cover object-[center_30%]"
  />
</div>

                <div>
                  <h3 className="text-xl font-bold text-white">Mohit</h3>
                  <p className="mt-1 text-sm text-[#E9D6B1]">
                    Frontend Developer
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm leading-6 text-white/65">
                Building modern, responsive and user-friendly web experiences
                with a focus on clean design, thoughtful details and useful
                functionality.
              </p>

              <div className="mt-5 space-y-3">
                <a
                  href={`mailto:${email}`}
                  className="flex items-center gap-3 text-sm text-white/75 transition hover:text-[#F58A1F]"
                >
                  <Mail size={17} className="text-[#F58A1F]" />
                  {email}
                  <ArrowUpRight size={14} className="ml-auto" />
                </a>

                <a
                  href="https://mohitttt.site.je"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-sm text-white/75 transition hover:text-[#F58A1F]"
                >
                  <Globe size={17} className="text-[#F58A1F]" />
                  Portfolio Website
                  <ArrowUpRight size={14} className="ml-auto" />
                </a>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                <a
                  href="https://github.com/mxhitttt"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-3 py-2.5 text-xs font-semibold text-white/85 transition hover:border-[#F58A1F] hover:bg-[#F58A1F]"
                >
                  <Code2 size={15} />
                  GitHub
                  <ArrowUpRight size={13} />
                </a>

                <a
                  href="https://www.linkedin.com/in/mohit-sharma/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-3 py-2.5 text-xs font-semibold text-white/85 transition hover:border-[#F58A1F] hover:bg-[#F58A1F]"
                >
                  <UserRound size={15} />
                  LinkedIn
                  <ArrowUpRight size={13} />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-3 py-2.5 text-xs font-semibold text-white/85 transition hover:border-[#F58A1F] hover:bg-[#F58A1F]"
                >
                  {copied ? <Check size={15} /> : <Mail size={15} />}
                  {copied ? "Copied!" : "Copy Email"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation Links */}
      <section className="mx-auto max-w-[1440px] px-5 py-12">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5 lg:gap-8">

          <div>
            <h3 className="mb-5 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#E9D6B1]">
              <ShoppingBag size={17} className="text-[#F58A1F]" />
              Shop
            </h3>
            {renderLinks(shopLinks)}
          </div>

          <div>
            <h3 className="mb-5 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#E9D6B1]">
              <Headphones size={17} className="text-[#F58A1F]" />
              Customer Care
            </h3>
            {renderLinks(customerLinks)}
          </div>

          <div>
            <h3 className="mb-5 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#E9D6B1]">
              <Globe size={17} className="text-[#F58A1F]" />
              Company
            </h3>
            {renderLinks(companyLinks)}
          </div>

          <div>
            <h3 className="mb-5 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#E9D6B1]">
              <ShieldCheck size={17} className="text-[#F58A1F]" />
              Policies
            </h3>
            {renderLinks(policyLinks)}
          </div>

          <div className="col-span-2 sm:col-span-1">
            <h3 className="mb-5 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#E9D6B1]">
              <Mail size={17} className="text-[#F58A1F]" />
              Get In Touch
            </h3>

            <p className="text-sm leading-6 text-white/65">
              Need assistance or have a question? Visit our contact page
              and get in touch with us.
            </p>

            <Link
              to="/contact"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#F58A1F] transition hover:gap-3"
            >
              Contact Us
              <ArrowRight size={16} />
            </Link>

            <div className="mt-7 border-t border-white/10 pt-5">
              <p className="mb-4 text-xs font-bold uppercase tracking-wider text-white/80">
                Shopping Information
              </p>

              <div className="space-y-3">
                <Link to="/shipping" className="flex items-center gap-2 text-xs text-white/60 transition hover:text-[#F58A1F]">
                  <Truck size={16} className="text-[#E9D6B1]" />
                  Delivery Information
                </Link>
                <Link to="/returns" className="flex items-center gap-2 text-xs text-white/60 transition hover:text-[#F58A1F]">
                  <RotateCcw size={16} className="text-[#E9D6B1]" />
                  Returns & Refunds
                </Link>
                <Link to="/payment" className="flex items-center gap-2 text-xs text-white/60 transition hover:text-[#F58A1F]">
                  <CreditCard size={16} className="text-[#E9D6B1]" />
                  Payment Information
                </Link>
                <Link to="/track-order" className="flex items-center gap-2 text-xs text-white/60 transition hover:text-[#F58A1F]">
                  <Package size={16} className="text-[#E9D6B1]" />
                  Order Assistance
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Strip */}
      <section className="border-y border-white/10 bg-[#101E3D]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-5 px-5 py-6 sm:grid-cols-3 sm:gap-4">

          <div className="flex items-center justify-center gap-3 sm:justify-start">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E9D6B1]/10">
              <Truck size={19} className="text-[#F58A1F]" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Delivery Information</p>
              <p className="mt-1 text-xs text-white/50">Shipping details and updates</p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E9D6B1]/10">
              <RotateCcw size={19} className="text-[#F58A1F]" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Returns & Refunds</p>
              <p className="mt-1 text-xs text-white/50">Return and refund information</p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 sm:justify-end">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E9D6B1]/10">
              <ShieldCheck size={19} className="text-[#F58A1F]" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Shopping Information</p>
              <p className="mt-1 text-xs text-white/50">Helpful store policies</p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Bar */}
      <div className="mx-auto max-w-[1440px] px-5">
        <div className="grid grid-cols-1 items-center gap-4 py-6 text-center sm:grid-cols-3 sm:text-left">

          <p className="text-xs font-medium tracking-wide text-white/65">
            Turn Ideas Into Digital Experiences.
          </p>

          <p className="text-center text-xs text-white/55">
            © {currentYear} ShopSphere. All Rights Reserved.
          </p>

          <div className="flex justify-center sm:justify-end">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#E9D6B1] transition hover:text-[#F58A1F]"
            >
              Back to Top
              <ArrowUpRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
