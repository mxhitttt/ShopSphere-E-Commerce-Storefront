
import type { User } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";

export interface ProductReview {
  id: string;
  product_id: number;
  user_id: string;
  reviewer_name: string;
  rating: number;
  review_text: string;
  created_at: string;
  updated_at: string;
}

export interface ReviewInput {
  productId: number;
  user: User;
  rating: number;
  reviewText: string;
}

export async function getProductReviews(
  productId: number
): Promise<ProductReview[]> {
  const { data, error } = await supabase
    .from("product_reviews")
    .select("*")
    .eq("product_id", productId)
    .order("created_at", { ascending: false });

  if (error) {
    throw error;
  }

  return (data ?? []) as ProductReview[];
}

export async function saveProductReview({
  productId,
  user,
  rating,
  reviewText,
}: ReviewInput): Promise<ProductReview> {
  const fullName = user.user_metadata?.full_name;

  const reviewerName =
    typeof fullName === "string" && fullName.trim()
      ? fullName.trim()
      : user.email?.split("@")[0] || "Customer";

  const { data, error } = await supabase
    .from("product_reviews")
    .upsert(
      {
        product_id: productId,
        user_id: user.id,
        reviewer_name: reviewerName,
        rating,
        review_text: reviewText.trim(),
        updated_at: new Date().toISOString(),
      },
      {
        onConflict: "product_id,user_id",
      }
    )
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data as ProductReview;
}

export async function deleteProductReview(
  reviewId: string
): Promise<void> {
  const { error } = await supabase
    .from("product_reviews")
    .delete()
    .eq("id", reviewId);

  if (error) {
    throw error;
  }
}
