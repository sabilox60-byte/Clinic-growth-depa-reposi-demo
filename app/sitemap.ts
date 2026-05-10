import type { MetadataRoute } from "next";

const SITE = "https://www.clinic-growth-department.com";
const locales = ["en", "ar"];
const paths = ["", "/services", "/about", "/case-studies", "/contact", "/privacy", "/terms", "/cookies", "/refund"];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return locales.flatMap((locale) =>
    paths.map((path) => ({
      url: `${SITE}/${locale}${path}`,
      lastModified: now,
      changeFrequency: path === "" ? ("weekly" as const) : ("monthly" as const),
      priority: path === "" ? 1.0 : path === "/services" ? 0.9 : 0.7,
      alternates: { languages: { en: `${SITE}/en${path}`, ar: `${SITE}/ar${path}` } },
    }))
  );
}
