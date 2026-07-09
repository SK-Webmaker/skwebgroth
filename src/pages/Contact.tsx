import Reveal from "../components/Reveal";
import ContactForm from "../components/ContactForm";

export default function Contact() {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-24 pt-36 md:px-8 md:pt-44">
      <div className="grid gap-14 lg:grid-cols-2">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Contact
          </p>
          <h1 className="mt-4 text-balance font-display text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
            Let's fix your website.
          </h1>
          <p className="mt-6 max-w-md text-lg text-muted">
            Tell me about your business and I'll come back with a free homepage
            mockup — a real design for your actual business, not a template. No
            deposit, no obligation.
          </p>
          <ul className="mt-8 space-y-3 text-muted">
            <li>
              <span className="mr-2 text-accent">✓</span>Free homepage mockup,
              usually within a few days
            </li>
            <li>
              <span className="mr-2 text-accent">✓</span>Straight answers — no
              sales calls, no pressure
            </li>
            <li>
              <span className="mr-2 text-accent">✓</span>Based in Clyde North,
              serving Melbourne's outer south-east
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
