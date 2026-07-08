import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { Reveal, Stagger, StaggerItem, staggerItemVariants } from "@/components/Reveal";
import { SpeakingEnquiryForm } from "@/components/forms";
import speakingImg from "@/assets/speaking.jpg";
import { Mic } from "lucide-react";

export const Route = createFileRoute("/speaking")({
  head: () => ({
    meta: [
      { title: "Speaking | Brill Style Studios" },
      { name: "description", content: "Keynotes and talks on personal brand, executive presence, and fashion as a strategic leadership tool. Past appearances: The CMO Circle, NHS." },
      { property: "og:title", content: "Speaking — Eve Brill" },
      { property: "og:url", content: "/speaking" },
    ],
    links: [{ rel: "canonical", href: "/speaking" }],
  }),
  component: Speaking,
});

const engagements = [
  {
    org: "The CMO Circle",
    title: "Building Your Personal Brand",
    body: "A closed-room session with senior marketing leaders on positioning yourself with the same rigour you position your brand.",
  },
  {
    org: "NHS",
    title: "Ace Your Consultant Interview",
    body: "Working with rising medical consultants on interview presence — what to wear, how to be seen, why it matters.",
  },
];

const topics = [
  { title: "Personal Brand & Executive Presence", body: "The strategic case for how leaders show up." },
  { title: "Dressing for High-Stakes Moments", body: "Keynotes, boards, media, funding rooms — dressed for the outcome you want." },
  { title: "Custom Topics", body: "Tailored to your audience, industry, and moment." },
];

function Speaking() {
  return (
    <>
      <PageHero
        eyebrow="Speaking"
        title={<>Fashion as a <span className="italic">strategic leadership tool.</span></>}
        subtitle="Keynotes, panels and closed-room sessions for organisations rethinking how leaders show up."
      />

      <section className="section-padding bg-cream">
        <div className="container-editorial col-balanced items-start">
          <Reveal>
            <div className="img-zoom rounded-sm">
              <img
                src={speakingImg}
                alt="Eve Brill speaking at a business event"
                loading="lazy"
                width={1400}
                height={1600}
                className="w-full aspect-[4/5] object-cover rounded-sm"
              />
            </div>
          </Reveal>
          <div>
            <Reveal>
              <p className="eyebrow">Recent engagements</p>
              <h2 className="mt-4 font-serif text-3xl md:text-4xl">Rooms Eve has spoken in.</h2>
            </Reveal>
            <div className="mt-8 space-y-8">
              {engagements.map((e) => (
                <Reveal key={e.title}>
                  <div className="border-t border-border pt-8">
                    <p className="text-[11px] tracking-[0.3em] uppercase text-gold">{e.org}</p>
                    <h3 className="mt-3 font-serif text-2xl">{e.title}</h3>
                    <p className="mt-3 text-charcoal/75 leading-relaxed">{e.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-blush/40 marble-texture">
        <div className="container-editorial">
          <Reveal className="max-w-xl">
            <p className="eyebrow">Topics</p>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl">What Eve speaks about.</h2>
          </Reveal>
          <Stagger className="mt-10 md:mt-12 grid md:grid-cols-3 gap-5 md:gap-6">
            {topics.map((t) => (
              <StaggerItem key={t.title} variants={staggerItemVariants} className="p-8 md:p-9 bg-cream rounded-lg card-premium">
                <div className="text-gold"><Mic size={26} strokeWidth={1.3} /></div>
                <h3 className="mt-6 font-serif text-xl leading-snug">{t.title}</h3>
                <p className="mt-3 text-sm text-charcoal/70 leading-relaxed">{t.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="pb-20 md:pb-24 bg-cream">
        <div className="container-editorial max-w-3xl mx-auto">
          <Reveal>
            <div className="p-8 md:p-12 bg-blush/30 rounded-lg border border-border/60 card-premium">
              <p className="eyebrow">Book Eve</p>
              <h2 className="mt-4 font-serif text-3xl md:text-4xl">Speaking enquiry.</h2>
              <p className="mt-3 text-charcoal/70">Share the details of your event.</p>
              <div className="mt-10"><SpeakingEnquiryForm /></div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
