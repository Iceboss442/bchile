import Link from "next/link";
import { Instagram, Facebook, MapPin, Phone, Mail, Clock } from "lucide-react";
import { navLinks, services } from "@/lib/data";
import { siteConfig, telLink, mailLink } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-ivory">
      <div className="container-custom grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        <div>
          <Link href="/" className="mb-4 flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold text-gold">
              <span className="font-serif-display text-base">B</span>
            </span>
            <span className="font-serif-display text-lg text-ivory">
              B&apos;chile <span className="text-gold">Fashion World</span>
            </span>
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-warmgray-light">
            Custom tailoring, fashion design, alterations, and style consultations in Emene, Enugu East —
            precision, creativity, and style in every stitch.
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow us on Instagram"
              className="btn-focus flex h-10 w-10 items-center justify-center rounded-full border border-ivory/20 transition-colors hover:border-gold hover:text-gold"
            >
              <Instagram className="h-4.5 w-4.5" />
            </a>
            <a
              href={siteConfig.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow us on Facebook"
              className="btn-focus flex h-10 w-10 items-center justify-center rounded-full border border-ivory/20 transition-colors hover:border-gold hover:text-gold"
            >
              <Facebook className="h-4.5 w-4.5" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="mb-5 font-serif-display text-base text-gold">Explore</h3>
          <ul className="space-y-3 text-sm text-warmgray-light">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="btn-focus transition-colors hover:text-gold">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-5 font-serif-display text-base text-gold">Services</h3>
          <ul className="space-y-3 text-sm text-warmgray-light">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href="/services" className="btn-focus transition-colors hover:text-gold">
                  {s.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/book-consultation" className="btn-focus text-gold transition-colors hover:text-gold-light">
                Book a Consultation →
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-5 font-serif-display text-base text-gold">Visit / Contact</h3>
          <ul className="space-y-4 text-sm text-warmgray-light">
            <li className="flex gap-3">
              <MapPin className="h-4.5 w-4.5 shrink-0 text-gold" />
              <span>{siteConfig.address.full}</span>
            </li>
            <li className="flex gap-3">
              <Phone className="h-4.5 w-4.5 shrink-0 text-gold" />
              <a href={telLink()} className="btn-focus hover:text-gold">
                {siteConfig.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="h-4.5 w-4.5 shrink-0 text-gold" />
              <a href={mailLink()} className="btn-focus hover:text-gold">
                {siteConfig.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="h-4.5 w-4.5 shrink-0 text-gold" />
              <span>
                {siteConfig.hours.map((h) => (
                  <span key={h.days} className="block">
                    {h.days}: {h.time}
                  </span>
                ))}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="container-custom flex flex-col items-center justify-between gap-3 py-6 text-xs text-warmgray sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p>
            Custom tailoring &amp; fashion design in Emene, Enugu East, Nigeria · Online payments via Paystack
            &amp; Flutterwave coming soon
          </p>
        </div>
      </div>
    </footer>
  );
}
