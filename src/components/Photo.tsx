import Image from "next/image";
import type { MediaSlot } from "@/lib/media";

/* Renders an authentic photograph, or, while a slot has no live photography
 * yet, an elegant gray/champagne placeholder carrying the AA monogram and a
 * caption describing the shot that belongs there. */
export default function Photo({
  media,
  src,
  label,
  alt,
  className = "",
  sizes = "100vw",
  priority = false,
  position,
}: {
  media?: MediaSlot;
  src?: string | null;
  label?: string;
  alt?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  position?: string;
}) {
  const source = src !== undefined ? src : media?.src ?? null;
  const caption = label ?? media?.label ?? "";
  const objectPosition = position ?? media?.position;

  return (
    <div className={`relative overflow-hidden bg-mist ${className}`}>
      {source ? (
        <Image
          src={source}
          alt={alt ?? caption}
          fill
          sizes={sizes}
          priority={priority}
          unoptimized={source.startsWith("http")}
          className="object-cover"
          style={objectPosition ? { objectPosition } : undefined}
        />
      ) : (
        <Placeholder label={caption} />
      )}
    </div>
  );
}

export function Placeholder({ label }: { label: string }) {
  return (
    <div
      role="img"
      aria-label={label ? `Photograph coming soon: ${label}` : "Photograph coming soon"}
      className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#F1EDE6] via-[#ECE5D9] to-[#E4D6BB]"
    >
      <Image
        src="/images/logo-mark.png"
        alt=""
        width={568}
        height={437}
        className="h-auto w-[22%] min-w-[44px] max-w-[120px] opacity-[0.16] grayscale"
      />
      {label && (
        <p className="mt-4 px-6 text-center text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-champagne-deep/70">
          {label}
        </p>
      )}
    </div>
  );
}
