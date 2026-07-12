import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Photo from "./Photo";

export default function PageHero({
  eyebrow,
  title,
  desc,
  crumb,
  imgLabel,
  imgDesc,
  image,
}: {
  eyebrow: string;
  title: string;
  desc?: string;
  crumb: string;
  imgLabel: string;
  imgDesc?: string;
  image?: string;
}) {
  return (
    <section className="relative flex min-h-[52vh] items-end overflow-hidden bg-charcoal pt-20 sm:pt-24 xl:pt-32">
      <Photo
        fill
        priority
        tone="charcoal"
        label={imgLabel}
        desc={imgDesc}
        src={image}
        alt={imgLabel}
        className="opacity-60"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/80 to-charcoal/40" />
      <div className="container-custom relative z-10 pb-14">
        <div className="mb-4 flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-warmgray-light">
          <Link href="/" className="btn-focus hover:text-gold">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-gold">{crumb}</span>
        </div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-gold">{eyebrow}</p>
        <h1 className="max-w-2xl font-serif-display text-4xl leading-tight text-ivory sm:text-5xl md:text-6xl">
          {title}
        </h1>
        {desc && <p className="mt-5 max-w-xl text-warmgray-light">{desc}</p>}
      </div>
    </section>
  );
}
