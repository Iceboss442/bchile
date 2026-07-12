import Link from "next/link";
import { ArrowRight, CheckCircle2, Instagram, MessageCircle } from "lucide-react";
import Button from "@/components/Button";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import Photo from "@/components/Photo";
import ServiceIcon from "@/components/ServiceIcon";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import { services, processSteps, portfolioItems } from "@/lib/data";
import { siteConfig, waLink } from "@/lib/site";
import { photos } from "@/lib/photos";

export default function Home() {
  const featuredPortfolio = portfolioItems.slice(0, 8);

  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-[100svh] items-start overflow-hidden bg-charcoal sm:min-h-[92vh] sm:items-center">
        <Photo
          fill
          priority
          tone="charcoal"
          label="Elegant Nigerian model in a tailored gold-trimmed agbada, studio portrait"
          desc="Hero photograph — full-bleed, 1920×1200"
          src={photos.heroAgbada}
          alt="Elegant Nigerian man in a tailored traditional agbada"
          className="opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/70 to-charcoal/30" />
        <div className="container-custom relative z-10 pt-20 sm:pt-24 xl:pt-32">
          <Reveal>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-gold">
              Enugu&apos;s Premier Custom Tailoring Studio
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="max-w-3xl font-serif-display text-4xl leading-[1.08] text-ivory sm:text-5xl md:text-6xl lg:text-7xl">
              Precision. Creativity. <span className="text-gradient-gold italic">Style.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-warmgray-light sm:text-lg">
              B&apos;chile Fashion World crafts bespoke garments, expert alterations, and personalised style
              direction from our studio in Emene, Enugu East — for clients who refuse to settle for
              anything less than a perfect fit.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button href="/book-consultation" icon={<ArrowRight className="h-4 w-4" />}>
                Book Free Style Consultation
              </Button>
              <Button href="/portfolio" variant="secondary">
                View Our Portfolio
              </Button>
            </div>
          </Reveal>
        </div>
        <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-warmgray-light sm:flex">
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <span className="h-10 w-px animate-pulse bg-gold/60" />
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="border-b border-charcoal/5 bg-ivory py-12">
        <div className="container-custom grid grid-cols-2 gap-8 sm:grid-cols-4">
          {siteConfig.stats.map((s) => (
            <Reveal key={s.label} className="text-center">
              <p className="font-serif-display text-3xl text-gold-dark sm:text-4xl">{s.value}</p>
              <p className="mt-2 text-xs uppercase tracking-[0.14em] text-warmgray sm:text-sm">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ABOUT TEASER */}
      <section className="py-24 sm:py-32">
        <div className="container-custom grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="relative aspect-[4/5] w-full">
              <Photo
                tone="gold"
                label="B'chile founder fitting a client in the studio"
                desc="Workshop portrait, 1000×1250"
                src={photos.clientFitting}
                alt="Tailor fitting a client in the studio"
                className="rounded-sm"
              />
              <div className="absolute -bottom-6 -left-6 hidden w-48 rounded-sm border border-gold/30 bg-charcoal p-5 shadow-xl sm:block">
                <p className="font-serif-display text-2xl text-gold">10+ Yrs</p>
                <p className="text-xs uppercase tracking-[0.1em] text-warmgray-light">
                  Crafting garments in Enugu
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-gold-dark">Our Story</p>
            <h2 className="font-serif-display text-3xl leading-tight text-charcoal sm:text-4xl md:text-[2.75rem]">
              Where Enugu Meets <span className="italic text-gold-dark">Timeless Fashion</span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-warmgray sm:text-lg">
              For over a decade, B&apos;chile Fashion World has been turning fabric into feeling — blending
              traditional Nigerian craftsmanship with modern silhouettes to dress clients who want to look
              as good as they feel. Every garment that leaves our Emene studio is built around one
              promise: a perfect fit, every time.
            </p>
            <ul className="mt-8 space-y-3">
              {["Traditional craftsmanship, modern design", "Perfect fit guarantee on every order", "Meticulous attention to detail"].map(
                (item) => (
                  <li key={item} className="flex items-center gap-3 text-charcoal">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-gold-dark" />
                    <span>{item}</span>
                  </li>
                )
              )}
            </ul>
            <Button href="/about" variant="ghost" className="mt-10" icon={<ArrowRight className="h-4 w-4" />}>
              Discover Our Story
            </Button>
          </Reveal>
        </div>
      </section>

      {/* FEATURED SERVICES */}
      <section className="bg-cream py-24 sm:py-32">
        <div className="container-custom">
          <Reveal>
            <SectionHeading
              eyebrow="What We Do"
              title="Fashion, Crafted With Intention"
              desc="From first sketch to final press, every service is built around precision and your personal style."
            />
          </Reveal>
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.1}>
                <div className="card-elevated group flex h-full flex-col rounded-sm p-8 transition-transform duration-300 hover:-translate-y-1.5">
                  <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-charcoal text-gold transition-colors group-hover:bg-gold group-hover:text-charcoal">
                    <ServiceIcon name={s.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="font-serif-display text-xl text-charcoal">{s.title}</h3>
                  <p className="mt-1 text-sm font-semibold uppercase tracking-[0.1em] text-gold-dark">
                    {s.from}
                  </p>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-warmgray">{s.summary}</p>
                  <Link
                    href="/services"
                    className="btn-focus mt-6 inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.08em] text-charcoal transition-colors hover:text-gold-dark"
                  >
                    Learn More <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PORTFOLIO */}
      <section className="py-24 sm:py-32">
        <div className="container-custom">
          <Reveal>
            <SectionHeading
              eyebrow="Our Craft"
              title="A Glimpse Into Our Portfolio"
              desc="Traditional, corporate, bridal, and casual pieces — every look tailored to the client who wears it."
            />
          </Reveal>
          <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {featuredPortfolio.map((item, i) => (
              <Reveal
                key={item.id}
                delay={(i % 4) * 0.08}
                className={i === 0 || i === 5 ? "col-span-2 row-span-2" : ""}
              >
                <Link
                  href="/portfolio"
                  className="group relative block aspect-square overflow-hidden rounded-sm"
                >
                  <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
                    <Photo
                      tone={item.tone}
                      label={item.title}
                      desc={item.fabric}
                      src={item.photo}
                      alt={item.title}
                      sizes="(max-width: 640px) 50vw, 25vw"
                    />
                  </div>
                  <div className="absolute inset-0 flex items-end bg-gradient-to-t from-charcoal/85 via-charcoal/0 to-charcoal/0 p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <div>
                      <p className="text-xs uppercase tracking-[0.14em] text-gold">{item.category}</p>
                      <p className="font-serif-display text-sm text-ivory sm:text-base">{item.title}</p>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 text-center">
            <Button href="/portfolio" variant="ghost" icon={<ArrowRight className="h-4 w-4" />}>
              View Full Portfolio
            </Button>
          </Reveal>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-charcoal bg-noise py-24 sm:py-32">
        <div className="container-custom">
          <Reveal>
            <SectionHeading eyebrow="Client Love" title="What Our Clients Say" dark align="center" />
          </Reveal>
          <div className="mt-16">
            <TestimonialCarousel />
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24 sm:py-32">
        <div className="container-custom">
          <Reveal>
            <SectionHeading
              eyebrow="Our Process"
              title="How It Works"
              desc="A simple, transparent process from first conversation to final fitting."
            />
          </Reveal>
          <div className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent lg:block" />
            {processSteps.map((step, i) => (
              <Reveal key={step.step} delay={i * 0.12} className="relative text-center">
                <div className="relative z-10 mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-gold bg-ivory font-serif-display text-xl text-gold-dark">
                  {step.step}
                </div>
                <h3 className="font-serif-display text-xl text-charcoal">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-warmgray">{step.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="relative overflow-hidden bg-burgundy py-20">
        <Photo
          fill
          tone="burgundy"
          label="Detail shot of hand embroidery on rich fabric"
          desc="CTA background texture"
          src={photos.embroideryDetail}
          alt="Detail shot of gold embroidery on rich fabric"
          className="opacity-40"
        />
        <div className="container-custom relative z-10 flex flex-col items-center gap-8 text-center">
          <Reveal>
            <h2 className="font-serif-display text-3xl text-ivory sm:text-4xl">
              Ready to Wear Something <span className="italic text-gold-light">Made For You?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-warmgray-light">
              Chat with us directly on WhatsApp for the fastest response, or book a formal consultation
              online.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col gap-4 sm:flex-row">
            <Button
              href={waLink("Hello B'chile Fashion World! I'd like to start a custom order.")}
              variant="whatsapp"
              target="_blank"
              icon={<MessageCircle className="h-4 w-4" />}
            >
              Message Us on WhatsApp
            </Button>
            <Button href="/book-consultation" variant="secondary">
              Book a Consultation
            </Button>
          </Reveal>
        </div>
      </section>

      {/* INSTAGRAM FEED */}
      <section className="py-24 sm:py-32">
        <div className="container-custom">
          <Reveal>
            <SectionHeading
              eyebrow="Follow Along"
              title="Life Inside the Studio"
              desc="Follow @bchilefashionworld on Instagram for daily fittings, fabric drops, and finished looks."
            />
          </Reveal>
          <div className="mt-14 grid grid-cols-3 gap-2 sm:grid-cols-6">
            {portfolioItems.slice(0, 6).map((item) => (
              <a
                key={item.id}
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square overflow-hidden"
              >
                <Photo tone={item.tone} label="" src={item.photo} alt={item.title} sizes="16vw" />
                <div className="absolute inset-0 flex items-center justify-center bg-charcoal/0 transition-colors group-hover:bg-charcoal/50">
                  <Instagram className="h-5 w-5 text-ivory opacity-0 transition-opacity group-hover:opacity-100" />
                </div>
              </a>
            ))}
          </div>
          <Reveal className="mt-8 text-center">
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-focus inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.1em] text-gold-dark hover:text-gold"
            >
              <Instagram className="h-4 w-4" /> @bchilefashionworld
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
