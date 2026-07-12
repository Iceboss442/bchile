"use client";

import { useEffect, useState, useCallback } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import StarRating from "./StarRating";
import { testimonials } from "@/lib/data";

export default function TestimonialCarousel() {
  const [index, setIndex] = useState(0);

  const next = useCallback(() => setIndex((i) => (i + 1) % testimonials.length), []);
  const prev = useCallback(() => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length), []);

  useEffect(() => {
    const t = setInterval(next, 6000);
    return () => clearInterval(t);
  }, [next]);

  const item = testimonials[index];

  return (
    <div className="relative mx-auto max-w-3xl">
      <Quote className="mx-auto mb-6 h-10 w-10 text-gold/60" strokeWidth={1.25} />
      <div className="relative min-h-[220px] sm:min-h-[180px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="text-center"
          >
            <p className="font-serif-display text-xl italic leading-relaxed text-ivory sm:text-2xl">
              &ldquo;{item.text}&rdquo;
            </p>
            <StarRating rating={item.rating} className="mt-6 justify-center" />
            <p className="mt-4 text-sm font-semibold uppercase tracking-[0.12em] text-gold">{item.name}</p>
            <p className="text-xs text-warmgray-light">
              {item.location} · {item.tag}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-8 flex items-center justify-center gap-6">
        <button
          aria-label="Previous testimonial"
          onClick={prev}
          className="btn-focus flex h-10 w-10 items-center justify-center rounded-full border border-ivory/20 text-ivory transition-colors hover:border-gold hover:text-gold"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <div className="flex gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to testimonial ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? "w-6 bg-gold" : "w-1.5 bg-ivory/30"
              }`}
            />
          ))}
        </div>
        <button
          aria-label="Next testimonial"
          onClick={next}
          className="btn-focus flex h-10 w-10 items-center justify-center rounded-full border border-ivory/20 text-ivory transition-colors hover:border-gold hover:text-gold"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
