import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone, Instagram, Facebook } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { siteConfig, telLink, mailLink, waLink, defaultWaMessage } from "@/lib/site";
import { photos } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact B'chile Fashion World in Emene, Enugu East. Call, WhatsApp, or visit our studio at #25 Chief Oliver Agbo Lane. Open Mon–Sat 9AM–6PM.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get In Touch"
        title="Visit, Call, or Chat With Us"
        desc="We're based in Emene, Enugu East, and just a message away for clients anywhere in Nigeria."
        crumb="Contact"
        imgLabel="Exterior of the B'chile studio storefront"
        imgDesc="Contact hero photograph, 1920×1000"
        image={photos.storefrontExterior}
      />

      <section className="py-20 sm:py-28">
        <div className="container-custom grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="space-y-8">
            <div>
              <h2 className="font-serif-display text-2xl text-charcoal sm:text-3xl">Studio Details</h2>
              <div className="mt-6 space-y-5">
                <InfoRow icon={<MapPin className="h-5 w-5" />} label="Address">
                  {siteConfig.address.full}
                </InfoRow>
                <InfoRow icon={<Phone className="h-5 w-5" />} label="Phone / WhatsApp">
                  <a href={telLink()} className="btn-focus hover:text-gold-dark">
                    {siteConfig.phoneDisplay}
                  </a>
                </InfoRow>
                <InfoRow icon={<Mail className="h-5 w-5" />} label="Email">
                  <a href={mailLink()} className="btn-focus hover:text-gold-dark">
                    {siteConfig.email}
                  </a>
                </InfoRow>
                <InfoRow icon={<Clock className="h-5 w-5" />} label="Business Hours">
                  {siteConfig.hours.map((h) => (
                    <span key={h.days} className="block">
                      {h.days}: {h.time}
                    </span>
                  ))}
                </InfoRow>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={waLink(defaultWaMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-focus inline-flex items-center gap-2 rounded-sm bg-[#25D366] px-6 py-3 text-sm font-medium uppercase tracking-[0.1em] text-white hover:bg-[#1ebe5a]"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp Us
              </a>
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-focus inline-flex items-center gap-2 rounded-sm border border-charcoal/15 px-6 py-3 text-sm font-medium uppercase tracking-[0.1em] text-charcoal hover:border-gold hover:text-gold-dark"
              >
                <Instagram className="h-4 w-4" /> Instagram
              </a>
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-focus inline-flex items-center gap-2 rounded-sm border border-charcoal/15 px-6 py-3 text-sm font-medium uppercase tracking-[0.1em] text-charcoal hover:border-gold hover:text-gold-dark"
              >
                <Facebook className="h-4 w-4" /> Facebook
              </a>
            </div>

            <div className="aspect-[16/10] w-full overflow-hidden rounded-sm border border-charcoal/10">
              <iframe
                title="B'chile Fashion World location map"
                src={siteConfig.mapEmbedSrc}
                className="h-full w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="card-elevated rounded-sm p-6 sm:p-10">
              <h2 className="font-serif-display text-2xl text-charcoal sm:text-3xl">Send a Message</h2>
              <p className="mt-2 text-sm text-warmgray">
                For bookings, use our{" "}
                <a href="/book-consultation" className="text-gold-dark underline underline-offset-2">
                  consultation form
                </a>{" "}
                — for everything else, reach us here.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function InfoRow({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-charcoal text-gold">
        {icon}
      </span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.1em] text-warmgray">{label}</p>
        <div className="mt-1 text-sm text-charcoal">{children}</div>
      </div>
    </div>
  );
}
