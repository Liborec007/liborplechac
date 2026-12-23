import type { Metadata } from "next";

export const WEB = "https://liborplechac.cz";
export const LINKEDIN = "https://www.linkedin.com/in/liborplechac/";

/** Metadata stránky: titulek, popis, kanonická adresa a náhled při sdílení. */
export function meta(m: { titulek: string; popis: string; cesta: string; nahled?: string; clanek?: string }): Metadata {
  const obrazek = { url: m.nahled ?? "/nahledy/domu-portret.jpg", width: 1200, height: 630, alt: m.titulek };
  return {
    title: m.titulek,
    description: m.popis,
    alternates: { canonical: m.cesta },
    openGraph: {
      title: m.titulek,
      description: m.popis,
      url: m.cesta,
      siteName: "Libor Plecháč",
      locale: "cs_CZ",
      images: [obrazek],
      ...(m.clanek ? { type: "article", publishedTime: m.clanek, authors: [`${WEB}/o-mne`] } : { type: "website" }),
    },
    twitter: { card: "summary_large_image", title: m.titulek, description: m.popis, images: [obrazek.url] },
  };
}

/** Strukturovaná data pro Google a AI vyhledávače. */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export const osoba = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${WEB}/#libor`,
      name: "Libor Plecháč",
      url: WEB,
      image: `${WEB}/libor-plechac-provozni-reditel.jpg`,
      jobTitle: "Provozní ředitel (COO), Interim manažer, školitel AI",
      description:
        "Provozní ředitel z Ostravy. Firmám pomáhá jako Interim manažer, školí umělou inteligenci a automatizuje provozní a administrativní práci.",
      worksFor: { "@type": "Organization", name: "Eat Smart" },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Ostrava",
        addressRegion: "Moravskoslezský kraj",
        addressCountry: "CZ",
      },
      alumniOf: { "@type": "CollegeOrUniversity", name: "Panevropská univerzita" },
      knowsLanguage: ["cs", "en", "de"],
      knowsAbout: [
        "Školení AI",
        "Umělá inteligence ve firmách",
        "Automatizace procesů",
        "Robotizace procesů (RPA)",
        "AI agenti",
        "Interim management",
        "Řízení provozu",
        "Logistika",
        "Expanze sítě poboček",
      ],
      sameAs: [LINKEDIN],
    },
    {
      "@type": "WebSite",
      "@id": `${WEB}/#web`,
      url: WEB,
      name: "Libor Plecháč",
      inLanguage: "cs",
      publisher: { "@id": `${WEB}/#libor` },
    },
  ],
};

export type Otazka = { otazka: string; odpoved: string };

/** Služba s otázkami a odpověďmi. Otázky musí být na stránce i viditelně. */
export function sluzbaLd(s: { nazev: string; popis: string; cesta: string; typy: string[]; otazky: Otazka[] }) {
  const url = `${WEB}${s.cesta}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#sluzba`,
        name: s.nazev,
        serviceType: s.typy,
        description: s.popis,
        url,
        provider: { "@id": `${WEB}/#libor` },
        areaServed: [
          { "@type": "City", name: "Ostrava" },
          { "@type": "AdministrativeArea", name: "Moravskoslezský kraj" },
          { "@type": "Country", name: "Česko" },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#otazky`,
        mainEntity: s.otazky.map((o) => ({
          "@type": "Question",
          name: o.otazka,
          acceptedAnswer: { "@type": "Answer", text: o.odpoved },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Libor Plecháč", item: WEB },
          { "@type": "ListItem", position: 2, name: s.nazev, item: url },
        ],
      },
    ],
  };
}
