import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import Photo from "@/components/Photo";
import ServiceIcon from "@/components/ServiceIcon";
import Button from "@/components/Button";
import { services, packages } from "@/lib/data";
import { waLink } from "@/lib/site";
import { photos } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Services — Custom Design, Alterations & Consultations",
  description:
    "Explore B'chile Fashion World's services in Enugu: custom fashion design from ₦15,000, professional alterations from ₦3,000, and style consultations at ₦5,000/hour.",
  alternates: { canonical: "/services" },
};

const tones = ["charcoal", "burgundy", "forest"] as const;
const serviceImages = [photos.serviceCustomDesign, photos.serviceAlterations, photos.serviceConsultation];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What We Offer"
        title="Fashion Services Built Around You"
        desc="From a single hem to a full bridal commission, every service is delivered with the same standard of precision."
        crumb="Services"
        imgLabel="Tailor at work, pinning fabric on a mannequin"
        imgDesc="Services hero photograph, 1920×1000"
        image={photos.serviceCustomDesign}
      />

      {services.map((s, i) => (
        <section key={s.slug} id={s.slug} className={i % 2 === 1 ? "bg-cream py-24 sm:py-32" : "py-24 sm:py-32"}>
          <div className="container-custom grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <Reveal className={i % 2 === 1 ? "lg:order-2" : ""}>
              <div className="aspect-[4/3]">
                <Photo
                  tone={tones[i % tones.length]}
                  label={`${s.title} — signature project photograph`}
                  desc="1200×900"
                  src={serviceImages[i]}
                  alt={`${s.title} in progress at B'chile Fashion World`}
                />
              </div>
            </Reveal>
            <Reveal delay={0.1} className={i % 2 === 1 ? "lg:order-1" : ""}>
              <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-charcoal text-gold">
                <ServiceIcon name={s.icon} className="h-6 w-6" />
              </span>
              <h2 className="font-serif-display text-3xl leading-tight text-charcoal sm:text-4xl">
                {s.title}
              </h2>
              <p className="mt-2 text-sm font-semibold uppercase tracking-[0.12em] text-gold-dark">
                Starting {s.from}
              </p>
              <p className="mt-6 text-base leading-relaxed text-warmgray sm:text-lg">{s.description}</p>

              <ul className="mt-7 space-y-3">
                {s.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-charcoal">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-gold-dark" />
                    <span className="text-sm sm:text-base">{f}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-sm text-warmgray">
                <span className="font-semibold text-charcoal">Best for: </span>
                {s.bestFor}
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Button href="/book-consultation" icon={<ArrowRight className="h-4 w-4" />}>
                  Book Now
                </Button>
                <Button
                  href={waLink(`Hello B'chile Fashion World! I'm interested in your ${s.title} service.`)}
                  target="_blank"
                  variant="whatsapp"
                  icon={<MessageCircle className="h-4 w-4" />}
                >
                  Ask on WhatsApp
                </Button>
              </div>
            </Reveal>
          </div>
        </section>
      ))}

      {/* PACKAGES */}
      <section className="bg-charcoal bg-noise py-24 text-ivory sm:py-32">
        <div className="container-custom">
          <Reveal>
            <SectionHeading eyebrow="Consultation Packages" title="Bundled for Better Value" dark />
          </Reveal>
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {packages.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.1}>
                <div className="h-full rounded-sm border border-ivory/15 p-8 transition-colors hover:border-gold/50">
                  <h3 className="font-serif-display text-xl text-ivory">{p.name}</h3>
                  <p className="mt-2 text-sm font-semibold uppercase tracking-[0.1em] text-gold">
                    {p.price}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-warmgray-light">{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-custom text-center">
          <Reveal>
            <h2 className="font-serif-display text-2xl text-charcoal sm:text-3xl">
              Not Sure Which Service You Need?
            </h2>
            <p className="mx-auto mt-3 max-w-md text-warmgray">
              Book a free discovery chat and we&apos;ll recommend the right starting point for your project.
            </p>
            <Button href="/book-consultation" className="mt-8" icon={<ArrowRight className="h-4 w-4" />}>
              Book a Free Consultation
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
