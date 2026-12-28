
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  MessageSquare,
  Star,
  Trash2,
  Pencil,
  LoaderCircle,
  MessageCircle,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import {
  deleteProductReview,
  getProductReviews,
  type ProductReview,
} from "../../services/reviews";
import ReviewForm from "./ReviewForm";

interface ProductReviewsProps {
  productId: number;
}

function ProductReviews({ productId }: ProductReviewsProps) {
  const { user } = useAuth();

  const [reviews, setReviews] = useState<ProductReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const loadReviews = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = await getProductReviews(productId);
      setReviews(data);
    } catch {
      setError("We couldn't load reviews right now. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [productId]);

  useEffect(() => {
    void loadReviews();
  }, [loadReviews]);

  const summary = useMemo(() => {
    const total = reviews.length;
    const average = total
      ? reviews.reduce((sum, review) => sum + review.rating, 0) / total
      : 0;

    const distribution = [5, 4, 3, 2, 1].map((rating) => ({
      rating,
      count: reviews.filter((review) => review.rating === rating).length,
    }));

    return { total, average, distribution };
  }, [reviews]);

  const ownReview = reviews.find(
    (review) => review.user_id === user?.id
  );

  const handleReviewSaved = (savedReview: ProductReview) => {
    setReviews((current) => {
      const exists = current.some(
        (review) => review.id === savedReview.id
      );

      if (exists) {
        return current.map((review) =>
          review.id === savedReview.id ? savedReview : review
        );
      }

      return [savedReview, ...current];
    });
  };

  const handleDelete = async (reviewId: string) => {
    if (!window.confirm("Are you sure you want to delete your review?")) {
      return;
    }

    setDeletingId(reviewId);
    setError("");

    try {
      await deleteProductReview(reviewId);
      setReviews((current) =>
        current.filter((review) => review.id !== reviewId)
      );
    } catch {
      setError("Unable to delete your review. Please try again.");
    } finally {
      setDeletingId(null);
    }
  };

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  return (
    <section
      id="reviews"
      className="w-full min-w-0 border-t border-[#E7E9ED] bg-white py-12 sm:py-16"
    >
      <div className="mx-auto w-full max-w-7xl min-w-0 px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 sm:mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[2px] text-[#16264C]">
              Customer Feedback
            </p>
            <h2 className="mt-2 font-serif text-2xl font-bold text-[#16264C] sm:text-3xl">
              Reviews & Ratings
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Honest opinions from our shopping community.
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm font-medium text-gray-500">
            <MessageSquare size={17} />
            {summary.total} {summary.total === 1 ? "Review" : "Reviews"}
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {error}
            <button
              type="button"
              onClick={loadReviews}
              className="ml-2 font-semibold underline"
            >
              Try again
            </button>
          </div>
        )}

        <div className="grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10">
          <div className="min-w-0 rounded-2xl border border-[#E8E4DC] bg-[#FAF8F4] p-5 sm:p-7">
            <p className="text-sm font-semibold text-[#16264C]">
              Overall Rating
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="font-serif text-5xl font-bold text-[#16264C]">
                {summary.total ? summary.average.toFixed(1) : "—"}
              </span>

              <div>
                <div className="flex items-center gap-0.5 text-[#16264C]">
                  {Array.from({ length: 5 }, (_, index) => (
                    <Star
                      key={index}
                      size={17}
                      fill={
                        index < Math.round(summary.average)
                          ? "currentColor"
                          : "none"
                      }
                    />
                  ))}
                </div>
                <p className="mt-1 text-xs text-gray-500">
                  {summary.total} customer{" "}
                  {summary.total === 1 ? "review" : "reviews"}
                </p>
              </div>
            </div>

            <div className="mt-7 space-y-3">
              {summary.distribution.map(({ rating, count }) => (
                <div
                  key={rating}
                  className="flex items-center gap-3 text-sm"
                >
                  <span className="flex w-9 shrink-0 items-center gap-1 font-medium text-[#16264C]">
                    {rating}
                    <Star
                      size={13}
                      fill="currentColor"
                      className="text-[#16264C]"
                    />
                  </span>

                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#E7E2D8]">
                    <div
                      className="h-full rounded-full bg-[#F58A1F] transition-all duration-500"
                      style={{
                        width: summary.total
                          ? `${(count / summary.total) * 100}%`
                          : "0%",
                      }}
                    />
                  </div>

                  <span className="w-7 text-right text-xs tabular-nums text-gray-500">
                    {count}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="min-w-0">
            <div className="mb-5 flex items-center justify-between gap-3">
              <h3 className="font-serif text-xl font-bold text-[#16264C]">
                Customer Reviews
              </h3>
              <span className="text-xs text-gray-500">
                Latest first
              </span>
            </div>

            {loading ? (
              <div className="flex min-h-48 items-center justify-center rounded-2xl border border-gray-200">
                <LoaderCircle
                  size={26}
                  className="animate-spin text-[#16264C]"
                />
              </div>
            ) : reviews.length === 0 ? (
              <div className="flex min-h-48 flex-col items-center justify-center rounded-2xl border border-dashed border-[#D8DCE3] px-5 py-8 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F8F4EB] text-[#16264C]">
                  <MessageCircle size={22} />
                </div>
                <h4 className="mt-4 font-semibold text-[#16264C]">
                  No reviews yet
                </h4>
                <p className="mt-1 max-w-xs text-sm leading-6 text-gray-500">
                  Be the first to share your experience with this product.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {reviews.map((review) => {
                  const isOwner = user?.id === review.user_id;

                  return (
                    <article
                      key={review.id}
                      className="min-w-0 rounded-2xl border border-[#E8E4DC] bg-white p-4 transition-shadow hover:shadow-md sm:p-5"
                    >
                      <div className="flex min-w-0 items-start justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E9D6B1] font-serif font-bold text-[#16264C]">
                            {review.reviewer_name.charAt(0).toUpperCase()}
                          </div>

                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold text-[#16264C]">
                              {review.reviewer_name}
                            </p>
                            <p className="mt-0.5 text-xs text-gray-600">
                              {formatDate(review.created_at)}
                            </p>
                          </div>
                        </div>

                        {isOwner && (
                          <div className="flex shrink-0 items-center gap-1">
                            <button
                              type="button"
                              onClick={() => {
                                document
                                  .getElementById("review-form")
                                  ?.scrollIntoView({ behavior: "smooth" });
                              }}
                              aria-label="Edit your review"
                              className="flex h-9 w-9 items-center justify-center rounded-full text-gray-500 transition-colors hover:bg-[#F8F4EB] hover:text-[#16264C]"
                            >
                              <Pencil size={16} />
                            </button>

                            <button
                              type="button"
                              onClick={() => handleDelete(review.id)}
                              disabled={deletingId === review.id}
                              aria-label="Delete your review"
                              className="flex h-9 w-9 items-center justify-center rounded-full text-gray-600 transition-colors hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                            >
                              {deletingId === review.id ? (
                                <LoaderCircle
                                  size={16}
                                  className="animate-spin"
                                />
                              ) : (
                                <Trash2 size={16} />
                              )}
                            </button>
                          </div>
                        )}
                      </div>

                      <div className="mt-4 flex items-center gap-1 text-[#16264C]">
                        {Array.from({ length: 5 }, (_, index) => (
                          <Star
                            key={index}
                            size={15}
                            fill={
                              index < review.rating
                                ? "currentColor"
                                : "none"
                            }
                          />
                        ))}
                      </div>

                      <p className="mt-3 break-words text-sm leading-7 text-gray-600">
                        {review.review_text}
                      </p>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <div className="mt-8">
          <ReviewForm
            productId={productId}
            existingReview={ownReview}
            onReviewSaved={handleReviewSaved}
          />
        </div>
      </div>
    </section>
  );
}

export default ProductReviews;
