import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import portret from "../../../../public/libor-plechac-provozni-reditel.jpg";
import { cz, Cz } from "../../../_web/cestina";
import Kontakt from "../../../_web/Kontakt";
import { JsonLd, meta, WEB } from "../../../_web/seo";
import { sluzby } from "../../../_web/sluzby";
import { datumCesky, zapisky } from "../../../_web/zapisky";
import styl from "../../../_web/clanek.module.css";
import web from "../../../_web/web.module.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => zapisky.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const z = zapisky.find((x) => x.slug === slug);
  if (!z) return {};
  return meta({
    titulek: `${z.titulek} | Libor Plecháč`,
    popis: z.perex,
    cesta: `/zapisky/${slug}`,
    nahled: `/nahledy/${slug}.jpg`,
    clanek: z.datum,
  });
}

export default async function Zapisek({ params }: Props) {
  const { slug } = await params;
  const i = zapisky.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const z = zapisky[i];
  const dalsi = [1, 2].map((o) => zapisky[(i + o) % zapisky.length]);
  const sluzba = sluzby.find((s) => s.href === z.sluzba)!;

  return (
    <>
      <article className={styl.clanek}>
        <header className={web.sirka}>
          <h1>{cz(z.titulek)}</h1>
          <p className={styl.perex}>{cz(z.perex)}</p>
        </header>
        <figure className={`${web.sirka} ${styl.kresba}`}>
          <z.Kresba popis={z.popisKresby} />
          <figcaption>{cz(z.popisKresby)}</figcaption>
        </figure>
        <div className={`${web.sirka} ${styl.sazba}`}>
          <aside className={styl.autor}>
            <Image src={portret} alt="" width={96} height={96} />
            <p>
              <Link href="/o-mne">Libor Plecháč</Link>
              <span>{cz("Provozní ředitel a Interim manažer z Ostravy")}</span>
              <time dateTime={z.datum}>{cz(datumCesky(z.datum))}</time>
              <span>{cz(`Čtení na ${z.minuty} minuty`)}</span>
            </p>
          </aside>
          <div className={styl.text}>
            <Cz>{z.Text()}</Cz>
            <p className={styl.navazuje}>
              <Cz>
                Řešíte něco podobného? Podívejte se, jak vypadá{" "}
                <Link href={sluzba.href}>{sluzba.nazev === "Školení AI" ? "školení AI" : sluzba.nazev}</Link>, nebo mi rovnou{" "}
                <a href="#kontakt">napište</a>.
              </Cz>
            </p>
          </div>
        </div>
      </article>
      <nav className={`${web.sirka} ${styl.dalsi}`} aria-label="Další zápisky">
        {dalsi.map((d) => (
          <Link key={d.slug} href={`/zapisky/${d.slug}`}>
            <d.Kresba />
            <strong>{cz(d.titulek)}</strong>
          </Link>
        ))}
      </nav>
      <Kontakt />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: z.titulek,
          description: z.perex,
          datePublished: z.datum,
          inLanguage: "cs",
          image: `${WEB}/nahledy/${slug}.jpg`,
          mainEntityOfPage: `${WEB}/zapisky/${slug}`,
          author: { "@id": `${WEB}/#libor` },
          publisher: { "@id": `${WEB}/#libor` },
        }}
      />
    </>
  );
}
