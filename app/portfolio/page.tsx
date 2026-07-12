import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Button from "@/components/Button";
import PortfolioGrid from "@/components/PortfolioGrid";
import { photos } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Portfolio & Gallery",
  description:
    "Browse B'chile Fashion World's portfolio of custom tailoring in Enugu — traditional, bridal, corporate, casual wear and alteration transformations.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Craft"
        title="Portfolio & Gallery"
        desc="A curated look at recent commissions — every piece designed and fitted for the client who wears it."
        crumb="Portfolio"
        imgLabel="Grid of styled garments on mannequins, studio lighting"
        imgDesc="Portfolio hero photograph, 1920×1000"
        image={photos.mannequinsDisplay}
      />

      <section className="py-20 sm:py-28">
        <div className="container-custom">
          <Reveal>
            <PortfolioGrid />
          </Reveal>
        </div>
      </section>

      <section className="bg-cream py-20 text-center">
        <div className="container-custom">
          <Reveal>
            <h2 className="font-serif-display text-2xl text-charcoal sm:text-3xl">
              See Something You Love?
            </h2>
            <p className="mx-auto mt-3 max-w-md text-warmgray">
              Every piece in our portfolio started with a single consultation. Let&apos;s design yours.
            </p>
            <Button href="/book-consultation" className="mt-8" icon={<ArrowRight className="h-4 w-4" />}>
              Start Your Custom Order
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
