import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Link } from "react-router-dom";
import Marquee from "./Marquee";
import HeroScene from "./HeroScene";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  // Cinematic exit: hero content drifts up and fades as you scroll past it.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -90]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.15]);
  // Scroll-linked 3D: the scene tips back in perspective, recedes and fades
  // as it leaves the viewport — like a camera pulling away from it.
  const sceneY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -160]);
  const sceneRotateX = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 32]);
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, reduceMotion ? 1 : 0.9]);
  const sceneOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.15]);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen flex-col justify-end overflow-hidden pt-28"
    >
      {/* Cinematic backdrop: accent glow with a slow drift, vignette, film grain */}
      <motion.div
        aria-hidden
        animate={
          reduceMotion
            ? undefined
            : { scale: [1, 1.15, 1], opacity: [0.8, 1, 0.8] }
        }
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-40 right-[-15%] h-[36rem] w-[36rem] rounded-full bg-accent/15 blur-[130px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 left-[-10%] h-[24rem] w-[24rem] rounded-full bg-accent/5 blur-[100px]"
      />
      <div aria-hidden className="vignette pointer-events-none absolute inset-0" />
      <div aria-hidden className="grain pointer-events-none absolute inset-0 opacity-[0.07]" />

      <div className="relative mx-auto grid w-full max-w-6xl flex-1 items-center gap-14 px-5 pb-16 pt-8 md:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
        <motion.div style={{ y: contentY, opacity: contentOpacity }}>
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
            className="text-balance font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl xl:text-7xl"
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
            south-east — sites that turn Google searches into calls and
            bookings.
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
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
          style={{
            y: sceneY,
            rotateX: sceneRotateX,
            scale: sceneScale,
            opacity: sceneOpacity,
            transformPerspective: 1100,
          }}
          className="hidden sm:block"
        >
          <HeroScene />
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="/#work"
        aria-label="Scroll to work"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.4 }}
        className="relative mx-auto mb-6 flex flex-col items-center gap-2 text-xs uppercase tracking-[0.25em] text-muted transition-colors hover:text-accent"
      >
        Scroll
        <motion.span
          animate={reduceMotion ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="text-accent"
        >
          ↓
        </motion.span>
      </motion.a>

      <div className="relative">
        <Marquee />
      </div>
    </section>
  );
}
