import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { EcoContact } from "@/components/ecosystem/eco-contact";
import { EcoHeader } from "@/components/ecosystem/eco-header";
import { EcoMotion } from "@/components/ecosystem/eco-motion";
import { EcoPlatform } from "@/components/ecosystem/eco-platform";
import {
  EcoBrands,
  EcoCase,
  EcoFinal,
  EcoFooter,
  EcoHero,
  EcoStudio,
  EcoTalent,
  EcoWhat,
} from "@/components/ecosystem/eco-sections";
import { seo, site } from "@/lib/config";
import "./home.css";

const title = "MintedScale: athletes & influencers meet brands";
const description =
  "MintedScale connects athletes, creators and influencers with brands, and builds the apps and products that come out of it.";

const shareCard = {
  url: `/og-en.jpg?v=${seo.ogVersion}`,
  width: 1200,
  height: 630,
  alt: "MintedScale. Athletes & influencers meet brands.",
  type: "image/jpeg",
};

/**
 * The page's own metadata replaces the layout's, which still describes the
 * previous site (its film, its pitch). English only for now: the middleware
 * sends /bs to /en until the new site is translated.
 */
export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/en", languages: { en: "/en", "x-default": "/en" } },
  openGraph: {
    type: "website",
    url: "/en",
    locale: seo.ogLocale.en,
    title,
    description,
    siteName: site.name,
    images: [shareCard],
  },
  twitter: { card: "summary_large_image", title, description, images: [shareCard] },
};

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "en") redirect("/en");

  const pageUrl = `${site.url}/en`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${site.url}/#organization`,
        name: site.name,
        url: site.url,
        logo: { "@type": "ImageObject", url: `${site.url}${seo.logo}`, width: 512, height: 512 },
        image: `${site.url}/og-en.jpg`,
        description,
        email: site.email,
        foundingDate: "2026",
        founder: { "@type": "Person", "@id": `${site.url}/#founder`, name: site.founder },
        sameAs: [site.instagram, site.tiktok],
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        inLanguage: "en",
        publisher: { "@id": `${site.url}/#organization` },
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        description,
        inLanguage: "en",
        isPartOf: { "@id": `${site.url}/#website` },
        about: { "@id": `${site.url}/#organization` },
        primaryImageOfPage: `${site.url}/og-en.jpg`,
      },
    ],
  };

  return (
    <div id="top" className="eco">
      <EcoHeader />
      <main id="main">
        <EcoHero />
        <EcoWhat />
        <EcoTalent />
        <EcoBrands />
        <EcoPlatform />
        <EcoStudio />
        <EcoCase />
        <EcoFinal />
      </main>
      <EcoFooter />
      <EcoContact />
      <EcoMotion />
      <script
        type="application/ld+json"
        // "<" escaped so no string in the copy can ever close the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
    </div>
  );
}
