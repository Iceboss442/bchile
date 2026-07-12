import clsx from "clsx";

export default function SectionHeading({
  eyebrow,
  title,
  desc,
  align = "center",
  dark = false,
}: {
  eyebrow?: string;
  title: string;
  desc?: string;
  align?: "center" | "left";
  dark?: boolean;
}) {
  return (
    <div className={clsx("max-w-2xl", align === "center" ? "mx-auto text-center" : "text-left")}>
      {eyebrow && (
        <p
          className={clsx(
            "mb-3 text-xs font-semibold uppercase tracking-[0.28em]",
            dark ? "text-gold" : "text-gold-dark"
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={clsx(
          "font-serif-display text-3xl leading-tight sm:text-4xl md:text-[2.75rem]",
          dark ? "text-ivory" : "text-charcoal"
        )}
      >
        {title}
      </h2>
      {desc && (
        <p className={clsx("mt-4 text-base leading-relaxed sm:text-lg", dark ? "text-warmgray-light" : "text-warmgray")}>
          {desc}
        </p>
      )}
    </div>
  );
}
