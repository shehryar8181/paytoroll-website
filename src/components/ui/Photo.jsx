/**
 * Responsive photo from Unsplash (dummy imagery until the real assets exist).
 * Sizes the request to the slot with srcset; lazy by default.
 * Swap `id` for the final asset when it is ready.
 */
const WIDTHS = [480, 800, 1200, 1600, 2000];

const url = (id, width) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=70&w=${width}`;

export default function Photo({ id, alt, sizes = "100vw", priority = false, className = "", ratio, position = "center" }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={url(id, 1200)}
      srcSet={WIDTHS.map((width) => `${url(id, width)} ${width}w`).join(", ")}
      sizes={sizes}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={`block h-full w-full object-cover ${className}`}
      style={{ aspectRatio: ratio, objectPosition: position }}
    />
  );
}
