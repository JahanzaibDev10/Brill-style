import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Calendar, ArrowRight, Users, TrendingUp, Mic, Shirt, Sparkles, Download } from "lucide-react";
import heroImg from "@/assets/eve-hero.jpg";
import stylingDetail from "@/assets/styling-detail.jpg";
import { Reveal, Stagger, StaggerItem, staggerItemVariants } from "@/components/Reveal";
import { BeforeAfterReveal } from "@/components/BeforeAfterReveal";
import { TestimonialCarousel } from "@/components/TestimonialCarousel";
import { StyleGuideForm } from "@/components/forms";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Brill Style Studios | Executive Personal Styling — Eve Brill" },
      { name: "description", content: "How you show up is how you lead. Personal styling and executive presence for C-suite and senior business leaders." },
      { property: "og:title", content: "Brill Style Studios | Executive Personal Styling" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

const audiences = [
  { icon: Users, title: "C-Suite & Senior Leaders", body: "Step into rooms with visual authority." },
  { icon: TrendingUp, title: "Leaders in New Roles", body: "Update your look in line with who you are today." },
  { icon: Mic, title: "Speakers & Founders", body: "Make your appearance work as hard as your ideas." },
];

const services = [
  { icon: Shirt, title: "1:1 Wardrobe Styling" },
  { icon: Sparkles, title: "Executive Presence Coaching" },
  { icon: Mic, title: "Speaking Engagements" },
];

const marks = ["Farfetch", "StockX", "M&C Saatchi", "The CMO Circle", "NHS", "University of Cambridge"];

function Index() {
  return (
    <>
      {/* HERO — full-bleed blush */}
      <section className="relative w-full min-h-dvh bg-blush overflow-x-hidden">
        <div className="absolute inset-0 marble-texture opacity-40" />
        <div className="relative container-editorial pt-28 md:pt-32 pb-10 md:pb-14 col-balanced gap-8 md:gap-12 lg:gap-16 min-h-dvh items-center">
          <div className="order-2 md:order-1 flex flex-col justify-center">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="eyebrow"
            >
              Brill Style Studios
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 md:mt-8 font-serif text-[clamp(2.5rem,6.5vw,5.5rem)] leading-[0.98] text-charcoal"
            >
              <span className="font-light">How you</span>
              <br />
              <span className="italic text-charcoal/85">show up</span>
              <br />
              <span className="font-medium">is how you lead.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.4 }}
              className="mt-6 md:mt-8 max-w-md text-charcoal/75 leading-relaxed"
            >
              Personal styling and executive presence for senior leaders.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.55 }}
              className="mt-8 md:mt-10 flex flex-wrap items-center gap-5 md:gap-6"
            >
              <Link to="/work-with-me" className="btn-gold">
                <Calendar size={14} strokeWidth={1.5} /> Book a Styling Session
              </Link>
              <Link to="/style-guide" className="link-underline text-sm tracking-[0.16em] uppercase text-charcoal">
                Get the Free Style Guide <ArrowRight size={14} strokeWidth={1.5} />
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 md:order-2 flex justify-center md:justify-end md:mr-10 lg:mr-16"
          >
            <div className="relative w-full max-w-[340px] sm:max-w-[380px] md:max-w-[440px] lg:max-w-[480px] pb-12 md:pb-14 md:pl-6">
              <div className="img-zoom rounded-sm shadow-[0_32px_64px_-32px_oklch(0.24_0.012_40/0.4)]">
                <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
                  <img
                    src={heroImg}
                    alt="Eve Brill, founder of Brill Style Studios, in a blush tailored blazer"
                    width={1280}
                    height={1600}
                    className="w-full h-full object-cover"
                    fetchPriority="high"
                  />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 md:-left-2 hidden md:flex items-center gap-3 bg-cream px-5 py-3.5 rounded-sm shadow-lg card-premium whitespace-nowrap">
                <div className="h-8 w-[1px] bg-gold shrink-0" />
                <div>
                  <p className="text-[10px] tracking-[0.28em] uppercase text-taupe">Eve Brill</p>
                  <p className="text-sm text-charcoal">Founder & Stylist</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CREDIBILITY */}
      <section className="section-padding bg-cream">
        <div className="container-editorial text-center">
          <Reveal>
            <p className="font-serif text-2xl md:text-3xl max-w-3xl mx-auto leading-[1.4] text-charcoal/85">
              A decade building brands for <span className="italic text-gold">Farfetch</span>, <span className="italic text-gold">StockX</span> &amp; <span className="italic text-gold">M&amp;C Saatchi</span> — now building yours.
            </p>
          </Reveal>
          <div className="mt-10 md:mt-12 overflow-hidden">
            <div className="flex gap-16 marquee-track whitespace-nowrap items-center">
              {[...marks, ...marks].map((m, i) => (
                <span key={i} className="text-[11px] tracking-[0.4em] uppercase text-charcoal/50 font-medium">
                  {m}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHO I WORK WITH */}
      <section className="section-padding bg-cream">
        <div className="container-editorial">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Who I work with</p>
            <h2 className="mt-5 font-serif text-4xl md:text-5xl leading-[1.05]">
              Leaders whose next chapter needs a <span className="italic">different silhouette</span>.
            </h2>
          </Reveal>
          <Stagger className="mt-12 md:mt-14 grid md:grid-cols-3 gap-5 md:gap-6">
            {audiences.map((a) => (
              <StaggerItem key={a.title} variants={staggerItemVariants} className="group p-8 md:p-9 bg-card rounded-lg border border-border/70 hover:border-gold/60 card-premium">
                <div className="text-gold transition-transform duration-300 group-hover:scale-110 origin-left"><a.icon size={28} strokeWidth={1.3} /></div>
                <h3 className="mt-8 font-serif text-2xl">{a.title}</h3>
                <p className="mt-4 text-charcoal/70 leading-relaxed">{a.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* SIGNATURE MOMENT */}
      <BeforeAfterReveal />

      {/* HOW I HELP */}
      <section className="section-padding bg-blush/40 marble-texture">
        <div className="container-editorial">
          <div className="col-balanced items-end">
            <Reveal>
              <p className="eyebrow">How I help</p>
              <h2 className="mt-5 font-serif text-4xl md:text-5xl leading-[1.05]">
                Three ways to work with the studio.
              </h2>
            </Reveal>
            <Reveal delay={0.15} className="md:justify-self-end">
              <Link to="/services" className="link-underline text-sm tracking-[0.16em] uppercase text-charcoal">
                See all services <ArrowRight size={14} strokeWidth={1.5} />
              </Link>
            </Reveal>
          </div>
          <Stagger className="mt-12 md:mt-14 grid md:grid-cols-3 gap-5 md:gap-6">
            {services.map((s, i) => (
              <StaggerItem key={s.title} variants={staggerItemVariants} className="group p-8 md:p-9 bg-cream rounded-lg card-premium">
                <p className="eyebrow !text-charcoal/40">0{i + 1}</p>
                <div className="mt-5 text-gold transition-transform duration-300 group-hover:scale-110 origin-left"><s.icon size={30} strokeWidth={1.3} /></div>
                <h3 className="mt-6 font-serif text-2xl">{s.title}</h3>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* STYLE GUIDE band */}
      <section className="section-padding bg-charcoal">
        <div className="container-editorial col-balanced">
          <Reveal>
            <div className="img-zoom rounded-sm">
              <img
                src={stylingDetail}
                alt="Detail of tailored blazer styling with gold accents"
                loading="lazy"
                width={1200}
                height={1500}
                className="w-full aspect-[4/5] object-cover rounded-sm"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow !text-gold-soft">Free download</p>
            <h2 className="mt-5 font-serif text-4xl md:text-5xl text-cream leading-[1.05]">
              Stuck in a style rut? <br /><span className="italic text-blush">Get the free guide.</span>
            </h2>
            <p className="mt-5 text-cream/70 leading-relaxed max-w-md">
              The starting point Eve gives every private client — the wardrobe principles senior leaders actually need.
            </p>
            <div className="mt-8">
              <StyleGuideForm compact />
            </div>
          </Reveal>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-padding bg-cream">
        <div className="container-editorial">
          <Reveal className="text-center max-w-xl mx-auto mb-12 md:mb-14">
            <p className="eyebrow">In their words</p>
          </Reveal>
          <TestimonialCarousel />
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="section-padding bg-blush">
        <div className="container-editorial text-center">
          <Reveal>
            <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl leading-[1] text-charcoal">
              Ready to dress <br /><span className="italic">with authority?</span>
            </h2>
            <div className="mt-10 flex flex-wrap justify-center gap-4 md:gap-5">
              <Link to="/work-with-me" className="btn-gold"><Calendar size={14} strokeWidth={1.5} /> Book a Styling Session</Link>
              <Link to="/style-guide" className="btn-outline-charcoal"><Download size={14} strokeWidth={1.5} /> Free Style Guide</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
