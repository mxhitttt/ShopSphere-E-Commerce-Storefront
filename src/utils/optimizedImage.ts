
const RESPONSIVE_WIDTHS = [160, 320, 480, 640, 800];

export function getOptimizedImageUrl(
  imageUrl: string,
  width: number,
): string {
  try {
    const url = new URL(imageUrl);

    if (url.hostname !== "images.unsplash.com") {
      return imageUrl;
    }

    url.searchParams.set("auto", "format");
    url.searchParams.set("fit", "max");
    url.searchParams.set("q", "70");
    url.searchParams.set("w", String(width));

    return url.toString();
  } catch {
    return imageUrl;
  }
}

export function getResponsiveImageSrcSet(imageUrl: string): string {
  return RESPONSIVE_WIDTHS
    .map(
      (width) =>
        `${getOptimizedImageUrl(imageUrl, width)} ${width}w`,
    )
    .join(", ");
}
