import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { StyleGuideForm } from "@/components/forms";
import guideImg from "@/assets/style-guide.jpg";
import { Download } from "lucide-react";

export const Route = createFileRoute("/style-guide")({
  head: () => ({
    meta: [
      { title: "Free Style Guide | Brill Style Studios" },
      { name: "description", content: "Download Eve Brill's free style guide — the wardrobe principles senior leaders actually need." },
      { property: "og:title", content: "Free Style Guide — Brill Style Studios" },
      { property: "og:url", content: "/style-guide" },
    ],
    links: [{ rel: "canonical", href: "/style-guide" }],
  }),
  component: StyleGuide,
});

const contents = [
  "The three-question wardrobe audit",
  "The signal-first principle for senior leaders",
  "How to dress for the moment — not the trend",
  "A capsule framework you can build in a weekend",
];

function StyleGuide() {
  return (
    <>
      <PageHero
        eyebrow="Free Guide"
        title={<>Get out of your <span className="italic">style rut.</span></>}
        subtitle="The starting point Eve gives every private client. Yours, free."
      />

      <section className="section-padding bg-cream">
        <div className="container-editorial col-balanced">
          <Reveal>
            <div className="img-zoom rounded-sm shadow-[0_32px_64px_-32px_oklch(0.24_0.012_40/0.35)]">
              <img
                src={guideImg}
                alt="Preview of the Brill Style Studios personal style guide"
                loading="lazy"
                width={1400}
                height={1600}
                className="w-full aspect-[4/5] object-cover rounded-sm"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow"><Download size={12} strokeWidth={1.5} className="inline mr-2" />Inside the guide</p>
            <h2 className="mt-5 font-serif text-3xl md:text-4xl leading-tight">
              A short, decisive guide. <br /><span className="italic">Not another 40-page PDF.</span>
            </h2>
            <ul className="mt-6 space-y-3.5">
              {contents.map((c) => (
                <li key={c} className="flex items-start gap-3 text-charcoal/80 leading-relaxed">
                  <span className="mt-3 h-[1px] w-4 bg-gold flex-shrink-0" />
                  {c}
                </li>
              ))}
            </ul>
            <div className="mt-8 p-6 md:p-8 bg-blush/40 rounded-lg">
              <StyleGuideForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
