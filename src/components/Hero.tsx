import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Marquee from "./Marquee";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col justify-end overflow-hidden pt-28">
      {/* Subtle accent glow behind the headline */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-20%] h-[32rem] w-[32rem] rounded-full bg-accent/10 blur-[120px]"
      />

      <div className="mx-auto w-full max-w-6xl px-5 pb-16 md:px-8 md:pb-24">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-accent"
        >
          Web development for local service businesses
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.08 }}
          className="text-balance font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
        >
          Your salon is booked out on Fresha. Your website still looks like{" "}
          <span className="text-accent">2015</span>.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.16 }}
          className="mt-6 max-w-xl text-lg text-muted"
        >
          I build fast, modern, booking-ready websites for salons, beauty
          businesses, trades and food businesses across Melbourne's outer
          south-east — sites that turn Google searches into calls and bookings.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.24 }}
          className="mt-10 flex flex-col gap-4 sm:flex-row"
        >
          <a
            href="/#work"
            className="rounded-full border border-line bg-panel px-8 py-4 text-center font-semibold text-cream transition-all duration-200 hover:scale-105 hover:border-accent hover:text-accent"
          >
            See My Work
          </a>
          <Link
            to="/contact"
            className="rounded-full bg-accent px-8 py-4 text-center font-semibold text-ink transition-all duration-200 hover:scale-105 hover:bg-accent-soft"
          >
            Get a Free Homepage Mockup
          </Link>
        </motion.div>
      </div>

      <Marquee />
    </section>
  );
}
