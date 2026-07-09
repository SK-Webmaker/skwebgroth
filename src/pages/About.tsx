import Reveal from "../components/Reveal";
import Approach from "../components/Approach";
import FinalCTA from "../components/FinalCTA";

export default function About() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pb-8 pt-36 md:px-8 md:pt-44">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            About
          </p>
          <h1 className="mt-4 max-w-3xl text-balance font-display text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
            One developer. Local businesses. No middlemen.
          </h1>
          <div className="mt-8 max-w-2xl space-y-5 text-lg text-muted">
            <p>
              SKWEBGROWTH is a solo web development studio based in Clyde North,
              Victoria, working with local service businesses across Melbourne's
              outer south-east — hair salons, beauty businesses, trades, food and
              hospitality.
            </p>
            <p>
              The pattern is always the same: the business is good. The bookings
              come from Instagram, word of mouth, Fresha. But the website is
              either missing, or it's a 2015 relic that makes a great business
              look average. That gap is exactly what I fix.
            </p>
            <p>
              I build fast, modern, booking-ready sites — and the systems behind
              them: lead capture, booking integration, notifications, local SEO.
              You deal directly with me from first message to launch, and after.
            </p>
          </div>
        </Reveal>
      </section>

      <Approach />
      <FinalCTA />
    </>
  );
}
