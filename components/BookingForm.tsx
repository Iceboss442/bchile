"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, MessageCircle, Paperclip, Send } from "lucide-react";
import Button from "./Button";
import { services } from "@/lib/data";
import { siteConfig } from "@/lib/site";

/**
 * Submission strategy:
 * 1. If NEXT_PUBLIC_FORMSPREE_ID is set, the form POSTs to Formspree (or swap
 *    the action below for a Netlify Forms `data-netlify="true"` form).
 * 2. Otherwise (default), the booking details are compiled into a WhatsApp
 *    message and opened in a new tab — a zero-config option that works
 *    immediately for a Nigerian audience already living on WhatsApp.
 * See README.md "Connecting the Booking Form" for full instructions.
 */
const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;

export default function BookingForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [fileNames, setFileNames] = useState<string[]>([]);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const form = e.currentTarget;
    const data = new FormData(form);

    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const service = String(data.get("service") || "");
    const date = String(data.get("date") || "");
    const message = String(data.get("message") || "").trim();
    const email = String(data.get("email") || "").trim();

    if (!name || !phone || !service) {
      setError("Please fill in your name, phone number, and the service you need.");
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
        if (!res.ok) throw new Error("Submission failed");
        setSubmitted(true);
      } catch {
        setError("Something went wrong submitting the form. Please try WhatsApp instead.");
      } finally {
        setSubmitting(false);
      }
      return;
    }

    const waText = [
      `New Consultation Request — ${siteConfig.name}`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      email ? `Email: ${email}` : null,
      `Service: ${service}`,
      date ? `Preferred Date/Time: ${date}` : null,
      message ? `Details: ${message}` : null,
      fileNames.length ? `Inspiration images to follow: ${fileNames.join(", ")}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(waText)}`, "_blank");
    setSubmitting(false);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="card-elevated flex flex-col items-center gap-4 rounded-sm p-10 text-center">
        <CheckCircle2 className="h-12 w-12 text-gold-dark" />
        <h3 className="font-serif-display text-2xl text-charcoal">Thank You!</h3>
        <p className="max-w-sm text-warmgray">
          {FORMSPREE_ID
            ? "Your consultation request has been received. Our team will reach out within 24 hours to confirm your appointment."
            : "We've opened WhatsApp with your request pre-filled — just hit send and our team will confirm your appointment shortly."}
        </p>
        <Button variant="ghost" onClick={() => setSubmitted(false)}>
          Submit Another Request
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card-elevated space-y-6 rounded-sm p-6 sm:p-10" noValidate>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Full Name" name="name" required placeholder="e.g. Ngozi Adiele" />
        <Field label="Phone Number (WhatsApp preferred)" name="phone" required placeholder="0803 XXX XXXX" type="tel" />
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Email Address" name="email" placeholder="you@example.com" type="email" />
        <Field label="Preferred Date / Time" name="date" placeholder="e.g. Sat 18 July, 11:00 AM" />
      </div>

      <div>
        <label htmlFor="service" className="mb-2 block text-xs font-semibold uppercase tracking-[0.1em] text-charcoal">
          Service Needed <span className="text-gold-dark">*</span>
        </label>
        <select
          id="service"
          name="service"
          required
          defaultValue=""
          className="btn-focus w-full rounded-sm border border-charcoal/15 bg-white px-4 py-3 text-sm text-charcoal outline-none focus:border-gold"
        >
          <option value="" disabled>
            Select a service
          </option>
          {services.map((s) => (
            <option key={s.slug} value={s.title}>
              {s.title}
            </option>
          ))}
          <option value="Not Sure Yet">Not sure yet — need advice</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-xs font-semibold uppercase tracking-[0.1em] text-charcoal">
          Tell Us What You Have In Mind
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Describe the garment, occasion, fabric preferences, or any inspiration you have..."
          className="btn-focus w-full resize-none rounded-sm border border-charcoal/15 bg-white px-4 py-3 text-sm text-charcoal outline-none focus:border-gold"
        />
      </div>

      <div>
        <label htmlFor="images" className="mb-2 block text-xs font-semibold uppercase tracking-[0.1em] text-charcoal">
          Upload Inspiration Images (Optional)
        </label>
        <label
          htmlFor="images"
          className="btn-focus flex cursor-pointer items-center gap-3 rounded-sm border border-dashed border-charcoal/25 px-4 py-4 text-sm text-warmgray hover:border-gold"
        >
          <Paperclip className="h-4 w-4 shrink-0 text-gold-dark" />
          {fileNames.length ? fileNames.join(", ") : "Click to attach reference photos (JPG, PNG)"}
        </label>
        <input
          id="images"
          name="images"
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => setFileNames(Array.from(e.target.files ?? []).map((f) => f.name))}
        />
        {!FORMSPREE_ID && fileNames.length > 0 && (
          <p className="mt-2 text-xs text-warmgray">
            We&apos;ll note your file names in the WhatsApp message — please attach the actual images once
            the chat opens.
          </p>
        )}
      </div>

      {error && <p className="text-sm text-burgundy">{error}</p>}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <Button type="submit" className="sm:flex-1" icon={<Send className="h-4 w-4" />}>
          {submitting ? "Sending..." : "Send Booking Request"}
        </Button>
        <a
          href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
            "Hello B'chile Fashion World! I'd like to book a consultation."
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-focus inline-flex items-center justify-center gap-2 rounded-sm bg-[#25D366] px-7 py-3.5 text-sm font-medium uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#1ebe5a] sm:flex-1"
        >
          <MessageCircle className="h-4 w-4" /> Chat on WhatsApp Instead
        </a>
      </div>
      <p className="text-center text-xs text-warmgray">
        We typically respond within a few hours during business hours (Mon–Sat, 9AM–6PM).
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  required,
  placeholder,
  type = "text",
}: {
  label: string;
  name: string;
  required?: boolean;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-xs font-semibold uppercase tracking-[0.1em] text-charcoal">
        {label} {required && <span className="text-gold-dark">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="btn-focus w-full rounded-sm border border-charcoal/15 bg-white px-4 py-3 text-sm text-charcoal outline-none focus:border-gold"
      />
    </div>
  );
}
