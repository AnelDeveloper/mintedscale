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
import "./ecosystem.css";

/**
 * The ecosystem homepage, built from design_handoff_mintedscale_homepage and
 * kept beside the current homepage so the two can be compared. English only
 * for now; /bs/ecosystem sends visitors to the English page rather than
 * showing them half a translation.
 *
 * Kept out of search until it replaces the homepage: two indexed pages
 * pitching the same company two different ways would compete with each other.
 */
export const metadata: Metadata = {
  title: "Athletes & influencers meet brands",
  description:
    "MintedScale connects athletes, creators and influencers with brands, and builds the apps and products that come out of it.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/en/ecosystem" },
};

export default async function EcosystemPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "en") redirect("/en/ecosystem");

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
    </div>
  );
}
