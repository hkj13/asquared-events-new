export default function Marquee({
  items,
  className = "",
}: {
  items: string[];
  className?: string;
}) {
  const row = [...items, ...items];
  return (
    <div className={`overflow-hidden ${className}`}>
      <div className="marquee-track animate-marquee">
        {row.map((item, i) => (
          <span key={i} className="flex items-center whitespace-nowrap">
            <span className="font-display text-3xl italic text-ink/80 md:text-5xl">
              {item}
            </span>
            <span className="mx-8 text-gold md:mx-12" aria-hidden>
              &#10022;
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
