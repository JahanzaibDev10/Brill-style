import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, X } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { BookingForm } from "@/components/forms";

export const Route = createFileRoute("/work-with-me")({
  head: () => ({
    meta: [
      { title: "Work With Me | Brill Style Studios" },
      { name: "description", content: "Book a 1:1 styling session with Eve Brill. Personal styling and executive presence for senior business leaders." },
      { property: "og:title", content: "Work With Me — Brill Style Studios" },
      { property: "og:url", content: "/work-with-me" },
    ],
    links: [{ rel: "canonical", href: "/work-with-me" }],
  }),
  component: Work,
});

const forList = [
  "Senior leaders stepping into a C-suite role",
  "Founders raising, launching, or rebranding",
  "Executives preparing for high-stakes moments — keynotes, boards, media",
  "Leaders whose wardrobe hasn't kept up with their trajectory",
];
const notForList = [
  "Anyone looking for a fashion makeover for its own sake",
  "Style guidance without strategic intent",
  "Advice on trend-chasing or fast fashion",
];

function Work() {
  return (
    <>
      <PageHero
        eyebrow="Work with me"
        title={<>Let&rsquo;s build your <span className="italic">visual authority.</span></>}
        subtitle="Every session begins here. Eve personally reviews every enquiry."
      />

      <section className="section-padding bg-cream">
        <div className="container-editorial col-balanced max-w-5xl mx-auto">
          <Reveal>
            <p className="eyebrow !text-gold">Who this is for</p>
            <ul className="mt-6 space-y-4">
              {forList.map((item) => (
                <li key={item} className="flex items-start gap-3 text-charcoal/85 leading-relaxed">
                  <CheckCircle2 size={18} strokeWidth={1.4} className="text-gold flex-shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow !text-taupe">Who this isn&rsquo;t for</p>
            <ul className="mt-6 space-y-4">
              {notForList.map((item) => (
                <li key={item} className="flex items-start gap-3 text-charcoal/60 leading-relaxed">
                  <X size={18} strokeWidth={1.4} className="text-taupe flex-shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="pb-20 md:pb-24 bg-cream">
        <div className="container-editorial max-w-3xl mx-auto">
          <Reveal>
            <div className="p-8 md:p-12 bg-blush/30 rounded-lg border border-border/60 card-premium">
              <p className="eyebrow">Enquire</p>
              <h2 className="mt-4 font-serif text-3xl md:text-4xl">Request a styling session.</h2>
              <p className="mt-3 text-charcoal/70">Eve will respond within 48 hours.</p>
              <div className="mt-10"><BookingForm /></div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
