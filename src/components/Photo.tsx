// 写真を、表示の幅に合う版（AVIF を先に、WebP を次に）で読ませる。小さい版は scripts/make-variants.py で作る。
// next.config の images.unoptimized で next/image は元の大きさのまま送るため、写真の面はこちらを使う

const WIDTHS = [480, 680, 960, 1440];

const set = (src: string, ext: "avif" | "webp") =>
  WIDTHS.map((w) => `${src.replace(/\.webp$/, "")}-${w}.${ext} ${w}w`).join(", ");

export default function Photo({
  src,
  alt,
  sizes,
  className = "",
  priority = false,
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <picture>
      <source type="image/avif" srcSet={set(src, "avif")} sizes={sizes} />
      <source type="image/webp" srcSet={set(src, "webp")} sizes={sizes} />
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : undefined}
        className={`absolute inset-0 h-full w-full ${className}`}
      />
    </picture>
  );
}
