import type { Metadata } from "next";
import Link from "next/link";
import { cz } from "../../_web/cestina";
import Kontakt from "../../_web/Kontakt";
import { meta } from "../../_web/seo";
import { zapisky } from "../../_web/zapisky";
import styl from "../../_web/clanek.module.css";
import web from "../../_web/web.module.css";

export const metadata: Metadata = meta({
  titulek: "Zápisky z provozu | Libor Plecháč",
  popis: "Co jsem se naučil při řízení 155 lékáren, provozu v pěti zemích a sítě chytrých lednic. O provozu, číslech, lidech a AI ve firmě.",
  cesta: "/zapisky",
});

export default function Zapisky() {
  return (
    <>
      <div className={`${web.sirka} ${styl.prehled}`}>
        <h1>Zápisky z provozu</h1>
        <ul>
          {zapisky.map((z) => (
            <li key={z.slug}>
              <article>
                <Link href={`/zapisky/${z.slug}`} tabIndex={-1} aria-hidden="true">
                  <z.Kresba className={styl.nahled} />
                </Link>
                <div>
                  <h2><Link href={`/zapisky/${z.slug}`}>{cz(z.titulek)}</Link></h2>
                  <p>{cz(z.perex)}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
      <Kontakt />
    </>
  );
}
