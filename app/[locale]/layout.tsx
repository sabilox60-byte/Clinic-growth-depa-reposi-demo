import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import type { Metadata } from "next";
import "../globals.css";

type Locale = "en" | "ar";

const SITE_URL = "https://www.clinic-growth-department.com";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isAr = locale === "ar";
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: isAr
        ? "Clinic Growth Department — قسم النمو الذي تستحقّه عيادات الخليج الراقية"
        : "Clinic Growth Department — Operator-led growth for premium GCC aesthetic + dental clinics",
      template: "%s — Clinic Growth Department",
    },
    description: isAr
      ? "قسم نمو خارجي، يقوده المشغّل، مُنسَّق بالذكاء الاصطناعي — لعيادات التجميل والأسنان الراقية في السعودية والإمارات والكويت وقطر. ثماني عيادات في السنة. بالاختيار."
      : "An external growth department for premium aesthetic and dental clinics in Saudi Arabia, UAE, Kuwait, and Qatar. AI-orchestrated. Operator-led. Eight founder-led clinics per year. By selection.",
    keywords: [
      "clinic growth agency GCC",
      "aesthetic clinic marketing Saudi Arabia",
      "dental clinic growth Riyadh",
      "premium clinic agency Khobar",
      "AI clinic marketing UAE",
      "WhatsApp clinic booking system",
      "aesthetic clinic SEO Saudi",
      "Khaleeji aesthetic marketing",
      "Eastern Province clinic growth",
      "Bright Specialized Clinics Khobar",
      "clinic owner growth function GCC",
      "Maaroof-licensed influencer marketing",
      "SFDA-compliant clinic marketing",
      "PDPL-compliant healthcare marketing",
    ],
    authors: [{ name: "Abderahmane Sabil", url: SITE_URL }],
    creator: "Abderahmane Sabil",
    publisher: "Clinic Growth Department Ltd",
    alternates: {
      canonical: `${SITE_URL}/${locale}`,
      languages: { en: `${SITE_URL}/en`, ar: `${SITE_URL}/ar` },
    },
    openGraph: {
      type: "website",
      siteName: "Clinic Growth Department",
      title: isAr
        ? "Clinic Growth Department — قسم النمو لعيادات الخليج الراقية"
        : "Clinic Growth Department — Operator-led growth for premium GCC clinics",
      description: isAr
        ? "ثماني عيادات بقيادة مؤسّسيها في السنة. بالاختيار. نمو مُنسَّق بالذكاء الاصطناعي. متوافق مع SFDA وPDPL وMaaroof بالتصميم."
        : "Eight founder-led aesthetic and dental clinics per year. By selection. AI-orchestrated growth. SFDA + PDPL + Maaroof compliant by architecture.",
      url: `${SITE_URL}/${locale}`,
      locale: isAr ? "ar_SA" : "en_US",
      alternateLocale: isAr ? ["en_US"] : ["ar_SA"],
      images: [{ url: "/images/og-cgd-share.jpg", width: 1024, height: 498, alt: "Clinic Growth Department" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Clinic Growth Department — Premium GCC clinic growth",
      description: "Operator-led growth function for eight founder-led GCC clinics per year. By selection.",
      images: ["/images/og-cgd-share.jpg"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    },
    category: "Healthcare Marketing",
    applicationName: "Clinic Growth Department",
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Clinic Growth Department",
  legalName: "CLINIC GROWTH DEPARTEMENT LTD",
  url: SITE_URL,
  logo: `${SITE_URL}/logo-full.png`,
  image: `${SITE_URL}/images/og-cgd-share.jpg`,
  description:
    "An external growth department for premium aesthetic and dental clinics in the GCC. AI-orchestrated. Operator-led. Eight founder-led clinics per year. By selection.",
  founder: { "@type": "Person", name: "Abderahmane Sabil", jobTitle: "Founder & Operator" },
  foundingDate: "2026",
  areaServed: [
    { "@type": "Country", name: "Saudi Arabia" },
    { "@type": "Country", name: "United Arab Emirates" },
    { "@type": "Country", name: "Kuwait" },
    { "@type": "Country", name: "Qatar" },
  ],
  knowsAbout: [
    "Aesthetic clinic marketing",
    "Dental clinic marketing",
    "GCC healthcare growth",
    "SFDA compliance",
    "PDPL compliance",
    "WhatsApp Business booking systems",
    "Snapchat advertising for healthcare",
    "AI-orchestrated content production",
    "Khaleeji creative strategy",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "Sales",
    email: "hello@clinic-growth-department.com",
    availableLanguage: ["English", "Arabic", "French"],
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Premium clinic growth orchestration",
  provider: { "@type": "Organization", name: "Clinic Growth Department" },
  areaServed: ["Saudi Arabia", "UAE", "Kuwait", "Qatar"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Clinic Growth Tiers",
    itemListElement: [
      {
        "@type": "Offer",
        name: "Sprint — Foundation",
        description: "Premium clinic website, SEO foundation, GBP optimization, EN+AR bilingual, 30-45 day delivery.",
        price: "12000",
        priceCurrency: "USD",
      },
      {
        "@type": "Offer",
        name: "Growth — Foundation + Sustained Momentum",
        description: "Sprint + monthly content production, WhatsApp funnel, retargeting, reporting. 60-90 day setup.",
        price: "25000",
        priceCurrency: "USD",
      },
      {
        "@type": "Offer",
        name: "Domination — Market Leadership",
        description: "Growth + PR, CRM, paid acquisition, influencer pool, dedicated lead. By invitation. 12-month partnership.",
        price: "100000",
        priceCurrency: "USD",
      },
    ],
  },
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as Locale)) notFound();

  const messages = await getMessages();

  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
        />
      </head>
      <body>
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
