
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
  LayoutDashboard,
  LogOut,
  ChevronDown,
  ShieldCheck,
  LoaderCircle,
} from "lucide-react";

import { Link, NavLink, useNavigate } from "react-router-dom";
import { useShop } from "../../context/ShopContext";
import { useAuth } from "../../context/AuthContext";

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
  const [accountOpen, setAccountOpen] = useState(false);

  const [logoutOpen, setLogoutOpen] = useState(false);
  const [logoutLoading, setLogoutLoading] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  const navigate = useNavigate();

  const { cartCount, wishlistIds } = useShop();
  const { user, signOut } = useAuth();

  const fullName = user?.user_metadata?.full_name as string | undefined;
  const displayName = fullName?.trim() || user?.email?.split("@")[0] || "User";
  const avatarLetter = displayName.charAt(0).toUpperCase();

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
    setAccountOpen(false);
  };

  const handleLogout = () => {
    setLogoutError("");
    setLogoutOpen(true);
    setAccountOpen(false);
    setMenuOpen(false);
  };

  const confirmLogout = async () => {
    if (logoutLoading) return;

    setLogoutLoading(true);
    setLogoutError("");

    const { error } = await signOut();

    setLogoutLoading(false);

    if (error) {
      setLogoutError(error.message);
      return;
    }

    setLogoutOpen(false);
    closeMenus();
    navigate("/");
  };

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-[#E9D6B1] px-5 py-2 text-[#16264C]">
        <div className="mx-auto flex max-w-[1440px] items-center justify-center gap-2 text-center text-xs font-semibold tracking-wide sm:text-sm">
          <Truck size={16} strokeWidth={2.2} />
          <span>Free Shipping on Orders Above ₹999</span>
          <span className="hidden sm:inline">|</span>
          <span className="hidden sm:inline">
            Thoughtful Finds, Better Living.
          </span>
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
                  setAccountOpen(false);
                }}
                aria-label="Search products"
                className="flex h-10 w-10 items-center justify-center rounded-full text-white/90 transition hover:bg-white/10 hover:text-[#F58A1F]"
              >
                <Search size={20} strokeWidth={1.9} />
              </button>

              {/* Wishlist */}
              <Link
                to="/wishlist"
                onClick={closeMenus}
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
                onClick={closeMenus}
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

              {/* Account */}
              <div className="relative hidden sm:block">
                {user ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setAccountOpen(!accountOpen);
                        setSearchOpen(false);
                      }}
                      aria-label="Open account menu"
                      aria-expanded={accountOpen}
                      className="flex items-center gap-2 rounded-full border border-[#E9D6B1]/30 py-1.5 pl-1.5 pr-3 transition hover:border-[#F58A1F]"
                    >
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E9D6B1] text-base font-bold text-[#16264C]">
                        {avatarLetter}
                      </span>
                      <span className="max-w-[100px] truncate text-sm font-semibold text-[#E9D6B1]">
                        {displayName}
                      </span>
                      <ChevronDown size={15} />
                    </button>

                    {accountOpen && (
                      <div className="absolute right-0 top-full mt-3 w-64 overflow-hidden rounded-xl border border-gray-200 bg-white py-2 text-[#16264C] shadow-2xl">
                        <div className="border-b border-gray-100 px-4 py-3">
                          <p className="truncate font-semibold">
                            {displayName}
                          </p>
                          <p className="truncate text-xs text-gray-500">
                            {user.email}
                          </p>
                        </div>

                        <Link
                          to="/dashboard"
                          onClick={closeMenus}
                          className="flex items-center gap-3 px-4 py-3 text-sm font-medium transition hover:bg-[#E9D6B1]/40"
                        >
                          <LayoutDashboard size={18} />
                          My Dashboard
                        </Link>

                        <button
                          type="button"
                          onClick={handleLogout}
                          className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-medium text-red-600 transition hover:bg-red-50"
                        >
                          <LogOut size={18} />
                          Logout
                        </button>
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    to="/login"
                    className="flex items-center gap-2 rounded-full border border-[#E9D6B1]/50 px-4 py-2 text-sm font-semibold text-[#E9D6B1] transition hover:border-[#F58A1F] hover:bg-[#F58A1F] hover:text-white"
                  >
                    <UserRound size={17} />
                    <span>Login / Register</span>
                  </Link>
                )}
              </div>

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

                {user ? (
                  <>
                    <NavLink
                      to="/dashboard"
                      onClick={closeMenus}
                      className="col-span-2 flex items-center gap-3 rounded-xl bg-white/10 px-3 py-3 text-sm font-medium text-[#E9D6B1] transition hover:bg-white/15 sm:col-span-3"
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E9D6B1] font-bold text-[#16264C]">
                        {avatarLetter}
                      </span>
                      <span className="min-w-0 flex-1 truncate">
                        {displayName} · My Dashboard
                      </span>
                      <LayoutDashboard size={18} />
                    </NavLink>

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-red-300 transition hover:bg-white/10"
                    >
                      <LogOut size={18} />
                      Logout
                    </button>
                  </>
                ) : (
                  <NavLink
                    to="/login"
                    onClick={closeMenus}
                    className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-white/85 transition hover:bg-white/10 hover:text-[#E9D6B1]"
                  >
                    <UserRound size={18} />
                    Login / Register
                  </NavLink>
                )}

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

      {/* Custom Logout Confirmation Popup */}
      {logoutOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#101a32]/65 px-4 py-6 backdrop-blur-[5px]"
          onClick={() => {
            if (!logoutLoading) setLogoutOpen(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="logout-title"
            aria-describedby="logout-description"
            className="relative w-full max-w-[420px] overflow-hidden rounded-2xl border border-[#E9D6B1]/70 bg-white shadow-[0_25px_80px_rgba(0,0,0,0.25)]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="h-1.5 w-full bg-[#E9D6B1]">
              <div className="h-full w-1/3 rounded-r-full bg-[#F58A1F]" />
            </div>

            <button
              type="button"
              onClick={() => setLogoutOpen(false)}
              disabled={logoutLoading}
              aria-label="Close logout confirmation"
              className="absolute right-4 top-5 flex h-9 w-9 items-center justify-center rounded-full text-gray-400 transition hover:bg-gray-100 hover:text-[#16264C] disabled:opacity-40"
            >
              <X size={19} />
            </button>

            <div className="px-7 pb-7 pt-9 text-center sm:px-9 sm:pb-9">
              <div className="mx-auto mb-5 flex h-[76px] w-[76px] items-center justify-center rounded-full border-[6px] border-[#E9D6B1]/50 bg-[#F8F4EB] text-[#16264C]">
                <LogOut size={29} strokeWidth={1.8} />
              </div>

              <div className="mb-2 flex items-center justify-center gap-1.5 text-[10px] font-bold uppercase tracking-[2.5px] text-[#F58A1F]">
                <ShieldCheck size={13} />
                Account Security
              </div>

              <h2
                id="logout-title"
                className="font-serif text-[27px] font-bold leading-tight text-[#16264C]"
              >
                Leaving So Soon?
              </h2>

              <p
                id="logout-description"
                className="mx-auto mt-3 max-w-[300px] text-sm leading-6 text-gray-500"
              >
                Are you sure you want to sign out of your ShopSphere account?
                You can always come back anytime.
              </p>

              {logoutError && (
                <div className="mt-5 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-left text-sm text-red-600">
                  {logoutError}
                </div>
              )}

              <div className="mt-8 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  disabled={logoutLoading}
                  onClick={() => setLogoutOpen(false)}
                  className="rounded-xl border border-[#16264C]/15 bg-white px-4 py-3 text-sm font-semibold text-[#16264C] transition hover:border-[#16264C]/30 hover:bg-[#F8F7F4] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Stay Here
                </button>

                <button
                  type="button"
                  disabled={logoutLoading}
                  onClick={confirmLogout}
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#16264C] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#243b70] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {logoutLoading ? (
                    <>
                      <LoaderCircle size={16} className="animate-spin" />
                      Signing Out
                    </>
                  ) : (
                    <>
                      <LogOut size={16} />
                      Yes, Logout
                    </>
                  )}
                </button>
              </div>

              <p className="mt-5 text-[11px] font-medium tracking-wide text-gray-400">
                THANK YOU FOR SHOPPING WITH US
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;
