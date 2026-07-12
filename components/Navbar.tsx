"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, Phone, Instagram, Facebook, ArrowRight } from "lucide-react";
import clsx from "clsx";
import { navLinks } from "@/lib/data";
import { siteConfig, telLink } from "@/lib/site";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-40 transition-all duration-300",
        scrolled || open
          ? "bg-charcoal/95 backdrop-blur-md shadow-lg shadow-black/10"
          : "bg-gradient-to-b from-charcoal/70 to-transparent"
      )}
    >
      {/* Utility bar — hours, phone, socials. Collapses on scroll to keep the sticky header lean. */}
      <div
        className={clsx(
          "hidden grid-rows-[0fr] overflow-hidden border-b border-gold/10 transition-[grid-template-rows] duration-300 ease-in-out xl:grid",
          scrolled ? "grid-rows-[0fr] border-transparent" : "grid-rows-[1fr]"
        )}
      >
        <div className="overflow-hidden">
          <div className="container-custom flex h-9 items-center justify-between text-xs text-warmgray-light">
            <span className="tracking-[0.06em]">
              {siteConfig.hours[0].days} · {siteConfig.hours[0].time}
            </span>
            <div className="flex items-center gap-5">
              <a href={telLink()} className="btn-focus flex items-center gap-1.5 tracking-[0.04em] hover:text-gold">
                <Phone className="h-3.5 w-3.5" />
                {siteConfig.phoneDisplay}
              </a>
              <span className="h-3 w-px bg-ivory/15" />
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Instagram"
                className="btn-focus hover:text-gold"
              >
                <Instagram className="h-3.5 w-3.5" />
              </a>
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Facebook"
                className="btn-focus hover:text-gold"
              >
                <Facebook className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <nav className="container-custom flex h-20 items-center justify-between gap-6 xl:h-[4.75rem]">
        <Link href="/" className="group flex shrink-0 items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold text-gold transition-colors group-hover:bg-gold group-hover:text-charcoal">
            <span className="font-serif-display text-base">B</span>
          </span>
          <span className="font-serif-display text-lg leading-none whitespace-nowrap text-ivory sm:text-xl">
            B&apos;chile <span className="text-gold">Fashion World</span>
          </span>
        </Link>

        <div className="hidden items-center gap-5 xl:flex 2xl:gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={clsx(
                "btn-focus group/link relative py-2 text-[13px] font-medium uppercase tracking-[0.08em] transition-colors whitespace-nowrap",
                pathname === link.href ? "text-gold" : "text-ivory/85 hover:text-gold"
              )}
            >
              {link.label}
              <span
                className={clsx(
                  "absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover/link:scale-x-100",
                  pathname === link.href && "scale-x-100"
                )}
              />
            </Link>
          ))}
        </div>

        <div className="hidden shrink-0 items-center xl:flex">
          <Link
            href="/book-consultation"
            className="btn-focus group/cta inline-flex items-center gap-2 rounded-sm bg-gold px-6 py-3 text-[13px] font-medium uppercase tracking-[0.1em] text-charcoal transition-colors hover:bg-gold-light"
          >
            Book Now
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/cta:translate-x-0.5" />
          </Link>
        </div>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className="btn-focus flex h-10 w-10 items-center justify-center text-ivory xl:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <div
        className={clsx(
          "grid overflow-hidden bg-charcoal transition-[grid-template-rows] duration-300 ease-in-out xl:hidden",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        )}
      >
        <div className="overflow-hidden">
          <div className="container-custom flex max-h-[calc(100vh-5rem)] flex-col gap-1 overflow-y-auto pb-8 pt-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={clsx(
                  "border-b border-ivory/10 py-3.5 text-base uppercase tracking-[0.08em]",
                  pathname === link.href ? "text-gold" : "text-ivory/90"
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-5 flex flex-col gap-3">
              <a href={telLink()} className="flex items-center gap-2 text-ivory/85">
                <Phone className="h-4 w-4" /> {siteConfig.phoneDisplay}
              </a>
              <Link
                href="/book-consultation"
                className="rounded-sm bg-gold px-5 py-3 text-center text-sm font-medium uppercase tracking-[0.1em] text-charcoal"
              >
                Book Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
