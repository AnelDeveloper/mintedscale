import { Clients } from "@/components/clients";
import { Contact } from "@/components/contact";
import { Hero } from "@/components/hero";
import { How } from "@/components/how";
import { IconDefs } from "@/components/icons";
import { Process } from "@/components/process";
import { Results } from "@/components/results";
import { Roles } from "@/components/roles";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { seo, site, team } from "@/lib/config";
import { getDictionary, locales } from "@/lib/i18n";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = getDictionary(locale);

  // One linked graph, so search engines read page, site, company and people as one set of facts.
  const pageUrl = `${site.url}/${t.locale}`;
  const org = `${site.url}/#organization`;
  const website = `${site.url}/#website`;
  const person = (id: string) => `${site.url}/#${id}`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": org,
        name: site.name,
        url: site.url,
        logo: { "@type": "ImageObject", url: `${site.url}${seo.logo}`, width: 512, height: 512 },
        image: `${site.url}/og-${t.locale}.jpg`,
        description: t.seo.description,
        slogan: t.seo.slogan,
        email: site.email,
        foundingDate: "2026",
        founder: { "@id": person("anel") },
        sameAs: [site.instagram, site.tiktok],
      },
      ...team.map((member) => ({
        "@type": "Person",
        "@id": person(member.id),
        name: member.name,
        jobTitle: t.contact.roles[member.id],
        image: `${site.url}${member.photo}`,
        worksFor: { "@id": org },
      })),
      {
        "@type": "WebSite",
        "@id": website,
        url: site.url,
        name: site.name,
        inLanguage: locales,
        publisher: { "@id": org },
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: t.seo.title,
        description: t.seo.description,
        inLanguage: t.htmlLang,
        isPartOf: { "@id": website },
        about: { "@id": org },
        primaryImageOfPage: `${site.url}/og-${t.locale}.jpg`,
      },
    ],
  };

  return (
    <div className="wrap">
      <IconDefs />
      <SiteNav t={t} />
      <main id="main">
        <Hero t={t} />
        <How t={t} />
        <Results t={t} />
        <Process t={t} />
        <Clients t={t} />
        <Roles t={t} />
        <Contact t={t} />
      </main>
      <SiteFooter />
      <script
        type="application/ld+json"
        // "<" escaped so no string in the copy can ever close the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
    </div>
  );
}
