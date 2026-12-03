import { CONTACT, PARTNERS, SERVICES } from "./content";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE, SITE_URL } from "./site";

export const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": `${SITE_URL}/#org`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/apple-icon.png`,
      image: `${SITE_URL}/opengraph-image.png`,
      description: SITE_DESCRIPTION,
      slogan: SITE_TAGLINE,
      email: CONTACT.email,
      telephone: "+91-80191-022440",
      address: {
        "@type": "PostalAddress",
        streetAddress: CONTACT.street,
        addressLocality: CONTACT.city,
        addressRegion: CONTACT.region,
        postalCode: CONTACT.postalCode,
        addressCountry: "IN",
      },
      areaServed: "IN",
      founder: PARTNERS.map((p) => ({ "@type": "Person", name: p.name, jobTitle: "Partner", hasCredential: "CISA" })),
      knowsAbout: [
        "System Audit",
        "Cyber Security Assurance",
        "Regulatory Compliance",
        "IT General Controls",
        "SEBI guidelines",
        "Business Continuity Planning",
        "Data Centre Audit",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Audit services",
        itemListElement: SERVICES.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.title, url: `${SITE_URL}/services#${s.id}` },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      publisher: { "@id": `${SITE_URL}/#org` },
      inLanguage: "en-IN",
    },
  ],
};

export function breadcrumbSchema(name: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name, item: `${SITE_URL}${path}` },
    ],
  };
}
