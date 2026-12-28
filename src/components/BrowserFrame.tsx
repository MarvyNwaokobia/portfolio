import Image, { type StaticImageData } from "next/image";

export default function BrowserFrame({
  image,
  alt,
  url,
  sizes,
  eager = false,
  className = "",
}: {
  image: StaticImageData;
  alt: string;
  url: string;
  sizes: string;
  eager?: boolean;
  className?: string;
}) {
  return (
    <div className={`overflow-hidden rounded-xl border border-border bg-card shadow-[0_24px_60px_-24px_rgba(29,15,20,0.45)] ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-border px-3 py-2">
        {[0, 1, 2].map((i) => (
          <span key={i} aria-hidden className="h-2 w-2 rounded-full bg-foreground/20" />
        ))}
        <span className="ml-2 truncate font-mono text-[11px] text-muted-foreground">
          {url.replace("https://", "")}
        </span>
      </div>
      <Image
        src={image}
        alt={alt}
        sizes={sizes}
        placeholder="blur"
        loading={eager ? "eager" : "lazy"}
        className="h-auto w-full"
      />
    </div>
  );
}
