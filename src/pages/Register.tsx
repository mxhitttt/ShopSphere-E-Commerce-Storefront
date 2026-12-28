
import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  UserRound,
  LoaderCircle,
  X,
  PartyPopper,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Register() {
  const { signUp, signInWithGoogle } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const passwordStrength =
    password.length === 0
      ? 0
      : [
          password.length >= 8,
          /[A-Z]/.test(password) && /[a-z]/.test(password),
          /\d/.test(password),
          /[^A-Za-z0-9]/.test(password),
        ].filter(Boolean).length;

  const strengthLabel = ["", "Weak", "Fair", "Good", "Strong"];
  const strengthColor = [
    "bg-gray-200",
    "bg-red-500",
    "bg-orange-400",
    "bg-yellow-500",
    "bg-emerald-500",
  ];

  useEffect(() => {
    if (!success) return;

    const colors = ["#F58A1F", "#E9D6B1", "#16264C", "#E85D75", "#3BAF85"];
    const container = document.getElementById("registration-confetti");

    if (!container) return;

    container.innerHTML = "";

    Array.from({ length: 75 }).forEach((_, index) => {
      const piece = document.createElement("span");

      piece.style.position = "absolute";
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.top = "-20px";
      piece.style.width = "8px";
      piece.style.height = "13px";
      piece.style.backgroundColor = colors[index % colors.length];
      piece.style.borderRadius = "2px";
      piece.style.animation = `confettiFall ${2.5 + Math.random() * 2}s ${Math.random() * 2}s ease-in forwards`;

      container.appendChild(piece);
    });

    const timeout = window.setTimeout(() => {
      container.innerHTML = "";
    }, 6500);

    return () => window.clearTimeout(timeout);
  }, [success]);

  const handleGoogleRegister = async () => {
    setError("");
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

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (fullName.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const { error } = await signUp(
        fullName.trim(),
        email.trim(),
        password
      );

      if (error) {
        setError(error.message);
        return;
      }

      setSuccess(true);
      setFullName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section className="relative overflow-hidden bg-[#F8F7F4] px-4 py-12 sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute -left-32 top-20 size-80 rounded-full bg-[#E9D6B1]/30 blur-3xl" />
        <div className="pointer-events-none absolute -right-32 bottom-0 size-96 rounded-full bg-[#F58A1F]/10 blur-3xl" />

        <div className="relative mx-auto grid w-full max-w-6xl overflow-hidden rounded-[28px] border border-[#E8E4DC] bg-white shadow-[0_24px_80px_rgba(22,38,76,0.09)] lg:grid-cols-[1fr_0.9fr]">
          <div className="px-6 py-10 sm:px-10 sm:py-12 lg:px-12">
            <div className="mx-auto max-w-md">
              <Link
                to="/"
                className="mb-9 inline-flex items-center gap-3"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-[#16264C] text-[#16264C]">
                  <ShoppingBag size={22} />
                </span>
                <span className="font-serif text-xl font-bold tracking-tight text-[#16264C]">
                  ShopSphere
                </span>
              </Link>

              <div className="mb-8">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#16264C]">
                  Join our community
                </p>

                <h1 className="font-serif text-4xl font-bold tracking-tight text-[#16264C] sm:text-5xl">
                  Create your
                  <br />
                  text-[#16264C]<span className="text-[#16264C]">account.</span>
                </h1>

                <p className="mt-4 max-w-sm text-sm leading-7 text-gray-500">
                  A more personal shopping experience starts here. Save your
                  favorites and discover products you love.
                </p>
              </div>

              <button
                type="button"
                onClick={handleGoogleRegister}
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
                  Or register with email
                </span>
                <div className="h-px flex-1 bg-[#EAE7E0]" />
              </div>

              <form onSubmit={handleSubmit} className="grid gap-5">
                <div className="grid gap-2">
                  <label htmlFor="fullName" className="text-sm font-semibold text-[#16264C]">
                    Full Name
                  </label>
                  <div className="group relative">
                    <UserRound className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 transition group-focus-within:text-[#16264C]" size={19} />
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      placeholder="Enter your full name"
                      value={fullName}
                      onChange={(event) => setFullName(event.target.value)}
                      required
                      minLength={2}
                      disabled={loading || googleLoading}
                      className="w-full rounded-xl border border-[#E5E2DB] bg-[#FCFBF9] py-3.5 pl-12 pr-4 text-sm text-[#16264C] outline-none transition placeholder:text-gray-600 focus:border-[#F58A1F] focus:bg-white focus:ring-4 focus:ring-[#F58A1F]/10 disabled:opacity-60"
                    />
                  </div>
                </div>

                <div className="grid gap-2">
                  <label htmlFor="email" className="text-sm font-semibold text-[#16264C]">
                    Email Address
                  </label>
                  <div className="group relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 transition group-focus-within:text-[#16264C]" size={19} />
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
                    {password.length > 0 && (
                      <span className="text-xs font-semibold text-gray-500">
                        {strengthLabel[passwordStrength]}
                      </span>
                    )}
                  </div>

                  <div className="group relative">
                    <LockKeyhole className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 transition group-focus-within:text-[#16264C]" size={19} />
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      placeholder="Create a password"
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      required
                      minLength={8}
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

                  <div className="flex gap-1.5" aria-label={`Password strength: ${strengthLabel[passwordStrength] || "Not entered"}`}>
                    {[1, 2, 3, 4].map((level) => (
                      <div
                        key={level}
                        className={`h-1 flex-1 rounded-full transition-colors ${
                          passwordStrength >= level
                            ? strengthColor[passwordStrength]
                            : "bg-gray-200"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-gray-600">
                    Use at least 8 characters for your password.
                  </p>
                </div>

                <div className="grid gap-2">
                  <label htmlFor="confirmPassword" className="text-sm font-semibold text-[#16264C]">
                    Confirm Password
                  </label>
                  <div className="group relative">
                    <LockKeyhole className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 transition group-focus-within:text-[#16264C]" size={19} />
                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      autoComplete="new-password"
                      placeholder="Re-enter your password"
                      value={confirmPassword}
                      onChange={(event) => setConfirmPassword(event.target.value)}
                      required
                      minLength={8}
                      disabled={loading || googleLoading}
                      className="w-full rounded-xl border border-[#E5E2DB] bg-[#FCFBF9] py-3.5 pl-12 pr-12 text-sm text-[#16264C] outline-none transition placeholder:text-gray-600 focus:border-[#F58A1F] focus:bg-white focus:ring-4 focus:ring-[#F58A1F]/10 disabled:opacity-60"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword((current) => !current)}
                      aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 transition hover:text-[#16264C]"
                    >
                      {showConfirmPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                    </button>
                  </div>
                </div>

                {error && (
                  <p role="alert" className="rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-700">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading || googleLoading}
                  className="mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-[#16264C] px-5 py-4 text-sm font-bold text-white shadow-lg shadow-[#16264C]/15 transition hover:-translate-y-0.5 hover:bg-[#203765] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading && <LoaderCircle size={19} className="animate-spin" />}
                  {loading ? "Creating your account..." : "Create Account"}
                </button>

                <p className="text-center text-sm text-gray-500">
                  Already have an account?{" "}
                  <Link to="/login" className="font-bold text-[#16264C] transition hover:text-[#16264C]">
                    Sign In
                  </Link>
                </p>
              </form>

              <div className="mt-7 flex items-center justify-center gap-2 text-xs text-gray-600">
                <ShieldCheck size={15} className="text-[#16264C]" />
                Your information is securely handled.
              </div>
            </div>
          </div>

          <div className="relative hidden min-h-[780px] overflow-hidden bg-[#16264C] p-12 text-white lg:flex lg:flex-col lg:justify-between">
            <div className="absolute -right-32 -top-32 size-96 rounded-full border border-white/10" />
            <div className="absolute -right-20 -top-20 size-72 rounded-full border border-white/10" />
            <div className="absolute -bottom-36 -left-36 size-[440px] rounded-full bg-[#F58A1F]/10 blur-2xl" />

            <div className="relative z-10">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wider text-[#16264C]">
                <Sparkles size={15} />
                THE SHOPSPHERE EXPERIENCE
              </span>

              <h2 className="mt-10 max-w-lg font-serif text-5xl font-bold leading-[1.15] xl:text-6xl">
                Make room for
                <span className="block text-[#16264C]">things you love.</span>
              </h2>

              <p className="mt-6 max-w-md text-sm leading-8 text-white/70">
                Discover your style, keep your favorites close, and enjoy a
                smoother way to shop. Your next great find is just around the
                corner.
              </p>
            </div>

            <div className="relative z-10 grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-white/15 bg-white/[0.07] p-5 backdrop-blur-sm">
                <ShoppingBag className="mb-5 text-[#16264C]" size={25} />
                <p className="font-serif text-xl font-bold">Discover</p>
                <p className="mt-2 text-xs leading-5 text-white/60">
                  Explore products picked for your style.
                </p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/[0.07] p-5 backdrop-blur-sm">
                <CheckCircle2 className="mb-5 text-[#16264C]" size={25} />
                <p className="font-serif text-xl font-bold">Save & Enjoy</p>
                <p className="mt-2 text-xs leading-5 text-white/60">
                  Keep your favorites and shopping organized.
                </p>
              </div>
            </div>

            <p className="relative z-10 text-xs tracking-wide text-white/40">
              SHOPSPHERE · A BETTER WAY TO SHOP
            </p>
          </div>
        </div>
      </section>

      {success && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#16264C]/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="success-title"
        >
          <div
            id="registration-confetti"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          />

          <div className="relative z-10 w-full max-w-md rounded-[28px] border border-[#E9D6B1] bg-white p-8 text-center shadow-2xl animate-[popIn_0.35s_ease-out]">
            <button
              type="button"
              onClick={() => setSuccess(false)}
              aria-label="Close popup"
              className="absolute right-4 top-4 rounded-full p-2 text-gray-600 transition hover:bg-gray-100 hover:text-[#16264C]"
            >
              <X size={20} />
            </button>

            <div className="mx-auto flex size-20 items-center justify-center rounded-full bg-[#E9D6B1] text-[#16264C]">
              <PartyPopper size={39} />
            </div>

            <div className="mt-6 flex items-center justify-center gap-2 text-[#16264C]">
              <Sparkles size={17} />
              <span className="text-[11px] font-bold uppercase tracking-[0.22em]">
                ShopSphere Celebration
              </span>
              <Sparkles size={17} />
            </div>

            <h2
              id="success-title"
              className="mt-3 font-serif text-3xl font-bold text-[#16264C]"
            >
              Congratulations!
            </h2>

            <p className="mt-3 font-semibold text-gray-800">
              Your account has been created.
            </p>

            <p className="mt-3 text-sm leading-7 text-gray-500">
              Welcome to ShopSphere! Check your inbox and verify your email
              address before signing in.
            </p>

            <button
              type="button"
              onClick={() => {
                setSuccess(false);
                window.location.assign("/login");
              }}
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-[#16264C] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#F58A1F]"
            >
              Continue to Login
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes confettiFall {
          0% {
            transform: translateY(-10px) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(110vh) rotate(720deg);
            opacity: 0;
          }
        }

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
          #registration-confetti span {
            animation: none !important;
            display: none;
          }
        }
      `}</style>
    </>
  );
}

export default Register;
