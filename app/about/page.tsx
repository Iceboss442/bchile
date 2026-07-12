import type { Metadata } from "next";
import { ArrowRight, MapPin } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import Photo from "@/components/Photo";
import Button from "@/components/Button";
import { values } from "@/lib/data";
import { siteConfig } from "@/lib/site";
import { photos } from "@/lib/photos";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet B'chile Fashion World — Enugu's custom tailoring studio in Emene, blending traditional Nigerian craftsmanship with modern fashion design since 2014.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title="Proudly Rooted in Enugu, Dressed for the World"
        desc="B'chile Fashion World was built on a simple belief: that every client deserves clothing made only for them."
        crumb="About"
        imgLabel="Wide shot of the B'chile tailoring workshop, natural light"
        imgDesc="About hero photograph, 1920×1000"
        image={photos.founderCutting}
      />

      {/* BRAND STORY */}
      <section className="py-24 sm:py-32">
        <div className="container-custom grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-gold-dark">
              How We Began
            </p>
            <h2 className="font-serif-display text-3xl leading-tight text-charcoal sm:text-4xl">
              A Small Studio in Emene, A Big Promise
            </h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-warmgray sm:text-lg">
              <p>
                B&apos;chile Fashion World began with a needle, a measuring tape, and a conviction that
                Enugu deserved fashion craftsmanship equal to anything found in Lagos, London, or Milan.
                What started as a single tailoring bench on Chief Oliver Agbo Lane has grown into a
                full-service design studio trusted by clients across Enugu State and beyond.
              </p>
              <p>
                Our founder learned the trade the traditional way — hand-stitching, pattern-drafting, and
                fitting — before layering on modern design training to bridge two worlds: the rich
                tailoring heritage of South-East Nigeria, and the clean, structured silhouettes of
                contemporary fashion houses. That combination is still the heart of everything we make
                today.
              </p>
              <p>
                Over ten years later, B&apos;chile has dressed brides, grooms, executives, and everyday
                clients for the moments that matter most — always with the same promise: precision,
                creativity, and a fit that feels like it was made for no one else but you. Because it was.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-[3/4]">
                <Photo
                  tone="charcoal"
                  label="Founder at the cutting table"
                  desc="820×1080"
                  src={photos.tailorCuttingFabric}
                  alt="Tailor carefully cutting fabric at the cutting table"
                />
              </div>
              <div className="mt-8 aspect-[3/4]">
                <Photo
                  tone="gold"
                  label="Hand-stitching detail"
                  desc="820×1080"
                  src={photos.handStitching}
                  alt="Close-up of hand-stitching detail on a garment"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FOUNDER STORY */}
      <section className="bg-charcoal bg-noise py-24 text-ivory sm:py-32">
        <div className="container-custom grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal className="order-2 lg:order-1">
            <div className="aspect-[4/5]">
              <Photo
                tone="forest"
                label="Portrait of the B'chile founder in the studio"
                desc="960×1200"
                src={photos.founderPortrait}
                alt="Portrait of the B'chile founder in the studio"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1} className="order-1 lg:order-2">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-gold">
              The Designer&apos;s Journey
            </p>
            <h2 className="font-serif-display text-3xl leading-tight sm:text-4xl">
              &ldquo;Every Garment Should Tell the Truth About the Person Wearing It.&rdquo;
            </h2>
            <p className="mt-6 text-base leading-relaxed text-warmgray-light sm:text-lg">
              That philosophy guides every consultation at B&apos;chile. Our design team doesn&apos;t just
              take measurements — we listen. We ask what the occasion means to you, how you want to feel
              walking into the room, and what story your clothing should tell. Only then does the cutting
              begin.
            </p>
            <p className="mt-4 text-base leading-relaxed text-warmgray-light sm:text-lg">
              Today, that same care extends across our entire team of pattern-makers, seamstresses, and
              stylists — each trained to the same exacting standard, so that every client, from a first
              alteration to a full bridal commission, receives work of the same uncompromising quality.
            </p>
          </Reveal>
        </div>
      </section>

      {/* VALUES */}
      <section className="py-24 sm:py-32">
        <div className="container-custom">
          <Reveal>
            <SectionHeading
              eyebrow="What We Stand For"
              title="Our Values"
              desc="These four principles shape every consultation, cut, and finished garment that leaves our studio."
            />
          </Reveal>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="card-elevated h-full rounded-sm p-7">
                  <span className="mb-4 block font-serif-display text-3xl text-gold-dark">
                    0{i + 1}
                  </span>
                  <h3 className="font-serif-display text-lg text-charcoal">{v.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-warmgray">{v.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-cream py-24 sm:py-32">
        <div className="container-custom grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-square">
                <Photo
                  tone="burgundy"
                  label="Fabric selection wall"
                  desc="700×700"
                  src={photos.fabricWall}
                  alt="Wall of colourful fabric selections"
                />
              </div>
              <div className="aspect-square">
                <Photo
                  tone="ivory"
                  label="Finished garments on rail"
                  desc="700×700"
                  src={photos.garmentsOnRail}
                  alt="Finished garments hanging on a rail"
                />
              </div>
              <div className="aspect-square">
                <Photo
                  tone="gold"
                  label="Sewing machine detail"
                  desc="700×700"
                  src={photos.sewingMachineDetail}
                  alt="Close-up detail of a sewing machine"
                />
              </div>
              <div className="aspect-square">
                <Photo
                  tone="charcoal"
                  label="Client fitting session"
                  desc="700×700"
                  src={photos.clientFitting}
                  alt="Tailor fitting a client with a tape measure"
                />
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-gold-dark">
              Why Choose B&apos;chile
            </p>
            <h2 className="font-serif-display text-3xl leading-tight text-charcoal sm:text-4xl">
              Craftsmanship You Can See, A Fit You Can Feel
            </h2>
            <ul className="mt-8 space-y-6">
              {[
                {
                  t: "Traditional Craftsmanship, Modern Design",
                  d: "We honour Nigerian tailoring heritage while designing for how clients actually dress today.",
                },
                {
                  t: "Perfect Fit Guarantee",
                  d: "Every custom order includes fittings until the garment sits exactly right — no exceptions.",
                },
                {
                  t: "Attention to Detail",
                  d: "From hand-finished hems to matched embroidery, the small details are where we take the most pride.",
                },
                {
                  t: "Proudly Enugu East",
                  d: "Based in Emene and deeply connected to our community, while serving clients across Nigeria.",
                },
              ].map((item) => (
                <li key={item.t} className="flex gap-4">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-gold" />
                  <div>
                    <p className="font-semibold text-charcoal">{item.t}</p>
                    <p className="mt-1 text-sm leading-relaxed text-warmgray">{item.d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* LOCATION / COMMUNITY */}
      <section className="py-24 sm:py-32">
        <div className="container-custom">
          <Reveal className="mx-auto max-w-2xl text-center">
            <MapPin className="mx-auto mb-4 h-8 w-8 text-gold-dark" />
            <h2 className="font-serif-display text-3xl text-charcoal sm:text-4xl">
              Proudly Serving Enugu &amp; Beyond
            </h2>
            <p className="mt-5 text-base leading-relaxed text-warmgray sm:text-lg">
              Our studio sits at #25 Chief Oliver Agbo Lane, Emene — a neighbourhood we&apos;re proud to
              call home. While our roots are firmly in Enugu East, our client base spans Enugu State and
              clients travelling in from across Nigeria for occasion wear, corporate wardrobes, and
              bridal commissions.
            </p>
            <Button href="/contact" className="mt-8" icon={<ArrowRight className="h-4 w-4" />}>
              Visit Our Studio
            </Button>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-charcoal/10 py-14 text-center text-sm text-warmgray">
        <p>
          {siteConfig.address.full} · Open {siteConfig.hours[0].days} {siteConfig.hours[0].time}
        </p>
      </section>
    </>
  );
}
