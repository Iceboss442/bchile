"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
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
      <nav className="container-custom flex h-[4.5rem] items-center justify-between">
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold text-gold">
            <span className="font-serif-display text-base">B</span>
          </span>
          <span className="font-serif-display text-lg leading-none text-ivory sm:text-xl">
            B&apos;chile <span className="text-gold">Fashion World</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={clsx(
                "btn-focus relative text-sm uppercase tracking-[0.1em] transition-colors",
                pathname === link.href ? "text-gold" : "text-ivory/85 hover:text-gold"
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href={telLink()}
            className="btn-focus flex items-center gap-2 text-sm text-ivory/85 hover:text-gold"
          >
            <Phone className="h-4 w-4" />
            {siteConfig.phoneDisplay}
          </a>
          <Link
            href="/book-consultation"
            className="btn-focus rounded-sm bg-gold px-5 py-2.5 text-sm font-medium uppercase tracking-[0.1em] text-charcoal transition-colors hover:bg-gold-light"
          >
            Book Now
          </Link>
        </div>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className="btn-focus flex h-10 w-10 items-center justify-center text-ivory lg:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <div
        className={clsx(
          "grid overflow-hidden bg-charcoal transition-[grid-template-rows] duration-300 ease-in-out lg:hidden",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        )}
      >
        <div className="overflow-hidden">
          <div className="container-custom flex flex-col gap-1 pb-8 pt-2">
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
