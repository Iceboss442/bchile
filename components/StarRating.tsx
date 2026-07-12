import { Star } from "lucide-react";
import clsx from "clsx";

export default function StarRating({ rating = 5, className }: { rating?: number; className?: string }) {
  return (
    <div className={clsx("flex items-center gap-1", className)} aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={clsx("h-4 w-4", i < rating ? "fill-gold text-gold" : "fill-transparent text-warmgray-light")}
        />
      ))}
    </div>
  );
}
