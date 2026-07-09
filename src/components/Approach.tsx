import Reveal from "./Reveal";

const points = [
  {
    title: "You talk to the builder",
    description:
      "No account managers, no ticket queues. You message me, and the person who replies is the person writing the code.",
  },
  {
    title: "Fast turnaround",
    description:
      "Modern tooling and rapid iteration mean a first version in days, not months. You see progress while it's happening.",
  },
  {
    title: "Fair pricing for local businesses",
    description:
      "Priced for salons and sole traders, not corporates. You pay for outcomes — calls, bookings, enquiries — not agency overhead.",
  },
  {
    title: "Built to convert, not to impress designers",
    description:
      "Every page has a job: get the visitor to book, call or ask for a quote. If it doesn't help that, it doesn't go on the site.",
  },
];

export default function Approach() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <Reveal>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
          Why SKWEBGROWTH
        </p>
        <h2 className="mt-4 max-w-3xl text-balance font-display text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
          Small studio. Zero fluff. Full attention.
        </h2>
      </Reveal>

      <div className="mt-14 grid gap-6 sm:grid-cols-2">
        {points.map((point, i) => (
          <Reveal key={point.title} delay={i * 0.05}>
            <div className="h-full rounded-2xl border border-line bg-panel p-7 transition-all duration-200 hover:-translate-y-1 hover:border-accent/40">
              <h3 className="font-display text-xl font-bold tracking-tight">
                {point.title}
              </h3>
              <p className="mt-3 text-muted">{point.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
