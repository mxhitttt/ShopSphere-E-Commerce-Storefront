
import { useState } from "react";
import type { FormEvent } from "react";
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
  const displayName =
    fullName?.trim() || user?.email?.split("@")[0] || "User";
  const avatarLetter = displayName.charAt(0).toUpperCase();

  const closeMenus = () => {
    setMenuOpen(false);
    setSearchOpen(false);
    setAccountOpen(false);
  };

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const query = searchValue.trim();

    if (!query) return;

    const params = new URLSearchParams();
    params.set("search", query);

    navigate({
      pathname: "/shop",
      search: `?${params.toString()}`,
    });

    closeMenus();
    setSearchValue("");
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
      <div className="w-full min-w-0 bg-[#E9D6B1] px-[3px] py-2 text-[#16264C]">
        <div className="mx-auto flex w-full max-w-[1600px] flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-center text-[10px] font-semibold tracking-wide sm:text-xs">
          <Truck size={15} aria-hidden="true" className="shrink-0" />
          <span>Free Shipping on Orders Above ₹999</span>
          <span className="hidden text-[#16264C] sm:inline" aria-hidden="true">
            •
          </span>
          <span className="hidden sm:inline">
            Thoughtful Finds, Better Living.
          </span>
        </div>
      </div>

      <header className="sticky top-0 z-50 w-full min-w-0 border-b border-white/10 bg-[#16264C] text-white shadow-lg">
        <div className="mx-auto w-full max-w-[1600px] px-[3px]">
          <div className="flex min-h-[68px] w-full min-w-0 items-center justify-between gap-2 sm:min-h-[76px] lg:min-h-[82px]">
            <Link
              to="/"
              onClick={closeMenus}
              aria-label="ShopSphere home"
              className="group flex min-w-0 shrink items-center gap-2 sm:gap-3"
            >
              <img
                src="/shopsphere-logo.webp"
                alt=""
                aria-hidden="true"
                width={128}
                height={128}
                decoding="async"
                className="h-8 w-8 shrink-0 rounded-full object-cover transition-transform duration-300 group-hover:rotate-6 sm:h-10 sm:w-10 lg:h-11 lg:w-11"
              />

              <div className="min-w-0 leading-tight">
                <span className="block truncate font-serif text-base font-bold tracking-wide text-[#E9D6B1] sm:text-xl lg:text-[23px]">
                  ShopSphere
                </span>
                <span className="hidden text-[9px] font-medium uppercase tracking-[2px] text-white/80 min-[400px]:block">
                  Thoughtful Living
                </span>
              </div>
            </Link>

            <nav
              aria-label="Main navigation"
              className="hidden min-w-0 items-center gap-4 xl:flex 2xl:gap-5"
            >
              {navLinks.map(({ label, to, Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === "/"}
                  className={({ isActive }) =>
                    `group relative flex shrink-0 items-center gap-1.5 py-3 text-[12px] font-medium transition-colors 2xl:text-[13px] ${
                      isActive
                        ? "text-[#E9D6B1]"
                        : "text-white/90 hover:text-[#E9D6B1]"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        size={15}
                        strokeWidth={isActive ? 2.5 : 1.8}
                        aria-hidden="true"
                        className="transition-transform duration-200 group-hover:-translate-y-0.5"
                      />
                      <span>{label}</span>
                      <span
                        aria-hidden="true"
                        className={`absolute bottom-1 left-0 h-[2px] rounded-full bg-[#F58A1F] transition-all duration-300 ${
                          isActive ? "w-full" : "w-0 group-hover:w-full"
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            <div className="flex shrink-0 items-center gap-0.5 sm:gap-1.5 lg:gap-2">
              <button
                type="button"
                onClick={() => {
                  setSearchOpen(!searchOpen);
                  setMenuOpen(false);
                  setAccountOpen(false);
                }}
                aria-label="Search products"
                aria-expanded={searchOpen}
                aria-controls="navbar-search"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/10 hover:text-[#E9D6B1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9D6B1] sm:h-10 sm:w-10"
              >
                <Search size={19} aria-hidden="true" />
              </button>

              <Link
                to="/wishlist"
                onClick={closeMenus}
                aria-label={`Wishlist${wishlistIds.length > 0 ? `, ${wishlistIds.length} items` : ""}`}
                className="relative hidden h-10 w-10 shrink-0 items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/10 hover:text-[#E9D6B1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9D6B1] sm:flex"
              >
                <Heart size={19} aria-hidden="true" />
                {wishlistIds.length > 0 && (
                  <span className="absolute right-0 top-0 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#F58A1F] px-1 text-[10px] font-bold text-[#16264C]">
                    {wishlistIds.length}
                  </span>
                )}
              </Link>

              <Link
                to="/cart"
                onClick={closeMenus}
                aria-label={`Shopping cart${cartCount > 0 ? `, ${cartCount} items` : ""}`}
                className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/10 hover:text-[#E9D6B1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9D6B1] sm:h-10 sm:w-10"
              >
                <ShoppingBag size={19} aria-hidden="true" />
                {cartCount > 0 && (
                  <span className="absolute right-0 top-0 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#F58A1F] px-1 text-[10px] font-bold text-[#16264C]">
                    {cartCount}
                  </span>
                )}
              </Link>

              <div className="relative hidden sm:block">
                {user ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setAccountOpen(!accountOpen);
                        setSearchOpen(false);
                        setMenuOpen(false);
                      }}
                      aria-label="Open account menu"
                      aria-expanded={accountOpen}
                      aria-haspopup="true"
                      className="flex max-w-[190px] items-center gap-2 rounded-full border border-[#E9D6B1]/40 py-1.5 pl-1.5 pr-3 transition-colors hover:border-[#F58A1F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9D6B1]"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E9D6B1] text-base font-bold text-[#16264C]">
                        {avatarLetter}
                      </span>
                      <span className="max-w-[100px] truncate text-sm font-semibold text-[#E9D6B1]">
                        {displayName}
                      </span>
                      <ChevronDown size={15} aria-hidden="true" className="shrink-0 text-white" />
                    </button>

                    {accountOpen && (
                      <div className="absolute right-0 top-full mt-3 w-64 max-w-[calc(100vw-12px)] overflow-hidden rounded-xl border border-gray-200 bg-white py-2 text-[#16264C] shadow-2xl">
                        <div className="border-b border-gray-200 px-4 py-3">
                          <p className="truncate font-semibold">{displayName}</p>
                          <p className="truncate text-xs text-gray-600">
                            {user.email}
                          </p>
                        </div>

                        <Link
                          to="/dashboard"
                          onClick={closeMenus}
                          className="flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors hover:bg-[#E9D6B1]/40 focus-visible:bg-[#E9D6B1]/40"
                        >
                          <LayoutDashboard size={18} aria-hidden="true" />
                          My Dashboard
                        </Link>

                        <button
                          type="button"
                          onClick={handleLogout}
                          className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-medium text-red-700 transition-colors hover:bg-red-50 focus-visible:bg-red-50"
                        >
                          <LogOut size={18} aria-hidden="true" />
                          Logout
                        </button>
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    to="/login"
                    onClick={closeMenus}
                    className="flex items-center gap-2 rounded-full border border-[#E9D6B1]/70 px-4 py-2.5 text-sm font-semibold text-[#E9D6B1] transition-colors hover:border-[#F58A1F] hover:bg-[#F58A1F] hover:text-[#16264C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9D6B1]"
                  >
                    <UserRound size={17} aria-hidden="true" />
                    <span>Login / Register</span>
                  </Link>
                )}
              </div>

              <Link
                to={user ? "/dashboard" : "/login"}
                onClick={closeMenus}
                aria-label={user ? "My account" : "Login"}
                title={user ? "My account" : "Login"}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E9D6B1]/50 text-[#E9D6B1] transition-colors hover:border-[#F58A1F] hover:bg-[#F58A1F] hover:text-[#16264C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9D6B1] sm:hidden"
              >
                {user ? (
                  <span className="text-sm font-bold">{avatarLetter}</span>
                ) : (
                  <UserRound size={18} aria-hidden="true" />
                )}
              </Link>

              <button
                type="button"
                onClick={() => {
                  setMenuOpen(!menuOpen);
                  setSearchOpen(false);
                  setAccountOpen(false);
                }}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                aria-controls="navbar-mobile-menu"
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-white/10 hover:text-[#E9D6B1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9D6B1] xl:hidden sm:h-10 sm:w-10 ${
                  menuOpen ? "bg-white/10 text-[#E9D6B1]" : "text-white"
                }`}
              >
                {menuOpen ? (
                  <X size={21} aria-hidden="true" />
                ) : (
                  <Menu size={24} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {searchOpen && (
            <div
              id="navbar-search"
              className="w-full min-w-0 border-t border-white/10 py-4"
            >
              <form
                onSubmit={handleSearch}
                role="search"
                className="mx-auto flex w-full min-w-0 max-w-2xl items-center gap-2 rounded-xl bg-white px-3 py-2 sm:gap-3 sm:px-4"
              >
                <Search
                  size={19}
                  aria-hidden="true"
                  className="shrink-0 text-[#16264C]"
                />
                <label htmlFor="navbar-search-input" className="sr-only">
                  Search products and categories
                </label>
                <input
                  id="navbar-search-input"
                  type="search"
                  value={searchValue}
                  onChange={(event) => setSearchValue(event.target.value)}
                  placeholder="Search products, categories..."
                  autoFocus
                  className="min-w-0 flex-1 bg-transparent py-2 text-sm text-[#16264C] caret-[#F58A1F] outline-none placeholder:text-gray-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16264C]"
                />
                <button
                  type="submit"
                  className="flex shrink-0 items-center gap-1.5 rounded-lg bg-[#F58A1F] px-3 py-2 text-xs font-semibold text-[#16264C] transition-colors hover:bg-[#E9D6B1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16264C] sm:gap-2 sm:px-4 sm:text-sm"
                >
                  Search
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </form>
            </div>
          )}

          {menuOpen && (
            <div
              id="navbar-mobile-menu"
              className="w-full min-w-0 border-t border-white/10 py-4 xl:hidden"
            >
              <nav aria-label="Mobile navigation" className="grid min-w-0 grid-cols-2 gap-2 sm:grid-cols-3">
                {navLinks.map(({ label, to, Icon }) => (
                  <NavLink
                    key={to}
                    to={to}
                    end={to === "/"}
                    onClick={closeMenus}
                    className={({ isActive }) =>
                      `flex min-w-0 items-center gap-2 rounded-xl px-3 py-3.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9D6B1] ${
                        isActive
                          ? "bg-[#F58A1F] text-[#16264C]"
                          : "text-white/90 hover:bg-white/10 hover:text-[#E9D6B1]"
                      }`
                    }
                  >
                    <Icon size={18} aria-hidden="true" className="shrink-0" />
                    <span className="truncate">{label}</span>
                  </NavLink>
                ))}

                <NavLink
                  to="/wishlist"
                  onClick={closeMenus}
                  className="flex min-w-0 items-center gap-2 rounded-xl px-3 py-3.5 text-sm font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-[#E9D6B1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9D6B1]"
                >
                  <Heart size={18} aria-hidden="true" className="shrink-0" />
                  <span className="truncate">My Wishlist</span>
                  {wishlistIds.length > 0 && (
                    <span className="ml-auto rounded-full bg-[#F58A1F] px-2 py-0.5 text-[10px] font-bold text-[#16264C]">
                      {wishlistIds.length}
                    </span>
                  )}
                </NavLink>

                <NavLink
                  to="/cart"
                  onClick={closeMenus}
                  className="flex min-w-0 items-center gap-2 rounded-xl px-3 py-3.5 text-sm font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-[#E9D6B1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9D6B1]"
                >
                  <ShoppingBag size={18} aria-hidden="true" className="shrink-0" />
                  <span className="truncate">My Cart</span>
                  {cartCount > 0 && (
                    <span className="ml-auto rounded-full bg-[#F58A1F] px-2 py-0.5 text-[10px] font-bold text-[#16264C]">
                      {cartCount}
                    </span>
                  )}
                </NavLink>

                {user ? (
                  <>
                    <NavLink
                      to="/dashboard"
                      onClick={closeMenus}
                      className="col-span-2 flex min-w-0 items-center gap-3 rounded-xl bg-white/10 px-3 py-3 text-sm font-medium text-[#E9D6B1] transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9D6B1] sm:col-span-3"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E9D6B1] font-bold text-[#16264C]">
                        {avatarLetter}
                      </span>
                      <span className="min-w-0 flex-1 truncate">
                        {displayName} · My Dashboard
                      </span>
                      <LayoutDashboard size={18} aria-hidden="true" className="shrink-0" />
                    </NavLink>

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex min-w-0 items-center gap-2 rounded-xl px-3 py-3.5 text-sm font-medium text-red-200 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9D6B1]"
                    >
                      <LogOut size={18} aria-hidden="true" className="shrink-0" />
                      Logout
                    </button>
                  </>
                ) : (
                  <NavLink
                    to="/login"
                    onClick={closeMenus}
                    className="flex min-w-0 items-center gap-2 rounded-xl px-3 py-3.5 text-sm font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-[#E9D6B1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9D6B1]"
                  >
                    <UserRound size={18} aria-hidden="true" className="shrink-0" />
                    Login / Register
                  </NavLink>
                )}
              </nav>
            </div>
          )}
        </div>
      </header>

      {logoutOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#101a32]/65 px-3 py-5 backdrop-blur-[5px]"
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
            <div className="h-1.5 w-full bg-[#E9D6B1]" aria-hidden="true">
              <div className="h-full w-1/3 rounded-r-full bg-[#F58A1F]" />
            </div>

            <button
              type="button"
              onClick={() => setLogoutOpen(false)}
              disabled={logoutLoading}
              aria-label="Close logout confirmation"
              className="absolute right-3 top-4 flex h-9 w-9 items-center justify-center rounded-full text-gray-700 transition-colors hover:bg-gray-100 hover:text-[#16264C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16264C] disabled:opacity-40 sm:right-4 sm:top-5"
            >
              <X size={19} aria-hidden="true" />
            </button>

            <div className="px-5 pb-6 pt-8 text-center sm:px-9 sm:pb-9 sm:pt-9">
              <div className="mx-auto mb-5 flex h-[68px] w-[68px] items-center justify-center rounded-full border-[6px] border-[#E9D6B1]/50 bg-[#F8F4EB] text-[#16264C] sm:h-[76px] sm:w-[76px]">
                <LogOut size={27} strokeWidth={1.8} aria-hidden="true" />
              </div>

              <div className="mb-2 flex items-center justify-center gap-1.5 text-[10px] font-bold uppercase tracking-[2px] text-[#16264C]">
                <ShieldCheck size={13} aria-hidden="true" />
                Account Security
              </div>

              <h2
                id="logout-title"
                className="font-serif text-xl font-bold leading-tight text-[#16264C] sm:text-[27px]"
              >
                Leaving So Soon?
              </h2>

              <p
                id="logout-description"
                className="mx-auto mt-3 max-w-[300px] text-sm leading-6 text-gray-700"
              >
                Are you sure you want to sign out of your ShopSphere account?
                You can always come back anytime.
              </p>

              {logoutError && (
                <div
                  role="alert"
                  className="mt-5 break-words rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-left text-sm text-red-700"
                >
                  {logoutError}
                </div>
              )}

              <div className="mt-7 grid grid-cols-2 gap-2 sm:mt-8 sm:gap-3">
                <button
                  type="button"
                  disabled={logoutLoading}
                  onClick={() => setLogoutOpen(false)}
                  className="rounded-xl border border-[#16264C]/20 bg-white px-2 py-3 text-xs font-semibold text-[#16264C] transition-colors hover:border-[#16264C]/40 hover:bg-[#F8F7F4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16264C] disabled:cursor-not-allowed disabled:opacity-50 sm:px-4 sm:text-sm"
                >
                  Stay Here
                </button>

                <button
                  type="button"
                  disabled={logoutLoading}
                  onClick={confirmLogout}
                  className="flex items-center justify-center gap-1.5 rounded-xl bg-[#16264C] px-2 py-3 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#243b70] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16264C] disabled:cursor-not-allowed disabled:opacity-60 sm:gap-2 sm:px-4 sm:text-sm"
                >
                  {logoutLoading ? (
                    <>
                      <LoaderCircle size={15} aria-hidden="true" className="animate-spin" />
                      Signing Out
                    </>
                  ) : (
                    <>
                      <LogOut size={15} aria-hidden="true" />
                      Yes, Logout
                    </>
                  )}
                </button>
              </div>

              <p className="mt-5 text-[10px] font-medium tracking-wide text-gray-700 sm:text-[11px]">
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
