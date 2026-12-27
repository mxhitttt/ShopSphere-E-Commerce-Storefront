
import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  LockKeyhole,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  LoaderCircle,
  ShoppingBag,
} from "lucide-react";
import { supabase } from "../lib/supabase";

function ResetPassword() {
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [validSession, setValidSession] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    let mounted = true;

    const checkSession = async () => {
      const { data, error } = await supabase.auth.getSession();

      if (!mounted) return;

      setValidSession(!error && !!data.session);
      setCheckingSession(false);
    };

    checkSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (!mounted) return;

      if (event === "PASSWORD_RECOVERY" || event === "SIGNED_IN") {
        setValidSession(!!session);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const handleResetPassword = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");

    if (password.length < 8) {
      setMessage("Password must be at least 8 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    setLoading(true);

    const { error } = await supabase.auth.updateUser({
      password,
    });

    setLoading(false);

    if (error) {
      setMessage(error.message);
      return;
    }

    setSuccess(true);
    setPassword("");
    setConfirmPassword("");
  };

  if (checkingSession) {
    return (
      <div className="flex min-h-[75vh] items-center justify-center bg-[#F8F6F1]">
        <LoaderCircle className="h-8 w-8 animate-spin text-[#F58A1F]" />
      </div>
    );
  }

  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-[#F8F6F1] px-4 py-14">
      <div className="w-full max-w-md rounded-3xl border border-[#E9D6B1] bg-white p-7 shadow-[0_20px_60px_rgba(22,38,76,0.08)] sm:p-10">
        <Link
          to="/"
          className="mb-8 flex items-center justify-center gap-2 text-2xl font-bold text-[#16264C]"
        >
          <ShoppingBag className="h-7 w-7 text-[#F58A1F]" />
          <span className="font-serif">ShopSphere</span>
        </Link>

        {success ? (
          <div className="text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-green-600">
              <CheckCircle2 size={34} />
            </div>

            <h1 className="font-serif text-3xl font-bold text-[#16264C]">
              Password Updated!
            </h1>

            <p className="mt-3 text-sm leading-6 text-gray-500">
              Your password has been changed successfully. You can now sign in
              using your new password.
            </p>

            <button
              onClick={() => navigate("/login")}
              className="mt-8 w-full rounded-xl bg-[#16264C] px-5 py-3.5 font-semibold text-white transition hover:bg-[#243B70]"
            >
              Continue to Login
            </button>
          </div>
        ) : !validSession ? (
          <div className="text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-orange-50 text-[#F58A1F]">
              <AlertCircle size={32} />
            </div>

            <h1 className="font-serif text-3xl font-bold text-[#16264C]">
              Link Expired
            </h1>

            <p className="mt-3 text-sm leading-6 text-gray-500">
              This password reset link is invalid, expired, or has already been
              used. Please request a new reset email.
            </p>

            <Link
              to="/login"
              className="mt-8 block w-full rounded-xl bg-[#16264C] px-5 py-3.5 font-semibold text-white transition hover:bg-[#243B70]"
            >
              Back to Login
            </Link>
          </div>
        ) : (
          <>
            <div className="mb-7 text-center">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F58A1F]/10 text-[#F58A1F]">
                <LockKeyhole size={30} />
              </div>

              <h1 className="font-serif text-3xl font-bold text-[#16264C]">
                Create New Password
              </h1>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Choose a strong password to secure your ShopSphere account.
              </p>
            </div>

            <form onSubmit={handleResetPassword} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#16264C]">
                  New Password
                </label>

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Enter new password"
                    required
                    minLength={8}
                    className="w-full rounded-xl border border-gray-200 bg-[#FAFAF8] px-4 py-3 pr-12 text-sm text-[#16264C] outline-none transition focus:border-[#F58A1F] focus:ring-2 focus:ring-[#F58A1F]/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#16264C]"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>

                <p className="mt-2 text-xs text-gray-400">
                  Use at least 8 characters.
                </p>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#16264C]">
                  Confirm New Password
                </label>

                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(event) =>
                      setConfirmPassword(event.target.value)
                    }
                    placeholder="Confirm new password"
                    required
                    minLength={8}
                    className="w-full rounded-xl border border-gray-200 bg-[#FAFAF8] px-4 py-3 pr-12 text-sm text-[#16264C] outline-none transition focus:border-[#F58A1F] focus:ring-2 focus:ring-[#F58A1F]/10"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#16264C]"
                    aria-label={
                      showConfirmPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>
              </div>

              {message && (
                <div className="flex items-start gap-2 rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-600">
                  <AlertCircle size={17} className="mt-0.5 shrink-0" />
                  <span>{message}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#16264C] px-5 py-3.5 font-semibold text-white transition hover:bg-[#243B70] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <LoaderCircle size={19} className="animate-spin" />
                    Updating Password...
                  </>
                ) : (
                  "Update Password"
                )}
              </button>
            </form>
          </>
        )}
      </div>
    </main>
  );
}

export default ResetPassword;
