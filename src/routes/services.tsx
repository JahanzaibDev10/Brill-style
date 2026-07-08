import { createFileRoute, Link } from "@tanstack/react-router";
import { Shirt, Sparkles, Users, ArrowRight, Calendar } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal, Stagger, StaggerItem, staggerItemVariants } from "@/components/Reveal";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services | Brill Style Studios" },
      { name: "description", content: "1:1 wardrobe consultation, executive presence coaching, and full styling packages for senior business leaders." },
      { property: "og:title", content: "Services — Brill Style Studios" },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: Services,
});

const pillars = [
  {
    icon: Shirt,
    title: "1:1 Wardrobe Consultation",
    tagline: "A complete audit and rebuild, tailored to you.",
    body: "We start with what you own, remove what's holding you back, and build a wardrobe that reflects the leader you are now — not the one you were three roles ago.",
    includes: ["Full wardrobe audit", "Personal style brief", "Curated shopping edit", "Signature outfit combinations"],
  },
  {
    icon: Sparkles,
    title: "Executive Presence Coaching",
    tagline: "Align your visual identity with your leadership.",
    body: "Beyond clothes — the way you occupy a room. How you dress for stakes: the board, the pitch, the keynote, the raise. Strategic positioning applied to personal brand.",
    includes: ["Personal brand positioning", "High-stakes moment styling", "On-camera & keynote coaching", "Ongoing check-ins"],
  },
  {
    icon: Users,
    title: "Full Styling Package",
    tagline: "Ongoing styling support for high-stakes seasons.",
    body: "For leaders in transition — a new C-suite role, a funding round, a public rebrand. A quarter of hands-on styling so every outfit does its job.",
    includes: ["Everything in Wardrobe + Presence", "Quarterly seasonal refresh", "On-call styling for events", "Priority scheduling"],
  },
];

const process = [
  { n: "01", label: "Discovery Call", body: "A 30-minute conversation. Where you are, where you're going." },
  { n: "02", label: "Styling Session", body: "The core work. In person in London, or virtual anywhere." },
  { n: "03", label: "Ongoing Confidence", body: "A wardrobe that keeps working — long after we finish." },
];

function Services() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={<>Three ways to <span className="italic">work together</span>.</>}
        subtitle="Every engagement begins with a discovery call. From there, we tailor scope to the season you're in."
      />

      <section className="section-padding bg-cream">
        <div className="container-editorial space-y-14 md:space-y-16">
          {pillars.map((p, i) => (
            <Reveal key={p.title}>
              <div className="col-balanced items-start border-t border-border/70 pt-10 md:pt-12">
                <div>
                  <p className="eyebrow">0{i + 1}</p>
                  <div className="text-gold mb-5"><p.icon size={32} strokeWidth={1.3} /></div>
                  <h2 className="font-serif text-3xl md:text-4xl leading-tight">{p.title}</h2>
                  <p className="mt-3 italic text-charcoal/70 font-serif text-lg">{p.tagline}</p>
                </div>
                <div>
                  <p className="text-charcoal/80 leading-relaxed">{p.body}</p>
                  <ul className="mt-6 grid sm:grid-cols-2 gap-3">
                    {p.includes.map((inc) => (
                      <li key={inc} className="flex items-start gap-3 text-sm text-charcoal/75">
                        <span className="mt-2 h-[1px] w-4 bg-gold flex-shrink-0" /> {inc}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="section-padding bg-blush/40 marble-texture">
        <div className="container-editorial">
          <Reveal className="text-center max-w-xl mx-auto">
            <p className="eyebrow">How it works</p>
            <h2 className="mt-5 font-serif text-4xl md:text-5xl">A gentle, decisive process.</h2>
          </Reveal>
          <Stagger className="mt-12 md:mt-14 grid md:grid-cols-3 gap-5 md:gap-6">
            {process.map((p) => (
              <StaggerItem key={p.n} variants={staggerItemVariants} className="p-8 md:p-9 bg-cream rounded-lg text-center card-premium">
                <p className="font-serif text-5xl text-gold">{p.n}</p>
                <h3 className="mt-4 font-serif text-2xl">{p.label}</h3>
                <p className="mt-3 text-charcoal/70 text-sm leading-relaxed">{p.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
          <div className="mt-12 text-center">
            <Link to="/work-with-me" className="btn-gold">
              <Calendar size={14} strokeWidth={1.5} /> Book a Styling Session <ArrowRight size={14} strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
