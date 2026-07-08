import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import aboutImg from "@/assets/eve-about.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Eve Brill | Brill Style Studios" },
      { name: "description", content: "From leading marketing at Farfetch, StockX and M&C Saatchi to founding Brill Style Studios — styling the leaders in the room." },
      { property: "og:title", content: "About Eve Brill" },
      { property: "og:description", content: "A decade in global fashion marketing, now styling C-suite leaders." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

const blocks = [
  {
    n: "01",
    title: "A decade in global fashion marketing",
    body: "Leadership roles at Farfetch, StockX and M&C Saatchi. Building consumer brands the world knows, running teams across continents, obsessing over how brands earn attention.",
  },
  {
    n: "02",
    title: "From boardrooms to wardrobes",
    body: "The realisation: the principles that build brands are the same ones that build personal authority. Positioning. Consistency. Attention to signal. Most leaders under-invest here — and pay for it in the room.",
  },
  {
    n: "03",
    title: "Styling the leaders in the room",
    body: "Brill Style Studios exists to close that gap. Private styling and executive presence coaching for the people who set the tone — so their wardrobe finally works as hard as their ideas.",
  },
];

function About() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={<>A marketing brain <br /><span className="italic">who happens to style.</span></>}
        subtitle="Eve Brill — Fractional Marketing Leader, Speaker, and Personal Stylist to senior business leaders."
      />

      <section className="section-padding bg-cream">
        <div className="container-editorial col-balanced items-start">
          <Reveal className="md:sticky md:top-28">
            <div className="img-zoom rounded-sm">
              <img
                src={aboutImg}
                alt="Eve Brill, founder of Brill Style Studios"
                loading="lazy"
                width={1312}
                height={1600}
                className="w-full aspect-[4/5] object-cover rounded-sm"
              />
            </div>
          </Reveal>
          <div className="space-y-10 md:space-y-12">
            {blocks.map((b) => (
              <Reveal key={b.n}>
                <p className="eyebrow">{b.n}</p>
                <h2 className="mt-4 font-serif text-3xl md:text-4xl leading-[1.15]">{b.title}</h2>
                <p className="mt-5 text-charcoal/75 leading-relaxed max-w-xl">{b.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pull quote */}
      <section className="section-padding bg-blush">
        <div className="container-editorial text-center">
          <Reveal>
            <p className="font-serif text-3xl md:text-5xl italic leading-[1.2] max-w-3xl mx-auto text-charcoal">
              &ldquo;Clothing is the first signal of leadership, <br />before you&rsquo;ve said a word.&rdquo;
            </p>
            <p className="mt-8 text-[11px] tracking-[0.3em] uppercase text-charcoal/60">— Eve Brill</p>
          </Reveal>
        </div>
      </section>

      {/* Education strip */}
      <section className="py-12 md:py-14 bg-cream border-y border-border/60">
        <div className="container-editorial flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-charcoal">
            <Award size={20} strokeWidth={1.3} className="text-gold" />
            <div>
              <p className="text-[11px] tracking-[0.28em] uppercase text-taupe">Education</p>
              <p className="font-serif text-xl mt-1">University of Cambridge</p>
            </div>
          </div>
          <Link to="/work-with-me" className="btn-gold">Book a Session <ArrowRight size={14} strokeWidth={1.5} /></Link>
        </div>
      </section>
    </>
  );
}
