import Reveal from "./Reveal";
import type { CaseStudy } from "../data/caseStudies";

type WorkCaseStudyProps = {
  study: CaseStudy;
  index: number;
};

export default function WorkCaseStudy({ study, index }: WorkCaseStudyProps) {
  const reversed = index % 2 === 1;

  return (
    <Reveal>
      <article
        className={`group flex flex-col gap-8 rounded-3xl border border-line bg-panel p-6 transition-colors duration-300 hover:border-accent/40 md:p-10 lg:flex-row lg:items-center lg:gap-12 ${
          reversed ? "lg:flex-row-reverse" : ""
        }`}
      >
        {/* Placeholder image block — swap for a real screenshot */}
        <div
          className={`relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-gradient-to-br lg:w-1/2 ${study.imageGradient}`}
        >
          <div className="absolute inset-0 flex items-center justify-center p-6">
            <span className="rounded-full border border-cream/20 bg-ink/60 px-4 py-2 text-center text-sm text-muted">
              {study.imageLabel}
            </span>
          </div>
          <div className="absolute bottom-4 left-4 font-display text-sm font-semibold uppercase tracking-[0.2em] text-cream/60">
            {study.client} — {study.location}
          </div>
        </div>

        <div className="lg:w-1/2">
          <p className="font-display text-sm font-semibold text-accent">
            {String(index + 1).padStart(2, "0")} — Case study
          </p>
          <h3 className="mt-3 text-balance font-display text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
            {study.headline}
          </h3>
          <p className="mt-4 text-muted">{study.narrative}</p>

          <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {study.stats.map((stat) => (
              <li
                key={stat}
                className="rounded-xl border border-line bg-ink px-4 py-3 text-sm font-semibold transition-colors duration-200 group-hover:border-accent/30"
              >
                <span className="mr-2 text-accent">✓</span>
                {stat}
              </li>
            ))}
          </ul>

          {study.liveUrl && (
            <a
              href={study.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 font-semibold text-accent transition-colors hover:text-accent-soft"
            >
              View live site
              <span aria-hidden>↗</span>
            </a>
          )}
        </div>
      </article>
    </Reveal>
  );
}
