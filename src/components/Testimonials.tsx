import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Reveal from "./Reveal";

type Testimonial = {
  quote: string;
  name: string;
  business: string;
};

const testimonials: Testimonial[] = [
  // REPLACE WITH REAL TESTIMONIAL
  {
    quote:
      "I didn't even have a website before this. Now clients tell me they booked because the site made us look like the most professional salon in the area.",
    name: "Placeholder — Salon Owner",
    business: "Hair & Beauty, Melbourne",
  },
  // REPLACE WITH REAL TESTIMONIAL
  {
    quote:
      "Fast, straight-up, and no jargon. I asked for changes and they were live the same day. Try getting that from an agency.",
    name: "Placeholder — Trades Business",
    business: "Mobile Services, South-East Melbourne",
  },
  // REPLACE WITH REAL TESTIMONIAL
  {
    quote:
      "The enquiry form actually works — we get an email the second someone fills it in. We used to find messages weeks late.",
    name: "Placeholder — Café Owner",
    business: "Food & Hospitality, VIC",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const reduceMotion = useReducedMotion();

  const go = (next: number) => {
    setDirection(next > index ? 1 : -1);
    setIndex((next + testimonials.length) % testimonials.length);
  };

  const active = testimonials[index];

  return (
    <section className="border-y border-line bg-panel">
      <div className="mx-auto max-w-4xl px-5 py-24 md:px-8 md:py-32">
        <Reveal>
          <p className="text-center text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            What clients say
          </p>
        </Reveal>

        <div className="relative mt-10 min-h-[16rem] sm:min-h-[13rem]">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.blockquote
              key={index}
              initial={reduceMotion ? false : { opacity: 0, x: 32 * direction }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, x: -32 * direction }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="text-center"
            >
              <p className="text-balance font-display text-xl font-medium leading-relaxed sm:text-2xl">
                “{active.quote}”
              </p>
              <footer className="mt-6 text-sm text-muted">
                <span className="font-semibold text-cream">{active.name}</span>
                {" · "}
                {active.business}
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex items-center justify-center gap-6">
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={() => go(index - 1)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-cream transition-all duration-200 hover:scale-105 hover:border-accent hover:text-accent"
          >
            ←
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to testimonial ${i + 1}`}
                onClick={() => go(i)}
                className={`h-2 rounded-full transition-all duration-200 ${
                  i === index ? "w-6 bg-accent" : "w-2 bg-line hover:bg-muted"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            aria-label="Next testimonial"
            onClick={() => go(index + 1)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-cream transition-all duration-200 hover:scale-105 hover:border-accent hover:text-accent"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
