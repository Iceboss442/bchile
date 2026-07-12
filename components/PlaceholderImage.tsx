import { ImageIcon } from "lucide-react";
import clsx from "clsx";

type Tone = "charcoal" | "burgundy" | "forest" | "gold" | "ivory";

const toneStyles: Record<Tone, { gradient: string; text: string; ring: string }> = {
  charcoal: {
    gradient: "radial-gradient(circle at 20% 15%, #2a2620 0%, #0f0f0f 55%, #000000 100%)",
    text: "text-warmgray-light",
    ring: "ring-gold/30",
  },
  burgundy: {
    gradient: "radial-gradient(circle at 80% 10%, #8a2f3f 0%, #631d2c 50%, #2c0c13 100%)",
    text: "text-cream",
    ring: "ring-gold/30",
  },
  forest: {
    gradient: "radial-gradient(circle at 15% 85%, #25483c 0%, #17332a 55%, #081511 100%)",
    text: "text-cream",
    ring: "ring-gold/30",
  },
  gold: {
    gradient: "radial-gradient(circle at 75% 75%, #e2c565 0%, #c9a227 45%, #7a5c14 100%)",
    text: "text-charcoal",
    ring: "ring-charcoal/20",
  },
  ivory: {
    gradient: "radial-gradient(circle at 30% 20%, #ffffff 0%, #f1ece1 55%, #ded4bd 100%)",
    text: "text-charcoal",
    ring: "ring-gold/40",
  },
};

export default function PlaceholderImage({
  label,
  desc,
  tone = "charcoal",
  className,
  fill = false,
  showIcon = true,
}: {
  label: string;
  desc?: string;
  tone?: Tone;
  className?: string;
  fill?: boolean;
  showIcon?: boolean;
}) {
  const t = toneStyles[tone];
  return (
    <div
      className={clsx("relative overflow-hidden", fill ? "absolute inset-0" : "h-full w-full", className)}
      role="img"
      aria-label={`${label}${desc ? ` — ${desc}` : ""}`}
    >
      {/* base gradient layer */}
      <div className="absolute inset-0" style={{ backgroundImage: t.gradient }} />
      {/* fine grain texture overlay */}
      <div className="bg-noise pointer-events-none absolute inset-0 opacity-60" />
      {/* diagonal gold hairlines */}
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <div className="absolute -left-1/4 top-0 h-[200%] w-px rotate-[24deg] bg-gold/40" />
        <div className="absolute left-1/3 top-0 h-[200%] w-px rotate-[24deg] bg-gold/20" />
      </div>
      <div className={clsx("pointer-events-none absolute inset-3 rounded-sm ring-1", t.ring)} />
      <div className="relative flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
        {showIcon && <ImageIcon className={clsx("h-6 w-6 opacity-60", t.text)} strokeWidth={1.25} />}
        <p className={clsx("font-serif-display text-sm italic tracking-wide opacity-80 sm:text-base", t.text)}>
          {label}
        </p>
        {desc && (
          <p className={clsx("max-w-[22rem] text-[11px] uppercase tracking-[0.16em] opacity-50", t.text)}>
            {desc}
          </p>
        )}
      </div>
      <span className={clsx("absolute bottom-2 right-3 text-[9px] uppercase tracking-[0.2em] opacity-40", t.text)}>
        B&apos;chile
      </span>
    </div>
  );
}
