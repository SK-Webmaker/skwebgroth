import Reveal from "./Reveal";
import WorkCaseStudy from "./WorkCaseStudy";
import { caseStudies } from "../data/caseStudies";

export default function WorkSection() {
  return (
    <section id="work" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 md:px-8 md:py-32">
      <Reveal>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
          Work
        </p>
        <h2 className="mt-4 max-w-3xl text-balance font-display text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
          Proof, not promises.
        </h2>
        <p className="mt-4 max-w-xl text-lg text-muted">
          Real builds for real local businesses — with the systems behind them,
          not just the paint job.
        </p>
      </Reveal>

      <div className="mt-14 flex flex-col gap-10">
        {caseStudies.map((study, index) => (
          <WorkCaseStudy key={study.id} study={study} index={index} />
        ))}

        {/* ADD NEXT CASE STUDY HERE
            Duplicate an entry in src/data/caseStudies.ts (id, client, headline,
            narrative, stats, imageLabel/liveUrl) and it will render automatically. */}
      </div>
    </section>
  );
}
