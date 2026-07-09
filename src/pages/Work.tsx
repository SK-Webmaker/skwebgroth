import Reveal from "../components/Reveal";
import WorkCaseStudy from "../components/WorkCaseStudy";
import FinalCTA from "../components/FinalCTA";
import { caseStudies } from "../data/caseStudies";

export default function Work() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pb-8 pt-36 md:px-8 md:pt-44">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Work
          </p>
          <h1 className="mt-4 max-w-3xl text-balance font-display text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
            Builds that earn their keep.
          </h1>
          <p className="mt-4 max-w-xl text-lg text-muted">
            Every project here had one brief: make the phone ring. Screenshots
            are nice, bookings are better.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-24 md:px-8">
        <div className="flex flex-col gap-10">
          {caseStudies.map((study, index) => (
            <WorkCaseStudy key={study.id} study={study} index={index} />
          ))}

          {/* ADD NEXT CASE STUDY HERE
              Add an entry to src/data/caseStudies.ts and it renders here
              and on the Home page automatically. */}
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
