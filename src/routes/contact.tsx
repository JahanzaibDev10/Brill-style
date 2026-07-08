import { createFileRoute } from "@tanstack/react-router";
import { Linkedin, Mail, MapPin, Instagram, Facebook } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Brill Style Studios" },
      { name: "description", content: "Get in touch with Eve Brill at Brill Style Studios. Based in London, working with leaders everywhere." },
      { property: "og:title", content: "Contact — Brill Style Studios" },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>Let&rsquo;s <span className="italic">start a conversation.</span></>}
        subtitle="Based in London. Working with leaders everywhere."
      />

      <section className="section-padding bg-cream">
        <div className="container-editorial max-w-3xl mx-auto grid gap-5">
          <Reveal>
            <a
              href="https://linkedin.com/in/evebrill"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between p-6 md:p-8 bg-card border border-border rounded-lg hover:border-gold card-premium transition-colors"
            >
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 rounded-full bg-blush flex items-center justify-center text-charcoal">
                  <Linkedin size={20} strokeWidth={1.3} />
                </div>
                <div>
                  <p className="text-[11px] tracking-[0.28em] uppercase text-taupe">Direct</p>
                  <p className="font-serif text-xl mt-1">LinkedIn — /in/evebrill</p>
                </div>
              </div>
              <span className="text-gold text-sm tracking-[0.16em] uppercase group-hover:translate-x-1 transition-transform">Message</span>
            </a>
          </Reveal>

          <Reveal delay={0.05}>
            <a
              href="mailto:hello@brillstylestudios.com"
              className="group flex items-center justify-between p-6 md:p-8 bg-card border border-border rounded-lg hover:border-gold card-premium transition-colors"
            >
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 rounded-full bg-blush flex items-center justify-center text-charcoal">
                  <Mail size={20} strokeWidth={1.3} />
                </div>
                <div>
                  <p className="text-[11px] tracking-[0.28em] uppercase text-taupe">Email</p>
                  <p className="font-serif text-xl mt-1">hello@brillstylestudios.com</p>
                </div>
              </div>
              <span className="text-gold text-sm tracking-[0.16em] uppercase group-hover:translate-x-1 transition-transform">Write</span>
            </a>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex items-center gap-5 p-6 md:p-8 bg-blush/30 rounded-lg">
              <MapPin size={20} strokeWidth={1.3} className="text-gold flex-shrink-0" />
              <div>
                <p className="text-[11px] tracking-[0.28em] uppercase text-taupe">Studio</p>
                <p className="font-serif text-xl mt-1">London, United Kingdom</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-1">
              <div className="p-5 md:p-6 border border-dashed border-border rounded-lg text-taupe">
                <Instagram size={18} strokeWidth={1.3} className="text-taupe" />
                <p className="mt-3 text-[11px] tracking-[0.24em] uppercase">Instagram — coming soon</p>
              </div>
              <div className="p-5 md:p-6 border border-dashed border-border rounded-lg text-taupe">
                <Facebook size={18} strokeWidth={1.3} className="text-taupe" />
                <p className="mt-3 text-[11px] tracking-[0.24em] uppercase">Facebook — coming soon</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
