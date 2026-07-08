import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";

const quotes = [
  {
    body: "I'd just stepped into a new C-suite role at a scale-up and felt completely out of step with my own authority. Eve rebuilt my wardrobe around who I actually am now. I walk into every meeting differently.",
    name: "CMO, Series C fintech",
  },
  {
    body: "Before I worked with Eve I was hiding in safe grey suits. She showed me that the way I dress could do half the work of commanding the room. It's the highest ROI coaching I've ever paid for.",
    name: "COO, consumer scale-up",
  },
  {
    body: "Eve is unusual — a marketing brain who happens to be a stylist. She understands positioning, not just clothing. Every piece we chose is a strategic decision.",
    name: "Founder, health-tech",
  },
];

export function TestimonialCarousel() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % quotes.length), 7000);
    return () => clearInterval(id);
  }, []);
  const q = quotes[i];
  return (
    <div className="relative max-w-3xl mx-auto text-center">
      <motion.div
        initial={{ opacity: 0, rotate: -6 }}
        whileInView={{ opacity: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="inline-block text-gold"
      >
        <Quote size={40} strokeWidth={1.2} />
      </motion.div>
      <div className="mt-8 min-h-[180px] flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.blockquote
            key={i}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.6 }}
            className="font-serif text-2xl md:text-3xl leading-[1.35] text-charcoal italic"
          >
            &ldquo;{q.body}&rdquo;
            <footer className="mt-8 text-xs tracking-[0.28em] uppercase not-italic text-taupe">— {q.name}</footer>
          </motion.blockquote>
        </AnimatePresence>
      </div>
      <div className="flex items-center justify-center gap-6 mt-8">
        <button aria-label="Previous" onClick={() => setI((v) => (v - 1 + quotes.length) % quotes.length)} className="text-charcoal/50 hover:text-gold transition-colors">
          <ChevronLeft size={22} strokeWidth={1.3} />
        </button>
        <div className="flex gap-2">
          {quotes.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setI(idx)}
              aria-label={`Testimonial ${idx + 1}`}
              className={`h-[2px] transition-all ${idx === i ? "w-10 bg-gold" : "w-5 bg-charcoal/20"}`}
            />
          ))}
        </div>
        <button aria-label="Next" onClick={() => setI((v) => (v + 1) % quotes.length)} className="text-charcoal/50 hover:text-gold transition-colors">
          <ChevronRight size={22} strokeWidth={1.3} />
        </button>
      </div>
    </div>
  );
}
