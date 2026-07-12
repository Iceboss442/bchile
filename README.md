# B'chile Fashion World — Website

A premium, mobile-first marketing website for **B'chile Fashion World**, a custom
tailoring, fashion design, and alterations studio in Emene, Enugu East, Nigeria.

Built with **Next.js (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion**.

---

## 1. Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm run build   # production build
npm run start   # run the production build locally
npm run lint    # eslint
```

---

## 2. Project Structure

```
app/
  layout.tsx          Root layout — fonts, global metadata, Navbar/Footer/WhatsApp button
  page.tsx             Home
  about/                About Us
  services/             Services
  portfolio/             Portfolio & Gallery (filterable + lightbox)
  pricing/               Pricing
  book-consultation/     Booking form
  testimonials/          Testimonials
  contact/                Contact (map, form, details)
  blog/                   Journal / blog index
  sitemap.ts / robots.ts  SEO files

components/            Shared UI: Navbar, Footer, WhatsAppButton, Button,
                        PlaceholderImage, Reveal (scroll animation), forms, etc.

lib/
  site.ts               Business info (name, phone, address, hours, socials, WhatsApp helper)
  data.ts                Content: services, pricing, portfolio items, testimonials, FAQs, blog posts
```

To change any business detail (phone number, address, hours, social links), edit
**`lib/site.ts`** — it's used everywhere across the site.

To change service descriptions, prices, portfolio items, testimonials, or FAQs, edit
**`lib/data.ts`**.

---

## 3. Design System

| Token | Value | Use |
|---|---|---|
| `charcoal` | `#0f0f0f` | Primary dark background/text |
| `gold` | `#c9a227` | Primary accent, CTAs |
| `gold-light` | `#e2c565` | Hover / highlight gold |
| `ivory` | `#f8f5f0` | Primary light background |
| `cream` | `#f1ece1` | Secondary light background |
| `burgundy` | `#631d2c` | African-elegance accent |
| `forest` | `#17332a` | Secondary accent |

- **Headings:** Playfair Display (`font-serif-display`)
- **Body:** Inter (default `font-sans`)

All tokens are defined in `app/globals.css` under `@theme inline`, so they're
available as Tailwind utilities (`bg-charcoal`, `text-gold`, etc.) throughout
the project.

---

## 4. Photography

Every photo slot on the site is populated with a real, free-to-use photograph
sourced from [Pexels](https://www.pexels.com) (Pexels License — free for
commercial use, no attribution required). The full curated list, with a link
back to each photo's source page, lives in **`lib/photos.ts`**.

Rendering goes through **`components/Photo.tsx`**: pass it a `src` and it
renders a real `next/image`; omit `src` and it falls back to
`components/PlaceholderImage.tsx`, a styled gradient panel captioned with what
photo belongs there. This means any slot can be swapped to a placeholder (or
back) without touching page markup.

**To swap any photo for your own brand photography:**

1. Add your image to `public/images/...`, or use another hosted image URL.
2. Open `lib/photos.ts` and change that entry's value — every page that uses
   it updates automatically. For a local file: `heroAgbada: "/images/hero.jpg"`.
3. If you host images on a domain other than Pexels, add that hostname to
   `images.remotePatterns` in `next.config.ts`.

**Recommended replacements over time**, in priority order: the hero portrait,
the founder/workshop portraits on the About page, and the 8 portfolio items
in `lib/data.ts` → `portfolioItems` — real photos of your own finished
garments will convert far better here than any stock photo.

> **Note:** the photos were sourced via live web search and their URLs were
> verified to resolve at curation time, but this repo's build/dev environment
> had no outbound internet access, so the final on-page rendering couldn't be
> visually confirmed here. Do a quick visual pass after your first deploy (or
> in your own local `npm run dev`) to confirm everything loads as expected.

---

## 5. Connecting the Booking & Contact Forms

Both `components/BookingForm.tsx` and `components/ContactForm.tsx` work
**out of the box with zero configuration** — on submit, they compile the form
data into a pre-filled WhatsApp message and open a chat with the business
number (from `lib/site.ts`). This is deliberate: it's the fastest, most
reliable channel for a Nigerian audience and needs no backend.

**To also (or instead) receive submissions by email via Formspree:**

1. Create a form at [formspree.io](https://formspree.io) and copy its form ID.
2. Add it to `.env.local`:
   ```
   NEXT_PUBLIC_FORMSPREE_ID=your_form_id
   ```
3. Both forms automatically detect this variable and POST to Formspree
   instead of opening WhatsApp.

**To use Netlify Forms instead:** add `data-netlify="true"` and a hidden
`form-name` input to the `<form>` elements in `BookingForm.tsx` /
`ContactForm.tsx`, and follow the [Netlify Forms guide](https://docs.netlify.com/forms/setup/).

---

## 6. SEO

- Global metadata, Open Graph, and Twitter cards are set in `app/layout.tsx`.
- Each page sets its own `title`/`description`/canonical via an exported
  `metadata` object.
- `app/sitemap.ts` and `app/robots.ts` generate `/sitemap.xml` and
  `/robots.txt` automatically.
- `components/Schema.tsx` outputs `ClothingStore` (LocalBusiness) JSON-LD
  structured data — update the `geo` coordinates and `sameAs` links once real
  social profiles are live.

**Before launch:** update `siteConfig.url` in `lib/site.ts` to your real
production domain, and add a real Open Graph image at `public/og-image.jpg`
(1200×630).

---

## 7. Payments

The Pricing page notes that **Paystack** and **Flutterwave** integration is
coming soon. No payment code is wired up yet — when ready, this is best added
as a Paystack/Flutterwave "Payment Link" or Checkout integration on the
booking flow.

---

## 8. Deployment

### Vercel (recommended)

1. Push this repository to GitHub.
2. Import it at [vercel.com/new](https://vercel.com/new).
3. Framework preset: **Next.js** (auto-detected). No extra config needed.
4. Add `NEXT_PUBLIC_FORMSPREE_ID` under Project Settings → Environment
   Variables if you're using Formspree.
5. Deploy — Vercel builds and hosts automatically on every push.

### Netlify

1. Push to GitHub, then "Add new site → Import an existing project" in Netlify.
2. Build command: `npm run build`. Publish directory: handled automatically by
   the official Next.js Netlify plugin (installed by default when Netlify
   detects a Next.js app).
3. Add the same environment variable if using Formspree.

---

## 9. Tech Stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack)
- [React 19](https://react.dev)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/) for scroll reveals & transitions
- [Lucide React](https://lucide.dev) for icons
