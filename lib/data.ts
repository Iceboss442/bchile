import { photos } from "./photos";

export type ImgSpec = {
  label: string;
  desc: string;
  tone: "charcoal" | "burgundy" | "forest" | "gold" | "ivory";
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/pricing", label: "Pricing" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/blog", label: "Journal" },
  { href: "/contact", label: "Contact" },
];

export const services = [
  {
    slug: "custom-design",
    title: "Custom Design",
    from: "₦15,000",
    icon: "Scissors",
    summary:
      "From first sketch to finished garment: bespoke pieces built entirely around your body, your taste, and your occasion.",
    description:
      "Our signature service. You bring the inspiration, whether that's a fabric, a photo, or a feeling, and our design team takes it from concept sketch through pattern-drafting, cutting, and hand-finishing to a garment made only for you. Every custom piece includes a full consultation, fabric sourcing guidance, and a minimum of two fittings to guarantee a flawless result.",
    features: [
      "One-on-one design consultation",
      "Fabric sourcing & recommendation",
      "Hand-drafted, made-to-measure pattern",
      "Two or more fittings before delivery",
      "Finishing touches: lining, beading, embroidery on request",
    ],
    bestFor: "Weddings, traditional ceremonies, corporate wardrobes, red-carpet & statement pieces",
  },
  {
    slug: "alterations",
    title: "Professional Alterations",
    from: "₦3,000",
    icon: "Ruler",
    summary:
      "Give a beloved garment new life: precise resizing, repairs, and restyling with an invisible, couture-level finish.",
    description:
      "Whether it's a suit that needs to sit sharper through the shoulders, a gown that has to skim the waist just right, or a family heirloom that needs restoring, our alterations team treats every piece with the same care as a brand-new commission. We specialise in structural alterations, not just hemming, including resizing, re-cutting, and rebuilding.",
    features: [
      "Resizing (take in / let out)",
      "Hemming, tapering & sleeve adjustment",
      "Zipper, lining & structural repair",
      "Restyling of dated garments",
      "Same-week turnaround available",
    ],
    bestFor: "Wedding parties, weight-change wardrobes, inherited garments, ready-to-wear that needs a tailored fit",
  },
  {
    slug: "consultation",
    title: "Fashion Consultation & Style Advice",
    from: "₦5,000/hr",
    icon: "Sparkles",
    summary:
      "Sit down with our stylists to plan a wardrobe, an event look, or a full style direction, tailored strictly to you.",
    description:
      "Not sure where to start? Our consultation sessions are a relaxed, one-on-one working session with a senior stylist covering silhouette, colour, fabric, and occasion planning. Perfect before a big event, a new season, or simply a wardrobe reset. Every session ends with a clear style brief you can bring straight into a custom order.",
    features: [
      "Personal colour & silhouette analysis",
      "Occasion & event styling plans",
      "Fabric & trend guidance",
      "Wardrobe audit (optional add-on)",
      "Written style brief to take away",
    ],
    bestFor: "Brides & grooms, corporate executives, first-time custom clients, special-occasion dressing",
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Consult",
    desc: "We start with a conversation: your vision, your body, your budget, your occasion. In person or via WhatsApp.",
  },
  {
    step: "02",
    title: "Design",
    desc: "Our team drafts your pattern, sources fabric, and finalises a design brief you approve before a single cut is made.",
  },
  {
    step: "03",
    title: "Fitting",
    desc: "You return for one or more precision fittings, ensuring every seam sits exactly where it should.",
  },
  {
    step: "04",
    title: "Delivery",
    desc: "Your finished garment is pressed, packaged, and ready, with styling notes on how to wear and care for it.",
  },
];

export const values = [
  {
    title: "Precision",
    desc: "Every measurement is taken twice. Every seam is checked by hand. We do not compromise on fit.",
  },
  {
    title: "Creativity",
    desc: "We blend traditional Nigerian craftsmanship with modern silhouettes to create looks you won't find off a rack.",
  },
  {
    title: "Quality",
    desc: "From fabric sourcing to final press, we use techniques built to make your garment last for years, not seasons.",
  },
  {
    title: "Client Satisfaction",
    desc: "We are not finished until you love the way you look and feel in what we've made; that's our only real deadline.",
  },
];

export const portfolioCategories = [
  "All",
  "Traditional",
  "Corporate",
  "Casual",
  "Bridal",
  "Alterations",
] as const;

export type PortfolioCategory = (typeof portfolioCategories)[number];

