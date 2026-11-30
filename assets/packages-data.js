/*
 * G-Tech website packages: the single source of truth.
 * Edit names, features, comparison rows, maintenance terms and contact details here.
 * The packages page (/packages/) and the homepage "Our Packages" section render from this file.
 * Do not add package prices here; only maintenance fees are shown on the site.
 */
window.GTECH_PACKAGES = {
  contact: {
    // WhatsApp number with country code, digits only, e.g. "919876543210".
    // While empty, WhatsApp buttons fall back to an email with the same message.
    whatsapp: "",
    email: "gtech10926@gmail.com",
    enquiryUrl: "/#contact",
    brand: "G-Tech"
  },


  maintenance: {
    freeMonths: 3,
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
      name: "Starter Website",
      short: "Starter",
      audience: "For individuals and small businesses",
      ribbon: "",
      featured: false,
      everythingIn: "",
      features: [
        "Up to 5 website pages",
        "Premium responsive design",
        "Home, About, Services, Gallery and Contact",
        "WhatsApp integration",
        "Contact / enquiry form",
        "Social media integration",
        "Google Maps integration",
        "Basic SEO setup",
        "Mobile, tablet and desktop support"
      ],
      highlights: ["Up to 5 pages", "WhatsApp & Google Maps", "Contact / enquiry form", "Basic SEO setup"],
      maintenanceFee: 999
    },
    {
      id: "professional",
      code: "Package B",
      name: "Professional Website",
      short: "Professional",
      audience: "For growing businesses and professionals",
      ribbon: "Most popular",
      featured: true,
      everythingIn: "Starter",
      features: [
        "Up to 10 pages",
        "Premium custom UI/UX",
        "Advanced portfolio and gallery",
        "Service categories and pricing",
        "Booking / enquiry functionality",
        "Testimonials and reviews section",
        "Blog or updates section",
        "Advanced SEO setup",
        "Performance optimisation",
        "Content management options"
      ],
      highlights: ["Up to 10 pages", "Custom UI/UX & advanced gallery", "Booking / enquiry functionality", "Advanced SEO setup"],
      maintenanceFee: 2999
    },
    {
      id: "business",
      code: "Package C",
      name: "Business Pro",
      short: "Business Pro",
      audience: "For businesses needing complete digital management",
      ribbon: "Advanced solution",
      featured: false,
      everythingIn: "Professional",
      features: [
        "Custom admin dashboard",
        "Backend and database integration",
        "Customer management",
        "Advanced appointment / booking system",
        "Available and booked date management",
        "Service and pricing management",
        "Booking and enquiry tracking",
        "User authentication",
        "Email notifications",
        "Custom business workflows",
        "Reports and analytics dashboard"
      ],
      highlights: ["Custom admin dashboard", "Live booking calendar", "Customer management", "Reports & analytics"],
      maintenanceFee: 4999
    }
  ],

  // Comparison table. Values are in package order: true = included, false = not included, text = shown as-is.
  // The two maintenance rows are added automatically from the package data above.
  comparison: [
    { feature: "Pages", values: ["Up to 5", "Up to 10", "Unlimited*"] },
    { feature: "Premium responsive design", values: [true, true, true] },
    { feature: "WhatsApp, Maps & social integration", values: [true, true, true] },
    { feature: "Contact / enquiry form", values: [true, true, true] },
    { feature: "SEO setup", values: ["Basic", "Advanced", "Advanced"] },
    { feature: "Service categories & pricing", values: [false, true, true] },
    { feature: "Advanced gallery with filters & lightbox", values: [false, true, true] },
    { feature: "Team / experts profiles", values: [false, true, true] },
    { feature: "Offers & packages", values: [false, true, true] },
    { feature: "Testimonials & reviews", values: [false, true, true] },
    { feature: "Blog / updates", values: [false, true, true] },
    { feature: "Online booking", values: [false, "Enquiry form", "Live calendar"] },
    { feature: "Admin dashboard & login", values: [false, false, true] },
    { feature: "Customer management", values: [false, false, true] },
    { feature: "Date / slot availability management", values: [false, false, true] },
    { feature: "Service & pricing management", values: [false, false, true] },
    { feature: "Email notifications", values: [false, false, true] },
    { feature: "Reports & analytics", values: [false, false, true] }
  ],
  comparisonFootnote: "*Business Pro page count is scoped to your requirements."
};
