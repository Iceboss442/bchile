import Link from "next/link";
import clsx from "clsx";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "whatsapp";

const base =
  "btn-focus inline-flex items-center justify-center gap-2 rounded-sm px-7 py-3.5 text-sm font-medium uppercase tracking-[0.12em] transition-all duration-300";

const variants: Record<Variant, string> = {
  primary: "bg-gold text-charcoal hover:bg-gold-light shadow-lg shadow-gold/20 hover:shadow-gold/30",
  secondary:
    "border border-ivory/40 text-ivory hover:border-gold hover:text-gold",
  ghost: "border border-charcoal/20 text-charcoal hover:border-gold hover:text-gold-dark",
  whatsapp: "bg-[#25D366] text-white hover:bg-[#1ebe5a] shadow-lg shadow-[#25D366]/25",
};

export default function Button({
  href,
  children,
  variant = "primary",
  className,
  icon,
  onClick,
  type = "button",
  target,
}: {
  href?: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  icon?: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  target?: string;
}) {
  const classes = clsx(base, variants[variant], className);

  if (href) {
    return (
      <Link href={href} className={classes} target={target} rel={target ? "noopener noreferrer" : undefined}>
        {children}
        {icon}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
      {icon}
    </button>
  );
}
