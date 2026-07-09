import { Link } from "react-router-dom";
import Reveal from "./Reveal";

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[120px]"
      />
      <div className="relative mx-auto max-w-4xl px-5 py-28 text-center md:px-8 md:py-40">
        <Reveal>
          <h2 className="text-balance font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
            Your competitors' websites are bad.
            <br />
            <span className="text-accent">That's your opening.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted">
            I'll design a free homepage mockup for your business — no deposit, no
            commitment. If you like it, we build it. If you don't, you've lost
            nothing.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              to="/contact"
              className="rounded-full bg-accent px-8 py-4 font-semibold text-ink transition-all duration-200 hover:scale-105 hover:bg-accent-soft"
            >
              Get a Free Homepage Mockup
            </Link>
            <Link
              to="/contact"
              className="rounded-full border border-line bg-panel px-8 py-4 font-semibold text-cream transition-all duration-200 hover:scale-105 hover:border-accent hover:text-accent"
            >
              Book a Call
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
