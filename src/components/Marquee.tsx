const keywords = [
  "Salons",
  "Beauty",
  "Trades",
  "Food & Hospitality",
  "Local Business",
];

export default function Marquee() {
  // Content is duplicated so the -50% translate loops seamlessly.
  const row = [...keywords, ...keywords, ...keywords, ...keywords];

  return (
    <div className="relative overflow-hidden border-y border-line py-5">
      <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
        {row.map((word, i) => (
          <span key={i} className="flex items-center gap-8">
            <span className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-muted">
              {word}
            </span>
            <span className="text-accent">·</span>
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink to-transparent" />
    </div>
  );
}
