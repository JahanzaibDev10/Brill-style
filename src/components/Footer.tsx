import { Link } from "@tanstack/react-router";
import { Linkedin, Mail, Calendar, Download } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-blush text-charcoal mt-16">
      <div className="container-editorial py-14 md:py-16 grid gap-10 md:gap-12 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="font-serif text-2xl tracking-[0.24em] text-charcoal uppercase">Brill</div>
          <div className="text-[10px] tracking-[0.4em] uppercase text-charcoal/70 mt-1">Style Studios</div>
          <p className="mt-5 text-sm text-charcoal/75 max-w-xs font-light leading-relaxed">
            Personal styling and executive presence for senior leaders. Based in London, working with leaders everywhere.
          </p>
        </div>

        <div>
          <h4 className="eyebrow !text-charcoal/60">About</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link to="/about" className="link-underline">About Eve</Link></li>
            <li><Link to="/services" className="link-underline">Services</Link></li>
            <li><Link to="/work-with-me" className="link-underline">Work With Me</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="eyebrow !text-charcoal/60">Connect</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <a href="https://linkedin.com/in/evebrill" target="_blank" rel="noopener noreferrer" className="link-underline">
                <Linkedin size={14} strokeWidth={1.5} /> LinkedIn
              </a>
            </li>
            <li>
              <Link to="/contact" className="link-underline">
                <Mail size={14} strokeWidth={1.5} /> Email
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="eyebrow !text-charcoal/60">Book</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link to="/work-with-me" className="link-underline">
                <Calendar size={14} strokeWidth={1.5} /> Styling Session
              </Link>
            </li>
            <li>
              <Link to="/style-guide" className="link-underline">
                <Download size={14} strokeWidth={1.5} /> Free Style Guide
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-charcoal/10">
        <div className="container-editorial py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-[11px] tracking-[0.2em] uppercase text-charcoal/60">
          <p>© 2026 Brill Style Studios</p>
          <p>
            Powered by{" "}
            <a href="https://theinnovations.tech/" target="_blank" rel="noopener noreferrer" className="text-gold hover:underline transition-colors">
              The Innovations
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
