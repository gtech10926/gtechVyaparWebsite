/*
 * GtechVyapar website packages: the single source of truth.
 * Edit names, features, comparison rows, maintenance terms and contact details here.
 * The packages page (/packages/) and the homepage "Our Packages" section render from this file.
 * Prices are one-time build fees in INR; maintenance fees are per period after each package's free months.
 */
window.GTECH_PACKAGES = {
  contact: {
    // WhatsApp number with country code, digits only, e.g. "919876543210".
    // While empty, WhatsApp buttons fall back to an email with the same message.
    whatsapp: "",
    email: "hello@gtechvyapar.in",
    enquiryUrl: "/#contact",
    brand: "GtechVyapar"
  },


  // Offer shown on the one-time website price (not on maintenance). The price charged stays "price";
  // a crossed-out "was" price is shown so that "price" is this percent off it.
  // Set percent to 0 (or delete this block) to hide the offer.
  offer: {
    label: "New Year offer",
    percent: 50
  },

  // Shown in red on every package card (packages page and homepage).
  notIncluded: ["Domain not included", "Hosting not included"],

  maintenance: {
    period: "month", // "month" or "year": updates all maintenance wording
    currency: "₹",
    included: [
      "Bug fixes related to delivered features",
      "Security and dependency updates",
      "Basic technical support",
      "Website availability checks",
      "Routine backups, where supported"
    ],
    notIncluded: [
      "New features",
      "Major redesigns",
      "Additional pages",
      "New integrations",
      "Large content changes",
      "Third-party subscription charges"
    ],
    chargedSeparately: [
      "Hosting",
      "Domain renewal (yearly)",
      "Business email",
      "SMS / email / payment providers (billed by the provider)"
    ],
    billingNote: "Domain, hosting and third-party services (SMS / email providers) are billed separately unless agreed otherwise.",
    closingNote: "Work outside maintenance (new features, pages, integrations or redesigns) is quoted separately before we start."
  },

  packages: [
    {
      id: "starter",
      code: "Package A",
      name: "Basic Website",
      short: "Basic",
      price: 7999,
      audience: "Affordable entry package for individuals and small businesses",
      ribbon: "Affordable entry",
      featured: false,
      everythingIn: "",
      features: [
        "Up to 5 sections/pages",
        "Mobile responsive design",
        "About and Services",
        "Gallery",
        "Contact form",
        "WhatsApp button",
        "Social media links",
        "Basic SEO"
      ],
      highlights: ["Up to 5 sections/pages", "Gallery & contact form", "WhatsApp & social links", "Basic SEO"],
      freeMonths: 1,
      maintenanceFee: 799
    },
    {
      id: "professional",
      code: "Package B",
      name: "Professional Website",
      short: "Professional",
      price: 19999,
      audience: "For growing businesses and professionals",
      ribbon: "Most popular",
      featured: true,
      everythingIn: "Basic",
      features: [
        "Up to 10 pages",
        "Premium custom design",
        "Advanced portfolio/gallery",
        "Services and pricing",
        "Booking/enquiry form",
        "Testimonials",
        "Instagram integration",
        "SEO optimisation"
      ],
      highlights: ["Up to 10 pages", "Premium custom design", "Booking/enquiry form", "Instagram integration & SEO"],
      freeMonths: 3,
      maintenanceFee: 1999
    },
    {
      id: "business",
      code: "Package C",
      name: "Business Pro",
      short: "Business Pro",
      price: 49999,
      pricePlus: true, // shows "₹49,999+": final price depends on the features chosen
      priceNote: "Final price depends on the features you need",
      audience: "For businesses needing complete digital management",
      ribbon: "",
      featured: false,
      everythingIn: "Professional",
      features: [
        "Admin dashboard",
        "Backend and database",
        "Customer management",
        "Booking management",
        "Available/booked dates",
        "User authentication",
        "Reports and analytics"
      ],
      highlights: ["Admin dashboard", "Customer & booking management", "User authentication", "Reports & analytics"],
      freeMonths: 3,
      maintenanceFee: 4999
    }
  ],

  // Comparison table. Values are in package order: true = included, false = not included, text = shown as-is.
  // The price row and the two maintenance rows are added automatically from the package data above.
  comparison: [
    { feature: "Pages", values: ["Up to 5", "Up to 10", "Up to 10"] },
    { feature: "Design", values: ["Mobile responsive", "Premium custom", "Premium custom"] },
    { feature: "About & Services", values: [true, true, true] },
    { feature: "Gallery", values: ["Standard", "Advanced portfolio", "Advanced portfolio"] },
    { feature: "Form", values: ["Contact form", "Booking / enquiry", "Booking / enquiry"] },
    { feature: "WhatsApp button & social links", values: [true, true, true] },
    { feature: "SEO", values: ["Basic", "Optimised", "Optimised"] },
    { feature: "Services & pricing", values: [false, true, true] },
    { feature: "Testimonials", values: [false, true, true] },
    { feature: "Instagram integration", values: [false, true, true] },
    { feature: "Admin dashboard", values: [false, false, true] },
    { feature: "Backend & database", values: [false, false, true] },
    { feature: "Customer management", values: [false, false, true] },
    { feature: "Booking management", values: [false, false, true] },
    { feature: "Available / booked dates", values: [false, false, true] },
    { feature: "User authentication", values: [false, false, true] },
    { feature: "Reports & analytics", values: [false, false, true] }
  ],
  comparisonFootnote: "Domain, hosting and third-party services are billed separately unless agreed otherwise."
};
