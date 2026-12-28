
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Mail,
  ShoppingBag,
  Heart,
  Package,
  LogOut,
  ArrowUpRight,
  UserRound,
  CalendarDays,
  ShieldCheck,
  Sparkles,
  ShoppingCart,
  ArrowRight,
  X,
  LoaderCircle,
  LayoutDashboard,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useShop } from "../context/ShopContext";

function Dashboard() {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const { cartCount, wishlistIds } = useShop();

  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  const fullName =
    user?.user_metadata?.full_name ||
    user?.user_metadata?.name ||
    user?.email?.split("@")[0] ||
    "User";

  const initial = fullName.charAt(0).toUpperCase();

  const avatar =
    user?.user_metadata?.avatar_url ||
    user?.user_metadata?.picture ||
    user?.user_metadata?.avatar;

  const memberSince = user?.created_at
    ? new Date(user.created_at).toLocaleDateString("en-IN", {
        month: "short",
        year: "numeric",
      })
    : "Recently";

  const emailVerified = Boolean(user?.email_confirmed_at);

  const handleLogout = async () => {
    setLoggingOut(true);
    setLogoutError("");

    const { error } = await signOut();

    if (error) {
      setLogoutError(error.message);
      setLoggingOut(false);
      return;
    }

    setShowLogoutModal(false);
    navigate("/");
  };

  const stats = [
    {
      title: "Cart Items",
      value: cartCount,
      description: "Products ready for checkout",
      icon: ShoppingBag,
      iconBg: "bg-[#FFF2E2]",
      iconColor: "text-[#16264C]",
      action: "View Cart",
      path: "/cart",
    },
    {
      title: "Wishlist Items",
      value: wishlistIds.length,
      description: "Your saved favourites",
      icon: Heart,
      iconBg: "bg-[#FCEDEE]",
      iconColor: "text-[#D85B68]",
      action: "View Wishlist",
      path: "/wishlist",
    },
    {
      title: "Account Status",
      value: "Active",
      description: "Your account is ready",
      icon: ShieldCheck,
      iconBg: "bg-[#EAF5EE]",
      iconColor: "text-[#3A8B5B]",
      action: "Account Details",
      path: "#account",
    },
    {
      title: "Member Since",
      value: memberSince,
      description: "Your ShopSphere journey",
      icon: CalendarDays,
      iconBg: "bg-[#EEF1F9]",
      iconColor: "text-[#16264C]",
      action: "Explore Shop",
      path: "/shop",
    },
  ];

  return (
    <main className="min-h-screen w-full min-w-0 bg-[#F8F7F4] px-4 py-7 sm:px-6 sm:py-9 lg:px-8 lg:py-10 xl:px-10 2xl:px-14">
      <div className="mx-auto w-full max-w-[1600px] min-w-0">
        <header className="mb-8 flex min-w-0 flex-col justify-between gap-5 sm:flex-row sm:items-center lg:mb-10">
          <div className="min-w-0">
            <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-[#16264C] sm:text-sm sm:tracking-[0.2em]">
              <LayoutDashboard size={16} className="shrink-0" />
              My Dashboard
            </div>

            <h1 className="break-words font-serif text-3xl font-bold text-[#16264C] sm:text-4xl lg:text-[42px]">
              Your Account
            </h1>

            <p className="mt-2 text-sm text-gray-500 sm:text-base">
              Everything you need, all in one place.
            </p>
          </div>

          <button
            onClick={() => navigate("/shop")}
            className="group flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#16264C] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#243B70] sm:w-auto"
          >
            Explore Store
            <ArrowUpRight
              size={18}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </button>
        </header>

        <section className="relative mb-8 w-full min-w-0 overflow-hidden rounded-2xl bg-[#16264C] p-5 text-white sm:rounded-3xl sm:p-8 lg:mb-10 lg:p-10 xl:p-12">
          <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border-[35px] border-white/[0.04]" />
          <div className="pointer-events-none absolute -bottom-28 right-8 h-64 w-64 rounded-full border-[30px] border-[#F58A1F]/10 sm:right-32" />

          <div className="relative z-10 flex min-w-0 flex-col justify-between gap-7 lg:flex-row lg:items-center lg:gap-8">
            <div className="w-full min-w-0 max-w-2xl">
              <div className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-2 text-xs font-medium text-[#16264C] sm:px-3.5 sm:text-sm">
                <Sparkles size={15} className="shrink-0 text-[#16264C]" />
                Welcome to ShopSphere
              </div>

              <h2 className="break-words font-serif text-3xl font-bold leading-tight sm:text-4xl lg:text-[42px] xl:text-5xl">
                Hello, {fullName}!
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-white/70 sm:text-base lg:text-lg lg:leading-8">
                Your personal shopping space is ready. Discover new styles,
                revisit your favourites and enjoy your shopping journey.
              </p>

              <button
                onClick={() => navigate("/shop")}
                className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#F58A1F] px-6 py-3.5 text-sm font-bold text-[#16264C] transition hover:bg-[#FFAB4D]"
              >
                Start Shopping
                <ArrowRight size={18} />
              </button>
            </div>

            <div className="flex w-full min-w-0 items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.08] p-4 sm:p-5 lg:w-auto lg:min-w-[280px]">
              <div className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-2 border-[#E9D6B1]/40 bg-[#E9D6B1] text-2xl font-bold text-[#16264C] sm:size-20">
                {avatar ? (
                  <img
                    src={avatar}
                    alt={`${fullName}'s profile`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  initial
                )}
              </div>

              <div className="min-w-0">
                <p className="text-xs text-white/50 sm:text-sm">
                  Your Profile
                </p>
                <p className="mt-1 truncate text-base font-semibold sm:text-lg">
                  {fullName}
                </p>
                <div className="mt-2 flex items-center gap-1.5 text-xs text-[#16264C] sm:text-sm">
                  <ShieldCheck size={14} className="shrink-0" />
                  ShopSphere Member
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-9 min-w-0 lg:mb-12">
          <div className="mb-5">
            <h2 className="font-serif text-2xl font-bold text-[#16264C] sm:text-3xl">
              Account Overview
            </h2>
            <p className="mt-1.5 text-sm text-gray-500 sm:text-base">
              A quick look at your shopping account.
            </p>
          </div>

          <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 xl:gap-5">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className="group min-w-0 rounded-2xl border border-[#EAE7E0] bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-6 lg:p-7"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`flex size-12 shrink-0 items-center justify-center rounded-xl sm:size-14 ${stat.iconBg} ${stat.iconColor}`}
                    >
                      <Icon size={24} />
                    </div>

                    <ArrowUpRight
                      size={19}
                      className="shrink-0 text-gray-300 transition group-hover:text-[#16264C]"
                    />
                  </div>

                  <p className="mt-5 text-sm font-medium text-gray-500 sm:text-base">
                    {stat.title}
                  </p>

                  <h3 className="mt-1 break-words text-2xl font-bold text-[#16264C] sm:text-3xl">
                    {stat.value}
                  </h3>

                  <p className="mt-2 text-xs text-gray-600 sm:text-sm">
                    {stat.description}
                  </p>

                  <button
                    onClick={() => {
                      if (stat.path.startsWith("#")) {
                        document
                          .getElementById("account")
                          ?.scrollIntoView({ behavior: "smooth" });
                      } else {
                        navigate(stat.path);
                      }
                    }}
                    className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-[#16264C] transition hover:gap-2"
                  >
                    {stat.action}
                    <ArrowRight size={15} />
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        <div className="grid min-w-0 grid-cols-1 gap-6 xl:grid-cols-[1.1fr_0.9fr] xl:gap-7">
          <section
            id="account"
            className="min-w-0 scroll-mt-24 rounded-2xl border border-[#EAE7E0] bg-white p-4 shadow-sm sm:p-7 lg:p-8"
          >
            <div className="mb-7 flex min-w-0 items-center justify-between gap-3">
              <div className="min-w-0">
                <h2 className="break-words font-serif text-2xl font-bold text-[#16264C] sm:text-3xl">
                  Personal Information
                </h2>
                <p className="mt-1.5 text-sm text-gray-500">
                  Your account details.
                </p>
              </div>

              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#EEF1F9] text-[#16264C] sm:size-14">
                <UserRound size={23} />
              </div>
            </div>

            <div className="space-y-4 sm:space-y-5">
              <div className="flex min-w-0 items-center gap-3 rounded-xl bg-[#FAF9F6] p-3 sm:gap-4 sm:p-5">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#16264C] shadow-sm sm:size-12">
                  <UserRound size={21} />
                </div>

                <div className="min-w-0">
                  <p className="text-xs text-gray-600 sm:text-sm">
                    Full Name
                  </p>
                  <p className="mt-1 break-words text-sm font-semibold text-[#16264C] sm:text-base">
                    {fullName}
                  </p>
                </div>
              </div>

              <div className="flex min-w-0 items-center gap-3 rounded-xl bg-[#FAF9F6] p-3 sm:gap-4 sm:p-5">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#16264C] shadow-sm sm:size-12">
                  <Mail size={21} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs text-gray-600 sm:text-sm">
                    Email Address
                  </p>
                  <p className="mt-1 break-all text-sm font-semibold text-[#16264C] sm:text-base">
                    {user?.email || "Not available"}
                  </p>
                </div>

                {emailVerified && (
                  <span className="shrink-0 rounded-full bg-green-50 px-2 py-1 text-[10px] font-bold text-green-700 sm:px-2.5 sm:text-xs">
                    Verified
                  </span>
                )}
              </div>

              <div className="flex min-w-0 items-center gap-3 rounded-xl bg-[#FAF9F6] p-3 sm:gap-4 sm:p-5">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#16264C] shadow-sm sm:size-12">
                  <CalendarDays size={21} />
                </div>

                <div className="min-w-0">
                  <p className="text-xs text-gray-600 sm:text-sm">
                    Member Since
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#16264C] sm:text-base">
                    {memberSince}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex min-w-0 items-start gap-3 rounded-xl border border-[#E9D6B1] bg-[#FDF9F1] p-4 sm:p-5">
              <ShieldCheck
                size={20}
                className="mt-0.5 shrink-0 text-[#16264C]"
              />
              <p className="text-xs leading-6 text-[#75664F] sm:text-sm">
                Your account information is connected to your ShopSphere
                authentication profile.
              </p>
            </div>
          </section>

          <section className="min-w-0 rounded-2xl border border-[#EAE7E0] bg-white p-4 shadow-sm sm:p-7 lg:p-8">
            <div className="mb-7">
              <h2 className="font-serif text-2xl font-bold text-[#16264C] sm:text-3xl">
                Shopping Activity
              </h2>
              <p className="mt-1.5 text-sm text-gray-500">
                Continue where you left off.
              </p>
            </div>

            <div className="space-y-4">
              <button
                onClick={() => navigate("/cart")}
                className="group flex w-full min-w-0 items-center gap-3 rounded-xl border border-gray-100 p-3 text-left transition hover:border-[#E9D6B1] hover:bg-[#FDF9F1] sm:gap-4 sm:p-5"
              >
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF2E2] text-[#16264C] sm:size-14">
                  <ShoppingCart size={23} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-[#16264C] sm:text-base">
                    Your Cart
                  </p>
                  <p className="mt-1 text-xs text-gray-600 sm:text-sm">
                    {cartCount} {cartCount === 1 ? "item" : "items"} added
                  </p>
                </div>

                <ArrowUpRight
                  size={20}
                  className="shrink-0 text-gray-300 transition group-hover:text-[#16264C]"
                />
              </button>

              <button
                onClick={() => navigate("/wishlist")}
                className="group flex w-full min-w-0 items-center gap-3 rounded-xl border border-gray-100 p-3 text-left transition hover:border-[#E9D6B1] hover:bg-[#FDF9F1] sm:gap-4 sm:p-5"
              >
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#FCEDEE] text-[#D85B68] sm:size-14">
                  <Heart size={23} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-[#16264C] sm:text-base">
                    Your Wishlist
                  </p>
                  <p className="mt-1 text-xs text-gray-600 sm:text-sm">
                    {wishlistIds.length} saved{" "}
                    {wishlistIds.length === 1 ? "favourite" : "favourites"}
                  </p>
                </div>

                <ArrowUpRight
                  size={20}
                  className="shrink-0 text-gray-300 transition group-hover:text-[#16264C]"
                />
              </button>

              <button
                onClick={() => navigate("/shop")}
                className="group flex w-full min-w-0 items-center gap-3 rounded-xl border border-gray-100 p-3 text-left transition hover:border-[#E9D6B1] hover:bg-[#FDF9F1] sm:gap-4 sm:p-5"
              >
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#EEF1F9] text-[#16264C] sm:size-14">
                  <Package size={23} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-[#16264C] sm:text-base">
                    Explore Products
                  </p>
                  <p className="mt-1 text-xs text-gray-600 sm:text-sm">
                    Discover something you love.
                  </p>
                </div>

                <ArrowUpRight
                  size={20}
                  className="shrink-0 text-gray-300 transition group-hover:text-[#16264C]"
                />
              </button>
            </div>

            <div className="mt-6 min-w-0 rounded-2xl bg-[#16264C] p-5 text-white sm:p-6">
              <div className="flex items-center gap-2 text-[#16264C]">
                <Sparkles size={18} className="shrink-0 text-[#16264C]" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  A little inspiration
                </span>
              </div>

              <p className="mt-3 font-serif text-xl font-semibold leading-relaxed sm:text-2xl">
                Good things are waiting to be discovered.
              </p>

              <button
                onClick={() => navigate("/shop")}
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#16264C] transition hover:gap-3"
              >
                Discover More
                <ArrowRight size={17} />
              </button>
            </div>
          </section>
        </div>

        <section className="mt-7 flex min-w-0 flex-col justify-between gap-5 rounded-2xl border border-[#EAE7E0] bg-white p-5 shadow-sm sm:mt-9 sm:flex-row sm:items-center sm:p-8 lg:p-9">
          <div className="min-w-0">
            <h2 className="break-words font-serif text-2xl font-bold text-[#16264C] sm:text-3xl">
              Ready for something new?
            </h2>
            <p className="mt-2 text-sm text-gray-500 sm:text-base">
              Find your next favourite product at ShopSphere.
            </p>
          </div>

          <button
            onClick={() => navigate("/shop")}
            className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#F58A1F] px-6 py-3.5 text-sm font-bold text-[#16264C] transition hover:bg-[#FFAB4D] sm:w-auto"
          >
            Browse Collection
            <ArrowRight size={18} />
          </button>
        </section>

        <div className="mt-7 flex justify-center sm:mt-9">
          <button
            onClick={() => {
              setLogoutError("");
              setShowLogoutModal(true);
            }}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-red-500 transition hover:bg-red-50"
          >
            <LogOut size={18} />
            Sign Out of Your Account
          </button>
        </div>
      </div>

      {showLogoutModal && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#101827]/60 px-4 py-6 backdrop-blur-sm"
          onClick={() => {
            if (!loggingOut) setShowLogoutModal(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="logout-title"
            className="relative my-auto w-full max-w-md rounded-3xl border border-[#E9D6B1] bg-white p-5 shadow-2xl sm:p-9"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              onClick={() => setShowLogoutModal(false)}
              disabled={loggingOut}
              aria-label="Close logout dialog"
              className="absolute right-4 top-4 rounded-lg p-2 text-gray-600 transition hover:bg-gray-100 hover:text-[#16264C] disabled:opacity-50 sm:right-5 sm:top-5"
            >
              <X size={20} />
            </button>

            <div className="mx-auto mb-5 flex size-14 items-center justify-center rounded-2xl bg-red-50 text-red-500 sm:size-16">
              <LogOut size={27} />
            </div>

            <div className="text-center">
              <h2
                id="logout-title"
                className="font-serif text-2xl font-bold text-[#16264C] sm:text-3xl"
              >
                Leaving so soon?
              </h2>

              <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-gray-500 sm:text-base">
                Are you sure you want to sign out of your ShopSphere account?
              </p>

              {logoutError && (
                <p
                  role="alert"
                  className="mt-4 break-words rounded-xl bg-red-50 p-3 text-left text-xs leading-5 text-red-600"
                >
                  {logoutError}
                </p>
              )}

              <div className="mt-7 grid grid-cols-2 gap-3">
                <button
                  onClick={() => setShowLogoutModal(false)}
                  disabled={loggingOut}
                  className="min-h-11 rounded-xl border border-gray-200 px-3 py-3 text-sm font-semibold text-[#16264C] transition hover:bg-gray-50 disabled:opacity-50"
                >
                  Stay Here
                </button>

                <button
                  onClick={handleLogout}
                  disabled={loggingOut}
                  className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#16264C] px-3 py-3 text-sm font-semibold text-white transition hover:bg-[#243B70] disabled:opacity-60"
                >
                  {loggingOut ? (
                    <>
                      <LoaderCircle size={17} className="animate-spin" />
                      Signing Out
                    </>
                  ) : (
                    <>
                      <LogOut size={16} />
                      Sign Out
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default Dashboard;
