"use client";

import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";
import Photo from "./Photo";
import { portfolioCategories, portfolioItems, type PortfolioCategory } from "@/lib/data";

export default function PortfolioGrid() {
  const [active, setActive] = useState<PortfolioCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = portfolioItems.filter((item) => active === "All" || item.category === active);

  const openLightbox = (id: number) => {
    setLightboxIndex(filtered.findIndex((i) => i.id === id));
  };

  const close = () => setLightboxIndex(null);
  const nav = (dir: 1 | -1) => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + dir + filtered.length) % filtered.length);
  };

  const current = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-3">
        {portfolioCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={clsx(
              "btn-focus rounded-full border px-5 py-2 text-xs font-medium uppercase tracking-[0.12em] transition-colors",
              active === cat
                ? "border-gold bg-gold text-charcoal"
                : "border-charcoal/15 text-warmgray hover:border-gold hover:text-gold-dark"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <motion.div
        layout
        className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
      >
        <AnimatePresence>
          {filtered.map((item) => (
            <motion.button
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
              onClick={() => openLightbox(item.id)}
              className="group relative block aspect-[4/5] overflow-hidden rounded-sm text-left"
            >
              <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
                <Photo
                  tone={item.tone}
                  label={item.title}
                  desc={item.fabric}
                  src={item.photo}
                  alt={item.title}
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />
              </div>
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-charcoal/90 via-charcoal/10 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <p className="text-[10px] uppercase tracking-[0.14em] text-gold">{item.category}</p>
                <p className="font-serif-display text-sm text-ivory">{item.title}</p>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {current && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/95 p-4 backdrop-blur-sm"
            onClick={close}
            role="dialog"
            aria-modal="true"
          >
            <button
              aria-label="Close"
              onClick={close}
              className="btn-focus absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-ivory/30 text-ivory hover:border-gold hover:text-gold"
            >
              <X className="h-5 w-5" />
            </button>
            <button
              aria-label="Previous image"
              onClick={(e) => {
                e.stopPropagation();
                nav(-1);
              }}
              className="btn-focus absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/30 text-ivory hover:border-gold hover:text-gold sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              aria-label="Next image"
              onClick={(e) => {
                e.stopPropagation();
                nav(1);
              }}
              className="btn-focus absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/30 text-ivory hover:border-gold hover:text-gold sm:right-6"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl"
            >
              <div className="aspect-[4/3] w-full">
                <Photo
                  tone={current.tone}
                  label={current.title}
                  desc={current.fabric}
                  src={current.photo}
                  alt={current.title}
                  className="rounded-sm"
                  sizes="90vw"
                />
              </div>
              <div className="mt-6 text-center text-ivory">
                <p className="text-xs uppercase tracking-[0.16em] text-gold">{current.category}</p>
                <h3 className="mt-2 font-serif-display text-2xl">{current.title}</h3>
                <p className="mx-auto mt-3 max-w-md text-sm text-warmgray-light">{current.desc}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.1em] text-warmgray">
                  {current.fabric} · {current.client}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
