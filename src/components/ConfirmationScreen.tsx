import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { Link } from "@tanstack/react-router";

export function ConfirmationScreen({
  headline,
  body,
  ctaLabel = "Return Home",
  ctaTo = "/",
}: {
  headline: string;
  body: string;
  ctaLabel?: string;
  ctaTo?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="text-center py-16"
    >
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.15, type: "spring", stiffness: 140, damping: 14 }}
        className="mx-auto w-16 h-16 rounded-full bg-blush/40 flex items-center justify-center text-gold"
      >
        <CheckCircle2 size={32} strokeWidth={1.3} />
      </motion.div>
      <h2 className="mt-8 font-serif text-3xl md:text-4xl">{headline}</h2>
      <p className="mt-4 max-w-md mx-auto text-charcoal/70 font-light leading-relaxed">{body}</p>
      <Link to={ctaTo} className="btn-outline-charcoal mt-10">{ctaLabel}</Link>
    </motion.div>
  );
}
