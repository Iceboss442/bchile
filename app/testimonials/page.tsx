import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import StarRating from "@/components/StarRating";
import Photo from "@/components/Photo";
import Button from "@/components/Button";
import { testimonials } from "@/lib/data";
import { photos } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "Read what clients across Enugu say about B'chile Fashion World's custom tailoring, alterations, and style consultations.",
  alternates: { canonical: "/testimonials" },
};

const tones = ["charcoal", "burgundy", "forest", "gold", "ivory"] as const;

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Client Love"
        title="Stories From Our Clients"
        desc="Real words from real clients — on fit, craftsmanship, and the confidence a well-made garment brings."
        crumb="Testimonials"
        imgLabel="Happy client in finished custom garment, candid smile"
        imgDesc="Testimonials hero photograph, 1920×1000"
        image={photos.portfolioBridalGown}
      />

      <section className="py-24 sm:py-32">
        <div className="container-custom">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={(i % 3) * 0.08}>
                <div className="card-elevated flex h-full flex-col rounded-sm p-7">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full">
                      <Photo tone={tones[i % tones.length]} label="" src={t.photo} alt={t.name} sizes="48px" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-charcoal">{t.name}</p>
                      <p className="text-xs text-warmgray">{t.location}</p>
                    </div>
                  </div>
                  <StarRating rating={t.rating} className="mt-4" />
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-warmgray">&ldquo;{t.text}&rdquo;</p>
                  <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.1em] text-gold-dark">
                    {t.tag}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-charcoal py-20 text-center">
        <div className="container-custom">
          <Reveal>
            <h2 className="font-serif-display text-2xl text-ivory sm:text-3xl">
              Ready to Become Our Next Success Story?
            </h2>
            <Button href="/book-consultation" className="mt-8" icon={<ArrowRight className="h-4 w-4" />}>
              Book Your Consultation
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
