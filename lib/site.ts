import type { Metadata } from "next";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.auditspherre.com").replace(/\/$/, "");
export const SITE_NAME = "Auditspherre";
export const SITE_TAGLINE = "Trust through compliance";
export const SITE_DESCRIPTION =
  "Auditspherre is a system audit firm empanelled with NSE, BSE, NCDEX, MSE and MCX, specialising in IT risk assessments, cyber security assurance and SEBI regulatory compliance for Indian market participants.";

const SHARE_IMAGE_ALT = "Auditspherre — Trust through compliance";

export const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/leadership", label: "Leadership" },
  { href: "/approach", label: "Approach" },
];

export const ROUTES = [
  { path: "/", priority: 1.0 },
  { path: "/about", priority: 0.7 },
  { path: "/services", priority: 0.9 },
  { path: "/leadership", priority: 0.7 },
  { path: "/approach", priority: 0.7 },
  { path: "/contact", priority: 0.8 },
];

export function pageMeta(opts: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  absoluteTitle?: boolean;
}): Metadata {
  const url = `${SITE_URL}${opts.path}`;
  const fullTitle = opts.absoluteTitle ? opts.title : `${opts.title} | ${SITE_NAME}`;
  return {
    title: opts.absoluteTitle ? { absolute: opts.title } : opts.title,
    description: opts.description,
    keywords: opts.keywords,
    alternates: { canonical: url, languages: { "en-IN": url } },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_IN",
      title: fullTitle,
      description: opts.description,
      url,
      images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: SHARE_IMAGE_ALT }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: opts.description,
      images: [{ url: "/twitter-image.png", alt: SHARE_IMAGE_ALT }],
    },
  };
}
