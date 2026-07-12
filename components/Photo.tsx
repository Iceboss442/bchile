import Image from "next/image";
import clsx from "clsx";
import PlaceholderImage from "./PlaceholderImage";

type Tone = "charcoal" | "burgundy" | "forest" | "gold" | "ivory";

export default function Photo({
  src,
  alt,
  tone = "charcoal",
  label,
  desc,
  className,
  fill = false,
  priority = false,
  sizes,
}: {
  src?: string;
  alt: string;
  tone?: Tone;
  label: string;
  desc?: string;
  className?: string;
  fill?: boolean;
  priority?: boolean;
  sizes?: string;
}) {
  if (!src) {
    return <PlaceholderImage tone={tone} label={label} desc={desc} className={className} fill={fill} />;
  }

  return (
    <div className={clsx("relative overflow-hidden", fill ? "absolute inset-0" : "h-full w-full", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes ?? "100vw"}
        priority={priority}
        className="object-cover"
      />
    </div>
  );
}
