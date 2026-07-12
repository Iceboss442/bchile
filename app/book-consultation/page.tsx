import type { Metadata } from "next";
import { Clock, MapPin, Phone } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import BookingForm from "@/components/BookingForm";
import { siteConfig, telLink } from "@/lib/site";
import { photos } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Book a Consultation",
  description:
    "Book a free style consultation or custom order with B'chile Fashion World in Emene, Enugu. Fill our booking form or chat with us directly on WhatsApp.",
  alternates: { canonical: "/book-consultation" },
};

export default function BookConsultationPage() {
  return (
    <>
      <PageHero
        eyebrow="Let's Begin"
        title="Book Your Consultation"
        desc="Tell us about your project and preferred time, and our team will confirm your appointment shortly after."
        crumb="Book a Consultation"
        imgLabel="Client and stylist reviewing fabric swatches together"
        imgDesc="Booking hero photograph, 1920×1000"
        image={photos.serviceConsultation}
      />

      <section className="py-20 sm:py-28">
        <div className="container-custom grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <h2 className="font-serif-display text-2xl text-charcoal sm:text-3xl">
                What Happens Next
              </h2>
              <ol className="mt-6 space-y-5">
                {[
                  "We review your request and confirm a date within a few hours.",
                  "You visit our Emene studio (or chat via WhatsApp) for measurements and design discussion.",
                  "We provide a clear quote and timeline before any work begins.",
                ].map((step, i) => (
                  <li key={step} className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold text-sm font-semibold text-charcoal">
                      {i + 1}
                    </span>
                    <p className="text-sm leading-relaxed text-warmgray">{step}</p>
                  </li>
                ))}
              </ol>

              <div className="mt-10 space-y-4 rounded-sm border border-charcoal/10 p-6">
                <div className="flex gap-3 text-sm text-charcoal">
                  <MapPin className="h-4.5 w-4.5 shrink-0 text-gold-dark" />
                  <span>{siteConfig.address.full}</span>
                </div>
                <div className="flex gap-3 text-sm text-charcoal">
                  <Clock className="h-4.5 w-4.5 shrink-0 text-gold-dark" />
                  <span>
                    {siteConfig.hours.map((h) => (
                      <span key={h.days} className="block">
                        {h.days}: {h.time}
                      </span>
                    ))}
                  </span>
                </div>
                <div className="flex gap-3 text-sm text-charcoal">
                  <Phone className="h-4.5 w-4.5 shrink-0 text-gold-dark" />
                  <a href={telLink()} className="btn-focus hover:text-gold-dark">
                    {siteConfig.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <BookingForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
