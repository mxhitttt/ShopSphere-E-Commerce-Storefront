
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShoppingBag,
  LoaderCircle,
  CheckCircle2,
  X,
  Sparkles,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { signIn, signInWithGoogle } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [resetLoading, setResetLoading] = useState(false);
  const [welcomeOpen, setWelcomeOpen] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const { error } = await signIn(email.trim(), password);

      if (error) {
        setError(error.message);
        return;
      }

      setWelcomeOpen(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError("");
    setMessage("");
    setGoogleLoading(true);

    try {
      const { error } = await signInWithGoogle();

      if (error) {
        setError(error.message);
        setGoogleLoading(false);
      }
    } catch {
      setError("Unable to connect with Google. Please try again.");
      setGoogleLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!email.trim()) {
      setError("Enter your email address first.");
      return;
    }

    setError("");
    setMessage("");
    setResetLoading(true);

    try {
      const { supabase } = await import("../lib/supabase");

      const { error } = await supabase.auth.resetPasswordForEmail(
        email.trim(),
        {
          redirectTo: `${window.location.origin}/reset-password`,
        }
      );

      if (error) {
        setError(error.message);
      } else {
        setMessage(
          "If an account exists, a password reset email has been sent."
        );
      }
    } catch {
      setError("Unable to send reset email. Please try again.");
    } finally {
      setResetLoading(false);
    }
  };

  return (
    <>
      <section className="relative overflow-hidden bg-[#F8F7F4] px-4 py-12 sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute -left-32 top-20 size-80 rounded-full bg-[#E9D6B1]/30 blur-3xl" />
        <div className="pointer-events-none absolute -right-32 bottom-0 size-96 rounded-full bg-[#F58A1F]/10 blur-3xl" />

        <div className="relative mx-auto grid w-full max-w-6xl overflow-hidden rounded-[28px] border border-[#E8E4DC] bg-white shadow-[0_24px_80px_rgba(22,38,76,0.09)] lg:grid-cols-[1fr_0.9fr]">
          <div className="flex items-center px-6 py-12 sm:px-10 lg:px-12">
            <div className="mx-auto w-full max-w-md">
              <Link to="/" className="mb-10 inline-flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-xl bg-[#16264C] text-[#16264C]">
                  <ShoppingBag size={22} />
                </span>
                <span className="font-serif text-xl font-bold tracking-tight text-[#16264C]">
                  ShopSphere
                </span>
              </Link>

              <div className="mb-8">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#16264C]">
                  Welcome back
                </p>

                <h1 className="font-serif text-4xl font-bold tracking-tight text-[#16264C] sm:text-5xl">
                  Sign in to
                  <br />
                  text-[#16264C]<span className="text-[#16264C]">your account.</span>
                </h1>

                <p className="mt-4 text-sm leading-7 text-gray-500">
                  Your favorites, collections and shopping journey are waiting
                  for you.
                </p>
              </div>

              <button
                type="button"
                onClick={handleGoogleLogin}
                disabled={googleLoading || loading}
                className="flex w-full items-center justify-center gap-3 rounded-xl border border-[#DEDCD6] bg-white px-5 py-3.5 text-sm font-semibold text-[#16264C] transition hover:border-[#16264C] hover:bg-[#F8F7F4] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {googleLoading ? (
                  <LoaderCircle size={19} className="animate-spin" />
                ) : (
                  <svg viewBox="0 0 48 48" className="size-5" aria-hidden="true">
                    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z" />
                    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.93c-.58 2.96-2.26 5.48-4.76 7.18l7.73 6C44.42 37.97 46.98 31.88 46.98 24.55Z" />
                    <path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.88.93 7.54 2.56 10.78l7.97-6.19Z" />
                    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.9-5.8l-7.73-6c-2.15 1.45-4.89 2.3-8.17 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z" />
                  </svg>
                )}
                {googleLoading ? "Connecting to Google..." : "Continue with Google"}
              </button>

              <div className="my-7 flex items-center gap-4">
                <div className="h-px flex-1 bg-[#EAE7E0]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gray-600">
                  Or sign in with email
                </span>
                <div className="h-px flex-1 bg-[#EAE7E0]" />
              </div>

              <form onSubmit={handleSubmit} className="grid gap-5">
                <div className="grid gap-2">
                  <label htmlFor="email" className="text-sm font-semibold text-[#16264C]">
                    Email Address
                  </label>

                  <div className="group relative">
                    <Mail size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 transition group-focus-within:text-[#16264C]" />
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      required
                      disabled={loading || googleLoading}
                      className="w-full rounded-xl border border-[#E5E2DB] bg-[#FCFBF9] py-3.5 pl-12 pr-4 text-sm text-[#16264C] outline-none transition placeholder:text-gray-600 focus:border-[#F58A1F] focus:bg-white focus:ring-4 focus:ring-[#F58A1F]/10 disabled:opacity-60"
                    />
                  </div>
                </div>

                <div className="grid gap-2">
                  <div className="flex items-center justify-between">
                    <label htmlFor="password" className="text-sm font-semibold text-[#16264C]">
                      Password
                    </label>

                    <button
                      type="button"
                      onClick={handleForgotPassword}
                      disabled={resetLoading}
                      className="text-xs font-bold text-[#16264C] transition hover:text-[#16264C] disabled:opacity-50"
                    >
                      {resetLoading ? "Sending..." : "Forgot password?"}
                    </button>
                  </div>

                  <div className="group relative">
                    <LockKeyhole size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 transition group-focus-within:text-[#16264C]" />
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      required
                      disabled={loading || googleLoading}
                      className="w-full rounded-xl border border-[#E5E2DB] bg-[#FCFBF9] py-3.5 pl-12 pr-12 text-sm text-[#16264C] outline-none transition placeholder:text-gray-600 focus:border-[#F58A1F] focus:bg-white focus:ring-4 focus:ring-[#F58A1F]/10 disabled:opacity-60"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword((current) => !current)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 transition hover:text-[#16264C]"
                    >
                      {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                    </button>
                  </div>
                </div>

                {error && (
                  <p role="alert" className="rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-700">
                    {error}
                  </p>
                )}

                {message && (
                  <p role="status" className="rounded-xl border border-emerald-100 bg-emerald-50 p-3 text-sm text-emerald-700">
                    {message}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading || googleLoading}
                  className="mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-[#16264C] px-5 py-4 text-sm font-bold text-white shadow-lg shadow-[#16264C]/15 transition hover:-translate-y-0.5 hover:bg-[#203765] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading && <LoaderCircle size={19} className="animate-spin" />}
                  {loading ? "Signing in..." : "Sign In"}
                  {!loading && <ArrowRight size={18} />}
                </button>

                <p className="text-center text-sm text-gray-500">
                  Don't have an account?{" "}
                  <Link to="/register" className="font-bold text-[#16264C] transition hover:text-[#16264C]">
                    Create Account
                  </Link>
                </p>
              </form>

              <div className="mt-7 flex items-center justify-center gap-2 text-xs text-gray-600">
                <ShieldCheck size={15} className="text-[#16264C]" />
                Your account is protected and secure.
              </div>
            </div>
          </div>

          <div className="relative hidden min-h-[700px] overflow-hidden bg-[#16264C] p-12 text-white lg:flex lg:flex-col lg:justify-between">
            <div className="absolute -right-32 -top-32 size-96 rounded-full border border-white/10" />
            <div className="absolute -right-20 -top-20 size-72 rounded-full border border-white/10" />
            <div className="absolute -bottom-36 -left-36 size-[440px] rounded-full bg-[#F58A1F]/10 blur-2xl" />

            <div className="relative z-10">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wider text-[#16264C]">
                <Sparkles size={15} />
                THE SHOPSPHERE EXPERIENCE
              </span>

              <h2 className="mt-10 max-w-lg font-serif text-5xl font-bold leading-[1.15] xl:text-6xl">
                Good to see
                <span className="block text-[#16264C]">you again.</span>
              </h2>

              <p className="mt-6 max-w-md text-sm leading-8 text-white/70">
                Pick up where you left off. Your saved favorites and shopping
                journey are always just a sign-in away.
              </p>
            </div>

            <div className="relative z-10 grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-white/15 bg-white/[0.07] p-5 backdrop-blur-sm">
                <ShoppingBag className="mb-5 text-[#16264C]" size={25} />
                <p className="font-serif text-xl font-bold">Your Collection</p>
                <p className="mt-2 text-xs leading-5 text-white/60">
                  Find products and collections you love.
                </p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/[0.07] p-5 backdrop-blur-sm">
                <CheckCircle2 className="mb-5 text-[#16264C]" size={25} />
                <p className="font-serif text-xl font-bold">Your Account</p>
                <p className="mt-2 text-xs leading-5 text-white/60">
                  Keep your shopping experience organized.
                </p>
              </div>
            </div>

            <p className="relative z-10 text-xs tracking-wide text-white/40">
              SHOPSPHERE · A BETTER WAY TO SHOP
            </p>
          </div>
        </div>
      </section>

      {welcomeOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#16264C]/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="welcome-title"
        >
          <div className="relative w-full max-w-md rounded-[28px] border border-[#E9D6B1] bg-white p-8 text-center shadow-2xl animate-[popIn_0.35s_ease-out]">
            <button
              type="button"
              onClick={() => navigate("/", { replace: true })}
              aria-label="Close welcome popup"
              className="absolute right-4 top-4 rounded-full p-2 text-gray-600 transition hover:bg-gray-100 hover:text-[#16264C]"
            >
              <X size={20} />
            </button>

            <div className="mx-auto flex size-20 items-center justify-center rounded-full bg-[#E9D6B1] text-[#16264C]">
              <CheckCircle2 size={40} />
            </div>

            <div className="mt-6 flex items-center justify-center gap-2 text-[#16264C]">
              <Sparkles size={17} />
              <span className="text-[11px] font-bold uppercase tracking-[0.22em]">
                ShopSphere
              </span>
              <Sparkles size={17} />
            </div>

            <h2 id="welcome-title" className="mt-3 font-serif text-3xl font-bold text-[#16264C]">
              Welcome Back!
            </h2>

            <p className="mt-3 text-sm leading-7 text-gray-500">
              You have successfully signed in. We're happy to have you back!
            </p>

            <button
              type="button"
              onClick={() => navigate("/", { replace: true })}
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-[#16264C] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#F58A1F]"
            >
              Continue Shopping
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes popIn {
          from {
            opacity: 0;
            transform: scale(0.88) translateY(15px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </>
  );
}

export default Login;
