import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import portrait from "@/assets/portrait.webp";

/** Unframed photographic cover, with a soft edge. */
export function HeroObject() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  return (
    <div ref={ref} className="portrait-cover relative size-full">
      <motion.img
        src={portrait}
        alt="Ali Hassan in a black three-piece suit, white shirt and tinted glasses"
        width={1168}
        height={1346}
        fetchPriority="high"
        className="size-full object-cover object-top"
        style={reduced ? {} : { scale }}
      />
      <div className="portrait-sweep pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="portrait-cover-mask pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
    </div>
  );
}
