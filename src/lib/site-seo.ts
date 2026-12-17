import type { Metadata } from "next";

export const SITE_URL = "https://www.resolutehomeshsv.com";
export const SITE_NAME = "Resolute Homes";
export const CONTACT_EMAIL = "resolutehomeshsv@gmail.com";
export const CONTACT_PHONE = "+12563845652";
export const CONTACT_PHONE_DISPLAY = "(256) 384-5652";

const shareImage = {
  url: `${SITE_URL}/images/social-share.jpg`,
  width: 1200,
  height: 630,
  alt: "Exterior of the Espalier Drive custom home by Resolute Homes",
};

// Only include published, indexable pages. Add a route here when its page is published.
export const SITE_PAGES = {
  "/": {
    title: "Custom Home Builder in Huntsville, AL",
    description: "Resolute Homes builds custom homes and handles remodels and additions in Huntsville, Madison, and North Alabama.",
  },
  "/custom-homes": {
    title: "Custom Homes in Huntsville, AL",
    description: "Custom homes designed and built around the way you live, in Huntsville, Madison, and North Alabama.",
  },
  "/remodels-additions": {
    title: "Home Remodels & Additions in Huntsville, AL",
    description: "Kitchen remodels, bathroom remodels, whole-home renovations, and additions in Huntsville and Madison.",
  },
  "/high-performance": {
    title: "High-Performance Home Building",
    description: "Better air sealing, insulation, and moisture control for homes that are more comfortable, durable, and efficient.",
  },
  "/process": {
    title: "Our Building Process",
    description: "How Resolute Homes takes a project from discovery and planning through build and delivery.",
  },
  "/projects": {
    title: "Projects",
    description: "Custom homes and remodels built by Resolute Homes.",
  },
  "/projects/espalier-drive": {
    title: "Espalier Drive Project",
    description: "A custom home by Resolute Homes: exterior, kitchen, and bath photos.",
  },
  "/projects/kitchen-remodels": {
    title: "Kitchen Remodel Project Gallery",
    description: "Explore kitchen remodel photos from Resolute Homes, featuring updated cabinetry, islands, lighting, and finishes.",
  },
  "/projects/bathroom-remodels": {
    title: "Bathroom Remodel Project Gallery",
    description: "Explore bathroom remodel photos from Resolute Homes, featuring freestanding tubs, tile showers, and work in progress.",
  },
  "/about": {
    title: "About",
    description: "Resolute Homes is a custom home builder and remodeler serving Huntsville, Alabama.",
  },
  "/contact": {
    title: "Contact",
    description: "Schedule a consultation for a custom home, remodel, or addition in Huntsville, AL.",
  },
} as const;

export type SitePath = keyof typeof SITE_PAGES;

export function pageMetadata(path: SitePath): Metadata {
  const { title, description } = SITE_PAGES[path];
  const url = new URL(path, SITE_URL).href;
  const fullTitle = `${title} | ${SITE_NAME}`;

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_US",
      type: "website",
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [{ url: shareImage.url, alt: shareImage.alt }],
    },
  };
}

export const businessStructuredData = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  "@id": `${SITE_URL}/#business`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  description: SITE_PAGES["/"].description,
  telephone: CONTACT_PHONE,
  email: CONTACT_EMAIL,
  image: shareImage.url,
  areaServed: [
    { "@type": "City", name: "Huntsville", containedInPlace: { "@type": "State", name: "Alabama" } },
    { "@type": "City", name: "Madison", containedInPlace: { "@type": "State", name: "Alabama" } },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Residential construction services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Custom home building", url: `${SITE_URL}/custom-homes` } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Home remodels and additions", url: `${SITE_URL}/remodels-additions` } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "High-performance home building", url: `${SITE_URL}/high-performance` } },
    ],
  },
};
