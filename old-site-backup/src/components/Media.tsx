import { asset } from "@/lib/asset";

/*
 * An image slot on a project page.
 * - With `src`: shows the image. Pass `ratio` to crop it to a fixed shape (useful for side-by-side pairs).
 * - Without `src`: shows a gray placeholder box with the label, until the image is added.
 */
export default function Media({ label, ratio, src }: { label: string; ratio?: string; src?: string }) {
  if (src) {
    return (
      <figure className="pj-media has-img" style={ratio ? { aspectRatio: ratio } : undefined}>
        <img src={asset(src)} alt={label} loading="lazy" decoding="async" />
      </figure>
    );
  }
  return (
    <figure className="pj-media" style={{ aspectRatio: ratio ?? "16 / 10" }} role="img" aria-label={label}>
      <span>[Image] {label}</span>
    </figure>
  );
}
