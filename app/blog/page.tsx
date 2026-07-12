import type { Metadata } from "next";
import { ArrowRight, Calendar } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Button from "@/components/Button";
import Photo from "@/components/Photo";
import { blogPosts } from "@/lib/data";
import { photos } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Journal — Style Guides & Fashion Tips",
  description:
    "Style guides, fabric tips, and fashion advice from B'chile Fashion World, Enugu's custom tailoring and fashion design studio.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="The Journal"
        title="Style Guides & Fashion Notes"
        desc="Practical advice on fabric, fit, and fashion from our design team — written for our Enugu community and beyond."
        crumb="Journal"
        imgLabel="Flat lay of sketchbook, fabric swatches, and measuring tape"
        imgDesc="Blog hero photograph, 1920×1000"
        image={photos.blogFabricFlatlay}
      />

      <section className="py-20 sm:py-28">
        <div className="container-custom grid gap-8 md:grid-cols-3">
          {blogPosts.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.1}>
              <article className="card-elevated flex h-full flex-col overflow-hidden rounded-sm">
                <div className="aspect-[16/10]">
                  <Photo
                    tone={post.tone}
                    label={post.title}
                    desc="Journal cover image, 800×500"
                    src={post.photo}
                    alt={post.title}
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.1em] text-gold-dark">
                    <span>{post.category}</span>
                    <span className="text-warmgray">·</span>
                    <span className="inline-flex items-center gap-1 text-warmgray">
                      <Calendar className="h-3.5 w-3.5" />
                      {new Date(post.date).toLocaleDateString("en-NG", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </span>
                  </div>
                  <h2 className="mt-3 font-serif-display text-xl leading-snug text-charcoal">
                    {post.title}
                  </h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-warmgray">{post.excerpt}</p>
                  <span className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-medium uppercase tracking-[0.08em] text-charcoal">
                    Coming Soon
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mx-auto mt-16 max-w-xl rounded-sm border border-gold/30 bg-cream p-8 text-center">
          <h2 className="font-serif-display text-xl text-charcoal">More Stories Are On The Way</h2>
          <p className="mt-3 text-sm text-warmgray">
            We&apos;re building out our full style journal — check back soon, or follow us on Instagram for
            fashion tips in the meantime.
          </p>
          <Button href="/contact" variant="ghost" className="mt-6" icon={<ArrowRight className="h-4 w-4" />}>
            Get In Touch
          </Button>
        </Reveal>
      </section>
    </>
  );
}
