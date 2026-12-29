import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import { notFound } from "next/navigation";
import { seo, site, team, themeColors } from "@/lib/config";
import { getDictionary, isLocale, locales } from "@/lib/i18n";
import "../globals.css";

// latin-ext is loaded for č ć ž š đ.
const grotesk = Schibsted_Grotesk({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-grotesk",
});

/** Runs before first paint, so a returning Dark Mint visitor never sees a mint flash. */
const themeScript =
  "try{if(localStorage.getItem('ms-theme')==='dark')document.documentElement.dataset.theme='dark'}catch(e){}";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

/** The share card, one per locale, baked from design/og. */
function ogCard(t: ReturnType<typeof getDictionary>) {
  return {
    url: `/og-${t.locale}.jpg?v=${seo.ogVersion}`,
    width: 1200,
    height: 630,
    alt: t.seo.ogAlt,
    type: "image/jpeg",
  };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = getDictionary(locale);

  return {
    metadataBase: new URL(site.url),
    title: {
      default: t.seo.title,
      template: `%s — ${site.name}`,
    },
    description: t.seo.description,
    applicationName: site.name,
    authors: team.map((member) => ({ name: member.name, url: site.url })),
    creator: site.name,
    publisher: site.name,
    category: "business",
    formatDetection: { telephone: false, email: false, address: false },
    alternates: {
      canonical: `/${t.locale}`,
      languages: { en: "/en", bs: "/bs", "x-default": "/en" },
    },
    openGraph: {
      type: "website",
      url: `/${t.locale}`,
      locale: seo.ogLocale[t.locale],
      alternateLocale: locales.filter((l) => l !== t.locale).map((l) => seo.ogLocale[l]),
      title: t.seo.title,
      description: t.seo.description,
      siteName: site.name,
      images: [ogCard(t)],
    },
    twitter: {
      card: "summary_large_image",
      title: t.seo.title,
      description: t.seo.description,
      images: [ogCard(t)],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export const viewport: Viewport = {
  themeColor: themeColors.mint,
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    // The script below may change data-theme before React hydrates.
    <html lang={t.htmlLang} className={grotesk.variable} data-theme="mint" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a href="#main" className="skip">
          {t.skipToContent}
        </a>
        {children}
      </body>
    </html>
  );
}
