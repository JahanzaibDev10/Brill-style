import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import beforeAfter from "@/assets/before-after.jpg";

export function BeforeAfterReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const wipe = useTransform(scrollYProgress, [0.15, 0.75], ["0%", "100%"]);
  const textOpacity = useTransform(scrollYProgress, [0.25, 0.5, 0.85], [0, 1, 1]);

  return (
    <section ref={ref} className="relative w-full h-[70vh] md:h-[85vh] min-h-[480px] md:min-h-[560px] overflow-hidden bg-charcoal">
      {/* Base: monochrome before */}
      <div
        className="absolute inset-0 grayscale brightness-90"
        style={{ backgroundImage: `url(${beforeAfter})`, backgroundSize: "cover", backgroundPosition: "center" }}
      />
      {/* Overlay: full color after, wiped in */}
      <motion.div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${beforeAfter})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          clipPath: useTransform(wipe, (w) => `inset(0 0 0 ${w})`) as unknown as string,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/10 to-charcoal/30" />

      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <motion.p className="eyebrow !text-gold-soft" style={{ opacity: textOpacity }}>
          Signature Moment
        </motion.p>
        <motion.h2
          className="mt-6 font-serif text-[clamp(2rem,6vw,4.5rem)] leading-[1.05] text-cream max-w-4xl"
          style={{ opacity: textOpacity }}
        >
          This is a strategic tool.
          <br />
          <span className="italic text-blush">Most leaders aren't using it.</span>
        </motion.h2>
      </div>
    </section>
  );
}
