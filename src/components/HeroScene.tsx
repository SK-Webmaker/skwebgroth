import { useEffect } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

/**
 * 3D cinematic hero scene: a layered CSS-3D composition (no Three.js, so the
 * bundle stays light). A mock salon website floats in perspective with
 * booking/review cards at different z-depths; the whole scene tilts toward
 * the cursor and the cards drift on independent loops.
 */
export default function HeroScene() {
  const reduceMotion = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 60, damping: 18 });
  const springY = useSpring(my, { stiffness: 60, damping: 18 });
  const rotateY = useTransform(springX, [-0.5, 0.5], [-10, 10]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [8, -8]);

  useEffect(() => {
    if (reduceMotion) return;
    const onPointerMove = (e: PointerEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [mx, my, reduceMotion]);

  const float = (delay: number) =>
    reduceMotion
      ? undefined
      : {
          y: [0, -10, 0],
          transition: { duration: 6, repeat: Infinity, ease: "easeInOut" as const, delay },
        };

  return (
    <div
      aria-hidden
      className="relative mx-auto w-full max-w-md select-none"
      style={{ perspective: 1200 }}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative"
      >
        {/* Main layer: mock salon website in a browser frame */}
        <motion.div
          animate={float(0)}
          style={{ transform: "translateZ(0px)" }}
          className="overflow-hidden rounded-2xl border border-line bg-panel shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)]"
        >
          <div className="flex items-center gap-2 border-b border-line px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
            <span className="ml-3 flex-1 rounded-full bg-ink px-3 py-1 text-[10px] tracking-wide text-muted">
              yoursalon.com.au
            </span>
          </div>
          <div className="p-4">
            <div className="flex h-28 flex-col justify-end rounded-xl bg-gradient-to-br from-accent-dim via-panel to-ink p-3">
              <p className="font-display text-[10px] font-semibold uppercase tracking-[0.25em] text-cream/70">
                Your business
              </p>
              <p className="font-display text-lg font-bold leading-tight text-cream">
                Looking this good online.
              </p>
            </div>
            <div className="mt-3 space-y-2">
              <div className="h-2 w-3/4 rounded-full bg-line" />
              <div className="h-2 w-1/2 rounded-full bg-line" />
            </div>
            <div className="mt-4 flex items-center gap-3">
              <span className="rounded-full bg-accent px-4 py-2 text-[11px] font-semibold text-ink">
                Book now
              </span>
              <span className="rounded-full border border-line px-4 py-2 text-[11px] font-semibold text-muted">
                Call us
              </span>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2">
              <div className="aspect-square rounded-lg bg-gradient-to-br from-line to-ink" />
              <div className="aspect-square rounded-lg bg-gradient-to-br from-accent-dim/60 to-ink" />
              <div className="aspect-square rounded-lg bg-gradient-to-br from-line to-panel" />
            </div>
          </div>
        </motion.div>

        {/* Floating layer: live booking notification */}
        <motion.div
          animate={float(1.2)}
          style={{ transform: "translateZ(80px)" }}
          className="absolute -right-4 top-10 w-56 rounded-xl border border-line bg-ink/95 p-3 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.9)] sm:-right-10"
        >
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <p className="text-xs font-semibold text-cream">New booking request</p>
          </div>
          <p className="mt-1 text-[11px] text-muted">via your website · just now</p>
        </motion.div>

        {/* Floating layer: review card */}
        <motion.div
          animate={float(2.4)}
          style={{ transform: "translateZ(60px)" }}
          className="absolute -left-4 bottom-8 w-48 rounded-xl border border-line bg-ink/95 p-3 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.9)] sm:-left-10"
        >
          <p className="text-sm tracking-widest text-accent">★★★★★</p>
          <p className="mt-1 text-[11px] text-muted">"Found you on Google — booked in two minutes."</p>
        </motion.div>
      </motion.div>
    </div>
  );
}
