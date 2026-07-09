import Reveal from "./Reveal";

const services = [
  {
    number: "01",
    title: "Website Design & Build",
    description:
      "Custom-built, fast, mobile-first sites for local businesses. No bloated templates, no page builders held together with duct tape.",
  },
  {
    number: "02",
    title: "Booking & Systems Integration",
    description:
      "Fresha, Supabase and automated notifications wired straight into your site — so bookings and enquiries never slip through the cracks.",
  },
  {
    number: "03",
    title: "Local SEO & Visibility",
    description:
      "Technical SEO fixes, Google Business Profile and directory accuracy. If someone nearby searches for what you do, you show up.",
  },
  {
    number: "04",
    title: "Ongoing Site Management",
    description:
      "Updates, content changes, small fixes. Your site stays current instead of quietly rotting for three years.",
  },
];

export default function Services() {
  return (
    <section id="services" className="scroll-mt-24 border-y border-line bg-panel">
      <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Services
          </p>
          <h2 className="mt-4 max-w-3xl text-balance font-display text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
            Everything your business needs to win online. Nothing it doesn't.
          </h2>
        </Reveal>

        <div className="mt-14 flex flex-col divide-y divide-line border-t border-line">
          {services.map((service, i) => (
            <Reveal key={service.number} delay={i * 0.05}>
              <div className="group flex flex-col gap-3 py-8 transition-colors duration-200 sm:flex-row sm:items-baseline sm:gap-10 md:py-10">
                <span className="font-display text-sm font-semibold text-accent">
                  {service.number}
                </span>
                <div>
                  <h3 className="font-display text-2xl font-bold tracking-tight transition-colors duration-200 group-hover:text-accent sm:text-3xl">
                    {service.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-muted">{service.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