export const portfolioItems: {
  id: number;
  title: string;
  category: Exclude<PortfolioCategory, "All">;
  fabric: string;
  client: string;
  desc: string;
  tone: ImgSpec["tone"];
  photo: string;
}[] = [
  {
    id: 1,
    title: "Emerald Agbada Ensemble",
    category: "Traditional",
    fabric: "Hand-embroidered Aso-Oke, silk lining",
    client: "Groom's traditional wedding look",
    desc: "A three-piece agbada with gold thread embroidery, tailored for a traditional Igbo wedding ceremony.",
    tone: "forest",
    photo: photos.portfolioTraditionalAgbada,
  },
  {
    id: 2,
    title: "Boardroom Charcoal Suit",
    category: "Corporate",
    fabric: "Italian wool blend",
    client: "Corporate executive, Enugu",
    desc: "A sharply structured two-piece suit with a soft shoulder and tapered trouser for an executive client.",
    tone: "charcoal",
    photo: photos.portfolioCorporateSuit,
  },
  {
    id: 3,
    title: "Ivory Lace Bridal Gown",
    category: "Bridal",
    fabric: "French lace, hand-beaded bodice",
    client: "Bride, white wedding",
    desc: "A fitted bridal gown with a hand-beaded bodice and cathedral train, built over three fittings.",
    tone: "gold",
    photo: photos.portfolioBridalGown,
  },
  {
    id: 4,
    title: "Weekend Ankara Set",
    category: "Casual",
    fabric: "Premium Ankara wax print",
    client: "Personal styling client",
    desc: "A relaxed co-ord set in bold Ankara print, designed for effortless weekend elegance.",
    tone: "burgundy",
    photo: photos.portfolioAnkaraCasual,
  },
  {
    id: 5,
    title: "Senator Wear Restyle",
    category: "Alterations",
    fabric: "Cotton-linen blend",
    client: "Before & after resizing",
    desc: "A dated senator outfit re-cut and resized into a modern, closer-fitting silhouette.",
    tone: "charcoal",
    photo: photos.portfolioSenatorAlterations,
  },
  {
    id: 6,
    title: "Burgundy Aso-Ebi Gown",
    category: "Traditional",
    fabric: "George fabric, coral bead trim",
    client: "Wedding guest, Aso-Ebi",
    desc: "A form-fitting Aso-Ebi gown in deep burgundy George fabric with hand-set coral bead trim.",
    tone: "burgundy",
    photo: photos.portfolioBurgundyAsoEbi,
  },
  {
    id: 7,
    title: "Ivory Corporate Blouse Set",
    category: "Corporate",
    fabric: "Silk crepe",
    client: "Business consultant",
    desc: "A tailored blouse and trouser set in ivory silk crepe, made for a client-facing corporate role.",
    tone: "ivory",
    photo: photos.portfolioCorporateBlouse,
  },
  {
    id: 8,
    title: "Bridal Party Alterations",
    category: "Alterations",
    fabric: "Chiffon & satin blends",
    client: "Bridesmaid party, 6 gowns",
    desc: "Resizing and hemming for a full bridal party to guarantee a uniform, flattering fit for every gown.",
    tone: "gold",
    photo: photos.portfolioBridalParty,
  },
];

export const pricing = [
  {
    name: "Alterations",
    price: "From ₦3,000",
    note: "Priced per garment, based on complexity",
    features: [
      "Hemming & length adjustment",
      "Take in / let out seams",
      "Zipper & lining repair",
      "Sleeve & shoulder adjustment",
      "Same-week turnaround available",
    ],
    cta: "Book an Alteration",
    highlight: false,
  },
  {
    name: "Custom Design",
    price: "From ₦15,000",
    note: "Final price depends on fabric, complexity & embellishment",
    features: [
      "Full design consultation",
      "Made-to-measure pattern",
      "Fabric sourcing guidance",
      "Two+ fittings included",
      "Finishing & pressing",
    ],
    cta: "Start a Custom Order",
    highlight: true,
  },
  {
    name: "Style Consultation",
    price: "₦5,000 / hour",
    note: "Booked in one-hour sessions",
    features: [
      "Colour & silhouette analysis",
      "Occasion styling plan",
      "Fabric & trend guidance",
      "Written style brief",
      "Applies toward a custom order",
    ],
    cta: "Book a Consultation",
    highlight: false,
  },
];

export const packages = [
  {
    name: "The Signature Bride",
    price: "Custom Quote",
    desc: "Consultation, gown design, up to three fittings, and one complimentary alteration session for your big day.",
  },
  {
    name: "Corporate Wardrobe Refresh",
    price: "From ₦45,000",
    desc: "Style consultation plus two custom corporate pieces, priced as a bundle at a discount to individual orders.",
  },
  {
    name: "Consult + Design Discount",
    price: "10% Off Design",
    desc: "Book a paid style consultation and receive 10% off your following custom design order within 30 days.",
  },
];

