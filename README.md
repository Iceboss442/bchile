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

## 4. Replacing Placeholder Images

**No external images are used** — every photo slot on the site is rendered by
`components/PlaceholderImage.tsx`, a styled gradient panel with a caption
describing exactly what photograph belongs there (e.g. *"Elegant Nigerian
model in a tailored gold-trimmed agbada, studio portrait"*). This keeps the
site fast, always-working, and clearly marks every photography gap.

**To swap in a real photo:**

1. Add your image to `public/images/...` (create the folder).
2. Find the relevant `<PlaceholderImage ... />` usage (search the page/component
   — the `label` prop text matches what you see on the live site) and replace
   it with Next.js's `<Image>`:

   ```tsx
   import Image from "next/image";

   <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm">
     <Image
       src="/images/hero-agbada.jpg"
       alt="Elegant Nigerian model in a tailored gold-trimmed agbada"
       fill
       className="object-cover"
       priority
     />
   </div>
   ```

3. Recommended shot list (also visible as captions on the live placeholders):
   hero full-bleed portrait, founder/workshop portraits, one photo per
   portfolio item (`lib/data.ts` → `portfolioItems`), one per service, and
   testimonial headshots. Aim for consistent, warm, editorial lighting.

You do **not** need to replace every image before launch — the placeholders
are designed to look intentional, not broken.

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
