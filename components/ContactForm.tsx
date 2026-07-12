"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";
import Button from "./Button";
import { siteConfig } from "@/lib/site";

const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!name || !message) {
      setError("Please share your name and a short message.");
      return;
    }

    setSubmitting(true);

    if (FORMSPREE_ID) {
      try {
        const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: data,
        });
        if (!res.ok) throw new Error();
        setSubmitted(true);
      } catch {
        setError("Something went wrong. Please try WhatsApp or call us directly.");
      } finally {
        setSubmitting(false);
      }
      return;
    }

    const phone = String(data.get("phone") || "");
    const email = String(data.get("email") || "");
    const waText = [
      `Website Contact — ${siteConfig.name}`,
      `Name: ${name}`,
      phone ? `Phone: ${phone}` : null,
      email ? `Email: ${email}` : null,
      `Message: ${message}`,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(waText)}`, "_blank");
    setSubmitting(false);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-sm border border-gold/30 bg-ivory p-8 text-center">
        <CheckCircle2 className="h-10 w-10 text-gold-dark" />
        <h3 className="font-serif-display text-xl text-charcoal">Message Sent</h3>
        <p className="max-w-sm text-sm text-warmgray">
          Thank you for reaching out — we&apos;ll get back to you shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="mb-2 block text-xs font-semibold uppercase tracking-[0.1em] text-charcoal">
            Name *
          </label>
          <input
            id="c-name"
            name="name"
            required
            className="btn-focus w-full rounded-sm border border-charcoal/15 bg-white px-4 py-3 text-sm outline-none focus:border-gold"
          />
        </div>
        <div>
          <label htmlFor="c-phone" className="mb-2 block text-xs font-semibold uppercase tracking-[0.1em] text-charcoal">
            Phone
          </label>
          <input
            id="c-phone"
            name="phone"
            type="tel"
            className="btn-focus w-full rounded-sm border border-charcoal/15 bg-white px-4 py-3 text-sm outline-none focus:border-gold"
          />
        </div>
      </div>
      <div>
        <label htmlFor="c-email" className="mb-2 block text-xs font-semibold uppercase tracking-[0.1em] text-charcoal">
          Email
        </label>
        <input
          id="c-email"
          name="email"
          type="email"
          className="btn-focus w-full rounded-sm border border-charcoal/15 bg-white px-4 py-3 text-sm outline-none focus:border-gold"
        />
      </div>
      <div>
        <label htmlFor="c-message" className="mb-2 block text-xs font-semibold uppercase tracking-[0.1em] text-charcoal">
          Message *
        </label>
        <textarea
          id="c-message"
          name="message"
          rows={5}
          required
          className="btn-focus w-full resize-none rounded-sm border border-charcoal/15 bg-white px-4 py-3 text-sm outline-none focus:border-gold"
        />
      </div>
      {error && <p className="text-sm text-burgundy">{error}</p>}
      <Button type="submit" className="w-full sm:w-auto" icon={<Send className="h-4 w-4" />}>
        {submitting ? "Sending..." : "Send Message"}
      </Button>
    </form>
  );
}