export const testimonials = [
  {
    name: "Chiamaka Eze",
    location: "Independence Layout, Enugu",
    rating: 5,
    text: "B'chile made my traditional wedding attire and I still get compliments months later. The embroidery, the fit, everything was beyond what I imagined. They listened to every detail I wanted.",
    tag: "Traditional Wedding Attire",
    photo: photos.testimonialWoman1,
  },
  {
    name: "Obinna Okafor",
    location: "Trans-Ekulu, Enugu",
    rating: 5,
    text: "I needed three suits altered before a work trip and they turned it around in four days with a perfect finish. You genuinely cannot tell they were altered; that's the mark of real skill.",
    tag: "Corporate Alterations",
    photo: photos.testimonialMan1,
  },
  {
    name: "Ngozi Adiele",
    location: "Emene, Enugu",
    rating: 5,
    text: "The consultation alone was worth it. They helped me figure out silhouettes that actually suit my body instead of just what's trending, then built my Aso-Ebi around that. Flawless fit.",
    tag: "Style Consultation + Aso-Ebi",
    photo: photos.testimonialWoman2,
  },
  {
    name: "Kelechi Nwafor",
    location: "New Haven, Enugu",
    rating: 5,
    text: "My agbada for my brother's wedding was a masterpiece. Precise, richly detailed, and delivered exactly when promised. B'chile is the definition of premium tailoring in Enugu.",
    tag: "Custom Agbada",
    photo: photos.testimonialMan2,
  },
  {
    name: "Amarachi Umeh",
    location: "GRA, Enugu",
    rating: 5,
    text: "My wedding gown was restructured from a dress I already owned into something that felt entirely new and made for me. The team's attention to detail on the beadwork was incredible.",
    tag: "Bridal Restyle",
    photo: photos.testimonialWoman3,
  },
  {
    name: "Ifeanyi Chukwu",
    location: "Enugu Metro",
    rating: 5,
    text: "Booked a same-day consultation via WhatsApp and had my measurements taken within the hour. Professional from the first message to final delivery. Highly recommend for busy clients.",
    tag: "Custom Design",
    photo: photos.testimonialMan3,
  },
];

export const faqs = [
  {
    q: "How far in advance should I book for a wedding or big event?",
    a: "We recommend booking custom pieces at least 4–6 weeks before your event to allow time for fittings and finishing. For alterations, 1–2 weeks is usually enough, though we do offer expedited turnaround where possible.",
  },
  {
    q: "Do I need to bring my own fabric?",
    a: "Not necessarily. You're welcome to bring your own fabric, or our team can source premium fabric on your behalf based on your design brief and budget during your consultation.",
  },
  {
    q: "How many fittings are included in a custom order?",
    a: "Every custom design includes a minimum of two fittings to guarantee an exact fit. Complex bridal or occasion wear may include an additional fitting at no extra charge.",
  },
  {
    q: "Can I book a consultation if I'm outside Enugu?",
    a: "Yes. We regularly work with clients across Nigeria via WhatsApp consultations, with measurements taken remotely or during a scheduled visit. Contact us to discuss the best approach for you.",
  },
  {
    q: "Do you offer payment plans for custom orders?",
    a: "Yes, most custom orders are split into a deposit to begin work and a balance due at collection. We'll confirm the exact structure during your consultation.",
  },
];

export const blogPosts = [
  {
    slug: "how-to-choose-fabric-for-traditional-wear",
    title: "How to Choose the Right Fabric for Your Traditional Wear",
    excerpt:
      "From Aso-Oke to George to Ankara: a practical guide to picking fabric that suits your occasion, budget, and the Enugu climate.",
    date: "2026-06-02",
    category: "Style Guide",
    tone: "gold" as const,
    photo: photos.blogFabricFlatlay,
  },
  {
    slug: "signs-your-suit-needs-alteration",
    title: "5 Signs Your Suit Needs an Alteration (Not a Replacement)",
    excerpt:
      "Before you buy new, learn to spot the fixable fit issues that a skilled tailor can correct in days, not weeks.",
    date: "2026-05-18",
    category: "Alterations",
    tone: "charcoal" as const,
    photo: photos.blogAlterations,
  },
  {
    slug: "planning-your-bridal-fitting-timeline",
    title: "Planning Your Bridal Fitting Timeline: A Month-by-Month Guide",
    excerpt:
      "A practical countdown from booking your designer to your final fitting, so your wedding-day fit is nothing short of perfect.",
    date: "2026-04-27",
    category: "Bridal",
    tone: "burgundy" as const,
    photo: photos.blogBridalTimeline,
  },
];
