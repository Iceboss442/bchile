import { siteConfig } from "@/lib/site";

export default function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ClothingStore",
    name: siteConfig.name,
    description: siteConfig.description,
    image: `${siteConfig.url}/og-image.jpg`,
    url: siteConfig.url,
    telephone: siteConfig.phoneIntl,
    email: siteConfig.email,
    priceRange: "₦₦",
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.line1,
      addressLocality: "Emene, Enugu East",
      addressRegion: siteConfig.address.state,
      addressCountry: "NG",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 6.4761,
      longitude: 7.5106,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:00",
        closes: "18:00",
      },
    ],
    sameAs: [siteConfig.social.instagram, siteConfig.social.facebook, siteConfig.social.tiktok],
    makesOffer: [
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Custom Fashion Design" },
        priceCurrency: "NGN",
        price: "15000",
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Professional Alterations" },
        priceCurrency: "NGN",
        price: "3000",
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Fashion Consultation" },
        priceCurrency: "NGN",
        price: "5000",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
