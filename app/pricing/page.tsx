import type { Metadata } from "next";
import { ArrowRight, Check, CreditCard } from "lucide-react";
import clsx from "clsx";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import Button from "@/components/Button";
import { pricing, packages, faqs } from "@/lib/data";
import { photos } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Transparent pricing for custom fashion design, alterations, and style consultations at B'chile Fashion World in Enugu. Custom design from ₦15,000, alterations from ₦3,000.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Investment"
        title="Simple, Transparent Pricing"
        desc="Starting prices for our core services. Your final quote depends on fabric, complexity, and design detail."
        crumb="Pricing"
        imgLabel="Close-up of price tag and fine fabric swatches"
        imgDesc="Pricing hero photograph, 1920×1000"
        image={photos.goldFabricSwatch}
      />

      <section className="py-24 sm:py-32">
        <div className="container-custom">
          <div className="grid gap-8 lg:grid-cols-3">
            {pricing.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.1}>
                <div
                  className={clsx(
                    "flex h-full flex-col rounded-sm p-8",
                    p.highlight
                      ? "border-2 border-gold bg-charcoal text-ivory shadow-2xl shadow-gold/10"
                      : "card-elevated text-charcoal"
                  )}
                >
                  {p.highlight && (
                    <span className="mb-4 inline-block w-fit rounded-full bg-gold px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-charcoal">
                      Most Popular
                    </span>
                  )}
                  <h3 className="font-serif-display text-2xl">{p.name}</h3>
                  <p className={clsx("mt-3 font-serif-display text-3xl", p.highlight ? "text-gold" : "text-gold-dark")}>
                    {p.price}
                  </p>
                  <p className={clsx("mt-2 text-xs uppercase tracking-[0.08em]", p.highlight ? "text-warmgray-light" : "text-warmgray")}>
                    {p.note}
                  </p>
                  <ul className="mt-7 flex-1 space-y-3">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-sm">
                        <Check className={clsx("mt-0.5 h-4 w-4 shrink-0", p.highlight ? "text-gold" : "text-gold-dark")} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    href="/book-consultation"
                    variant={p.highlight ? "primary" : "ghost"}
                    className="mt-8 w-full"
                  >
                    {p.cta}
                  </Button>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mx-auto mt-10 max-w-2xl text-center text-sm text-warmgray">
            <p>
              Prices shown are starting rates. Your exact quote depends on fabric choice, garment
              complexity, embellishment, and turnaround time — confirmed during your consultation before
              any work begins.
            </p>
          </Reveal>
        </div>
      </section>

      {/* PACKAGES */}
      <section className="bg-cream py-24 sm:py-32">
        <div className="container-custom">
          <Reveal>
            <SectionHeading eyebrow="Bundle & Save" title="Package Deals" />
          </Reveal>
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {packages.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.1}>
                <div className="card-elevated h-full rounded-sm p-8">
                  <h3 className="font-serif-display text-xl text-charcoal">{p.name}</h3>
                  <p className="mt-2 text-sm font-semibold uppercase tracking-[0.1em] text-gold-dark">
                    {p.price}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-warmgray">{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PAYMENT NOTE */}
      <section className="py-16">
        <div className="container-custom">
          <Reveal className="mx-auto flex max-w-xl flex-col items-center gap-4 rounded-sm border border-gold/30 bg-ivory p-8 text-center">
            <CreditCard className="h-7 w-7 text-gold-dark" />
            <h3 className="font-serif-display text-xl text-charcoal">Online Payments Coming Soon</h3>
            <p className="text-sm text-warmgray">
              We&apos;re preparing secure online payments via <strong>Paystack</strong> and{" "}
              <strong>Flutterwave</strong> for deposits and full settlements. For now, payment details are
              shared directly during your consultation.
            </p>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 sm:py-32">
        <div className="container-custom">
          <Reveal>
            <SectionHeading eyebrow="Questions" title="Pricing & Process FAQ" />
          </Reveal>
          <div className="mx-auto mt-14 max-w-3xl divide-y divide-charcoal/10">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 0.05} className="py-6">
                <h3 className="font-serif-display text-lg text-charcoal">{f.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-warmgray">{f.a}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-charcoal py-20 text-center">
        <div className="container-custom">
          <Reveal>
            <h2 className="font-serif-display text-2xl text-ivory sm:text-3xl">
              Want An Exact Quote for Your Project?
            </h2>
            <p className="mx-auto mt-3 max-w-md text-warmgray-light">
              Tell us what you have in mind and we&apos;ll give you a precise quote during your
              consultation.
            </p>
            <Button href="/book-consultation" className="mt-8" icon={<ArrowRight className="h-4 w-4" />}>
              Get Exact Quote
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
