import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Calendar } from "lucide-react";

const links = [
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/speaking", label: "Speaking" },
  { to: "/style-guide", label: "Style Guide" },
  { to: "/contact", label: "Contact" },
] as const;

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const heavyHero = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  const solid = scrolled || !heavyHero;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid ? "bg-cream/92 backdrop-blur-md shadow-[0_1px_0_0_oklch(0.88_0.015_60)]" : "bg-transparent"
      }`}
    >
      <div className="container-editorial flex items-center justify-between py-4">
        <Link to="/" className="group flex items-baseline gap-2 transition-opacity hover:opacity-80" aria-label="Brill Style Studios home">
          <span className="font-serif text-lg tracking-[0.32em] text-gold uppercase">Brill</span>
          <span className="font-sans text-[10px] tracking-[0.4em] text-charcoal uppercase hidden sm:inline">Style Studios</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 lg:gap-9">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-[11px] tracking-[0.28em] uppercase text-charcoal/80 hover:text-gold transition-colors duration-300"
              activeProps={{ className: "text-gold" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/work-with-me" className="btn-gold hidden md:inline-flex">
            <Calendar size={14} strokeWidth={1.5} />
            Book a Session
          </Link>
          <button
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="md:hidden p-2.5 -mr-2 text-charcoal hover:text-gold transition-colors"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden bg-cream border-t border-border overflow-hidden"
          >
            <div className="container-editorial py-5 flex flex-col gap-1">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="text-sm tracking-[0.2em] uppercase text-charcoal py-3 hover:text-gold transition-colors"
                >
                  {l.label}
                </Link>
              ))}
              <Link to="/work-with-me" className="btn-gold justify-center mt-3">
                <Calendar size={14} strokeWidth={1.5} /> Book a Session
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
