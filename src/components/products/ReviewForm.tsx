
import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  Star,
  Send,
  LoaderCircle,
  MessageSquare,
  ArrowRight,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import {
  saveProductReview,
  type ProductReview,
} from "../../services/reviews";

interface ReviewFormProps {
  productId: number;
  existingReview?: ProductReview;
  onReviewSaved: (review: ProductReview) => void;
}

function ReviewForm({
  productId,
  existingReview,
  onReviewSaved,
}: ReviewFormProps) {
  const { user, loading: authLoading } = useAuth();

  const [rating, setRating] = useState(existingReview?.rating ?? 0);
  const [reviewText, setReviewText] = useState(
    existingReview?.review_text ?? "",
  );
  const [hoverRating, setHoverRating] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    setRating(existingReview?.rating ?? 0);
    setReviewText(existingReview?.review_text ?? "");
  }, [existingReview]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!user) {
      setError("Please sign in to submit a review.");
      return;
    }

    if (rating < 1 || rating > 5) {
      setError("Please select a star rating.");
      return;
    }

    const trimmedText = reviewText.trim();

    if (trimmedText.length < 10) {
      setError("Your review must contain at least 10 characters.");
      return;
    }

    if (trimmedText.length > 1000) {
      setError("Your review cannot exceed 1000 characters.");
      return;
    }

    setSubmitting(true);
    setError("");
    setSuccess("");

    try {
      const savedReview = await saveProductReview({
        productId,
        user,
        rating,
        reviewText: trimmedText,
      });

      onReviewSaved(savedReview);
      setSuccess(
        existingReview
          ? "Your review has been updated successfully."
          : "Thank you! Your review has been submitted.",
      );
    } catch {
      setError("We couldn't save your review. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (authLoading) {
    return (
      <div className="flex min-h-52 w-full items-center justify-center rounded-2xl bg-[#16264C] px-[2px]">
        <div className="flex flex-col items-center gap-3">
          <LoaderCircle
            size={30}
            className="animate-spin text-[#F58A1F]"
          />
          <p className="text-sm font-medium text-[#E9D6B1]">
            Preparing your review...
          </p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <section className="w-full min-w-0 bg-[#16264C] px-[2px]">
        <div className="relative overflow-hidden rounded-2xl border border-[#E9D6B1]/30 bg-[#16264C] p-5 sm:p-7">
          <div className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full border-[28px] border-[#F58A1F]/10" />

          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#F58A1F]/40 bg-[#F58A1F]/10 text-[#F58A1F]">
              <MessageSquare size={25} />
            </div>

            <div className="min-w-0 flex-1">
              <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-[#E9D6B1]/25 bg-[#E9D6B1]/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#E9D6B1]">
                <Sparkles size={12} className="text-[#F58A1F]" />
                Your opinion matters
              </div>

              <h3 className="text-lg font-bold text-[#E9D6B1] sm:text-xl">
                Share Your Experience
              </h3>

              <p className="mt-1 max-w-xl text-sm leading-6 text-[#E9D6B1]/75">
                Sign in to rate this product and share your honest feedback
                with the ShopSphere community.
              </p>
            </div>

            <Link
              to="/login"
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#F58A1F] px-5 py-3 text-sm font-bold text-[#16264C] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E9D6B1] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F58A1F]"
            >
              Sign In to Review
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const profileImage =
    user.user_metadata?.avatar_url ||
    user.user_metadata?.picture ||
    "";

  const displayName =
    user.user_metadata?.full_name ||
    user.user_metadata?.name ||
    user.email ||
    "ShopSphere User";

  const profileInitial = displayName.charAt(0).toUpperCase();

  return (
    <section className="w-full min-w-0 bg-[#16264C] px-[2px]">
      <form
        id="review-form"
        onSubmit={handleSubmit}
        className="relative w-full min-w-0 overflow-hidden rounded-2xl border border-[#E9D6B1]/30 bg-[#16264C] shadow-xl shadow-[#16264C]/15"
      >
        <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full border-[35px] border-[#F58A1F]/[0.07]" />

        <div className="relative p-4 sm:p-6">
          <div className="flex min-w-0 items-center gap-3 border-b border-[#E9D6B1]/25 pb-4">
            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-[#F58A1F] bg-[#E9D6B1]">
              {profileImage ? (
                <img
                  src={profileImage}
                  alt={`${displayName}'s profile`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-lg font-extrabold text-[#16264C]">
                  {profileInitial}
                </div>
              )}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base font-bold text-[#E9D6B1] sm:text-lg">
                  {existingReview ? "Update Your Review" : "Write a Review"}
                </h3>

                <span className="rounded-full border border-[#F58A1F]/40 bg-[#F58A1F]/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#F58A1F]">
                  {existingReview ? "Editing" : "Customer feedback"}
                </span>
              </div>

              <p className="mt-1 truncate text-xs text-[#E9D6B1]/65">
                Sharing as {displayName}
              </p>
            </div>

            <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E9D6B1]/20 bg-[#E9D6B1]/10 text-[#F58A1F] sm:flex">
              <MessageSquare size={19} />
            </div>
          </div>

          <div className="mt-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="text-sm font-bold text-[#E9D6B1]">
                  How would you rate this product?
                </h4>
                <p className="mt-1 text-xs text-[#E9D6B1]/55">
                  Select your overall experience.
                </p>
              </div>

              {rating > 0 && (
                <span className="rounded-lg border border-[#F58A1F]/35 bg-[#F58A1F]/10 px-3 py-1.5 text-xs font-bold text-[#F58A1F]">
                  {rating}.0 / 5
                </span>
              )}
            </div>

            <div
              className="mt-3 flex flex-wrap items-center gap-1"
              onMouseLeave={() => setHoverRating(0)}
            >
              {Array.from({ length: 5 }, (_, index) => {
                const value = index + 1;
                const active = value <= (hoverRating || rating);

                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => {
                      setRating(value);
                      setError("");
                      setSuccess("");
                    }}
                    onMouseEnter={() => setHoverRating(value)}
                    aria-label={`Rate ${value} out of 5 stars`}
                    aria-pressed={rating === value}
                    className="flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-150 hover:scale-110 hover:bg-[#F58A1F]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F58A1F]"
                  >
                    <Star
                      size={27}
                      strokeWidth={1.8}
                      fill={active ? "currentColor" : "none"}
                      className={
                        active
                          ? "text-[#F58A1F]"
                          : "text-[#E9D6B1]/35"
                      }
                    />
                  </button>
                );
              })}

              <span className="ml-2 text-xs font-medium text-[#E9D6B1]/65">
                {rating === 5
                  ? "Excellent!"
                  : rating === 4
                    ? "Very Good"
                    : rating === 3
                      ? "Good"
                      : rating === 2
                        ? "Fair"
                        : rating === 1
                          ? "Poor"
                          : "Choose a rating"}
              </span>
            </div>
          </div>

          <div className="mt-5">
            <div className="mb-2 flex items-center justify-between gap-2">
              <label
                htmlFor="review-text"
                className="text-sm font-bold text-[#E9D6B1]"
              >
                Tell us about your experience
              </label>

              <span
                className={`text-xs tabular-nums ${
                  reviewText.length >= 1000
                    ? "font-bold text-[#F58A1F]"
                    : "text-[#E9D6B1]/50"
                }`}
              >
                {reviewText.length}/1000
              </span>
            </div>

            <textarea
              id="review-text"
              value={reviewText}
              onChange={(event) => {
                setReviewText(event.target.value);
                setError("");
                setSuccess("");
              }}
              placeholder="What did you like or dislike about this product? Share the details that could help other shoppers..."
              rows={4}
              maxLength={1000}
              required
              className="w-full min-w-0 resize-y rounded-xl border border-[#E9D6B1]/35 bg-[#E9D6B1]/[0.07] px-4 py-3.5 text-sm leading-6 text-[#E9D6B1] outline-none transition-all placeholder:text-[#E9D6B1]/40 hover:border-[#E9D6B1]/55 focus:border-[#F58A1F] focus:bg-[#E9D6B1]/[0.10] focus:ring-2 focus:ring-[#F58A1F]/15"
            />

            <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
              <p className="text-[11px] text-[#E9D6B1]/55">
                Minimum 10 characters required.
              </p>
              <p className="text-[11px] text-[#E9D6B1]/55">
                Keep your feedback helpful and respectful.
              </p>
            </div>
          </div>

          {error && (
            <p
              role="alert"
              className="mt-4 rounded-xl border border-[#F58A1F]/50 bg-[#F58A1F]/10 px-4 py-3 text-xs leading-5 text-[#E9D6B1] sm:text-sm"
            >
              {error}
            </p>
          )}

          {success && (
            <p
              role="status"
              className="mt-4 flex items-center gap-2 rounded-xl border border-[#E9D6B1]/40 bg-[#E9D6B1]/10 px-4 py-3 text-xs leading-5 text-[#E9D6B1] sm:text-sm"
            >
              <ShieldCheck size={17} className="shrink-0 text-[#F58A1F]" />
              {success}
            </p>
          )}

          <div className="mt-5 flex flex-col gap-3 border-t border-[#E9D6B1]/25 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-5 text-[#E9D6B1]/65">
              Your honest feedback helps other shoppers make better choices.
            </p>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#F58A1F] px-6 py-3 text-sm font-bold text-[#16264C] shadow-lg shadow-black/10 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E9D6B1] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F58A1F] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {submitting ? (
                <>
                  <LoaderCircle size={17} className="animate-spin" />
                  Saving Review...
                </>
              ) : (
                <>
                  <Send size={16} />
                  {existingReview ? "Update Review" : "Submit Review"}
                  <ArrowRight size={15} />
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}

export default ReviewForm;
