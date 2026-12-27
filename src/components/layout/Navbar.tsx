
import { useState } from "react";
import {
  Search,
  UserRound,
  Heart,
  ShoppingBag,
  Menu,
  X,
  ArrowRight,
  Truck,
  House,
  Store,
  Sparkles,
  Grid2X2,
  BadgePercent,
  Star,
  Info,
  ChevronDown,
} from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useShop } from "../../context/ShopContext";

const navLinks = [
  { label: "Home", to: "/", Icon: House },
  { label: "Shop", to: "/shop", Icon: Store },
  { label: "New Arrivals", to: "/new-arrivals", Icon: Sparkles },
  { label: "Categories", to: "/categories", Icon: Grid2X2 },
  { label: "Best Sellers", to: "/best-sellers", Icon: Star },
  { label: "Deals", to: "/deals", Icon: BadgePercent },
  { label: "About", to: "/about", Icon: Info },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  const navigate = useNavigate();
  const { cartCount, wishlistIds } = useShop();

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const query = searchValue.trim();

    if (query) {
      navigate(`/shop?search=${encodeURIComponent(query)}`);
      setSearchOpen(false);
      setSearchValue("");
      setMenuOpen(false);
    }
  };

  const closeMenus = () => {
    setMenuOpen(false);
    setSearchOpen(false);
  };

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-[#E9D6B1] px-5 py-2 text-[#16264C]">
        <div className="mx-auto flex max-w-[1440px] items-center justify-center gap-2 text-center text-xs font-semibold tracking-wide sm:text-sm">
          <Truck size={16} strokeWidth={2.2} />
          <span>Free Shipping on Orders Above ₹999</span>
          <span className="hidden sm:inline">|</span>
          <span className="hidden sm:inline">Thoughtful Finds, Better Living.</span>
        </div>
      </div>

      {/* Main Navbar */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#16264C] text-white shadow-lg">
        <div className="mx-auto max-w-[1440px] px-5">
          <div className="flex h-[76px] items-center justify-between gap-4">

            {/* Brand */}
            <Link
              to="/"
              onClick={closeMenus}
              className="group flex shrink-0 items-center gap-3"
            >
              <img
                src="/shopsphere-logo.png"
                alt="ShopSphere logo"
                className="h-11 w-11 rounded-full object-cover transition-transform duration-300 group-hover:rotate-6"
              />

              <div className="leading-tight">
                <span className="block font-serif text-[23px] font-bold tracking-wide text-[#E9D6B1]">
                  ShopSphere
                </span>
                <span className="text-[9px] font-medium uppercase tracking-[2.5px] text-white/65">
                  Thoughtful Living
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden items-center gap-5 xl:flex 2xl:gap-7">
              {navLinks.map(({ label, to, Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  className={({ isActive }) =>
                    `group relative flex items-center gap-1.5 py-2 text-[13px] font-medium transition-colors duration-200 ${
                      isActive
                        ? "text-[#F58A1F]"
                        : "text-white/85 hover:text-[#E9D6B1]"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        size={15}
                        strokeWidth={isActive ? 2.5 : 1.8}
                        className="transition-transform duration-200 group-hover:-translate-y-0.5"
                      />
                      <span>{label}</span>
                      <span
                        className={`absolute -bottom-1 left-0 h-[2px] rounded-full bg-[#F58A1F] transition-all duration-300 ${
                          isActive ? "w-full" : "w-0 group-hover:w-full"
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex shrink-0 items-center gap-2 sm:gap-3">

              {/* Search */}
              <button
                type="button"
                onClick={() => {
                  setSearchOpen(!searchOpen);
                  setMenuOpen(false);
                }}
                aria-label="Search products"
                className="flex h-10 w-10 items-center justify-center rounded-full text-white/90 transition hover:bg-white/10 hover:text-[#F58A1F]"
              >
                <Search size={20} strokeWidth={1.9} />
              </button>

              {/* Wishlist */}
              <Link
                to="/wishlist"
                aria-label="Wishlist"
                className="relative flex h-10 w-10 items-center justify-center rounded-full text-white/90 transition hover:bg-white/10 hover:text-[#F58A1F]"
              >
                <Heart size={20} strokeWidth={1.9} />
                {wishlistIds.length > 0 && (
                  <span className="absolute right-0 top-0 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#F58A1F] px-1 text-[10px] font-bold text-white">
                    {wishlistIds.length}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <Link
                to="/cart"
                aria-label="Shopping cart"
                className="relative flex h-10 w-10 items-center justify-center rounded-full text-white/90 transition hover:bg-white/10 hover:text-[#F58A1F]"
              >
                <ShoppingBag size={20} strokeWidth={1.9} />
                {cartCount > 0 && (
                  <span className="absolute right-0 top-0 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#F58A1F] px-1 text-[10px] font-bold text-white">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* Basic Account */}
              <Link
                to="/login"
                className="hidden items-center gap-2 rounded-full border border-[#E9D6B1]/50 px-4 py-2 text-sm font-semibold text-[#E9D6B1] transition hover:border-[#F58A1F] hover:bg-[#F58A1F] hover:text-white sm:flex"
              >
                <UserRound size={17} />
                <span>Account</span>
              </Link>

              {/* Mobile Menu */}
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(!menuOpen);
                  setSearchOpen(false);
                }}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                className="flex h-10 w-10 items-center justify-center rounded-full text-white transition hover:bg-white/10 xl:hidden"
              >
                {menuOpen ? <X size={23} /> : <Menu size={23} />}
              </button>
            </div>
          </div>

          {/* Search Panel */}
          {searchOpen && (
            <div className="border-t border-white/10 py-4">
              <form
                onSubmit={handleSearch}
                className="mx-auto flex max-w-2xl items-center gap-3 rounded-xl bg-white px-4 py-2"
              >
                <Search size={19} className="shrink-0 text-[#16264C]" />
                <input
                  type="search"
                  value={searchValue}
                  onChange={(event) => setSearchValue(event.target.value)}
                  placeholder="Search products, categories..."
                  autoFocus
                  className="min-w-0 flex-1 bg-transparent py-2 text-sm text-[#16264C] outline-none placeholder:text-gray-400"
                />
                <button
                  type="submit"
                  className="flex items-center gap-2 rounded-lg bg-[#F58A1F] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#16264C]"
                >
                  Search
                  <ArrowRight size={15} />
                </button>
              </form>
            </div>
          )}

          {/* Mobile Navigation */}
          {menuOpen && (
            <div className="border-t border-white/10 py-4 xl:hidden">
              <nav className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {navLinks.map(({ label, to, Icon }) => (
                  <NavLink
                    key={to}
                    to={to}
                    onClick={closeMenus}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                        isActive
                          ? "bg-[#F58A1F] text-white"
                          : "text-white/85 hover:bg-white/10 hover:text-[#E9D6B1]"
                      }`
                    }
                  >
                    <Icon size={18} />
                    {label}
                  </NavLink>
                ))}

                <NavLink
                  to="/login"
                  onClick={closeMenus}
                  className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-white/85 transition hover:bg-white/10 hover:text-[#E9D6B1]"
                >
                  <UserRound size={18} />
                  Account
                </NavLink>

                <NavLink
                  to="/cart"
                  onClick={closeMenus}
                  className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-white/85 transition hover:bg-white/10 hover:text-[#E9D6B1]"
                >
                  <ShoppingBag size={18} />
                  My Cart
                </NavLink>

                <NavLink
                  to="/wishlist"
                  onClick={closeMenus}
                  className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-white/85 transition hover:bg-white/10 hover:text-[#E9D6B1]"
                >
                  <Heart size={18} />
                  My Wishlist
                </NavLink>
              </nav>
            </div>
          )}
        </div>
      </header>
    </>
  );
}

export default Navbar;
