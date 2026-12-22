// Šablona stránky služby: úvod s kresbou, obsah, otázky a odpovědi, formulář s předvybraným tématem.
import type { ComponentType, ReactNode } from "react";
import { cz, Cz } from "./cestina";
import Kontakt from "./Kontakt";
import { JsonLd, sluzbaLd, type Otazka } from "./seo";
import type { Tema } from "./temata";
import styl from "./stranky.module.css";
import web from "./web.module.css";

type Props = {
  nadpis: string;
  perex: ReactNode;
  tlacitko: string;
  Kresba: ComponentType<{ className?: string; popis?: string; uzka?: boolean }>;
  popisKresby: string;
  otazky: Otazka[];
  kontakt: { nadpis: string; text: string; tema: Tema };
  ld: { nazev: string; popis: string; cesta: string; typy: string[] };
  children: ReactNode;
};

export default function Sluzba({ nadpis, perex, tlacitko, Kresba, popisKresby, otazky, kontakt, ld, children }: Props) {
  return (
    <>
      <header className={styl.zahlavi}>
        <div className={`${web.sirka} ${styl.zahlaviRada}`}>
          <div>
            <h1>{cz(nadpis)}</h1>
            <p><Cz>{perex}</Cz></p>
            <a href="#kontakt" className={web.tlacitko}>{tlacitko}</a>
          </div>
          <Kresba uzka className={styl.zahlaviKresba} popis={popisKresby} />
        </div>
      </header>
      {children}
      <section className={`${web.sirka} ${styl.oddil}`} aria-labelledby="otazky">
        <h2 id="otazky">Na co se lidé ptají</h2>
        <dl className={styl.otazky}>
          {otazky.map((o) => (
            <div key={o.otazka}>
              <dt>{cz(o.otazka)}</dt>
              <dd>{cz(o.odpoved)}</dd>
            </div>
          ))}
        </dl>
      </section>
      <Kontakt {...kontakt} />
      <JsonLd data={sluzbaLd({ ...ld, otazky })} />
    </>
  );
}

/** Oddíl s nadpisem vlevo a obsahem vpravo. */
export function Oddil({ nadpis, children, tmavy }: { nadpis: string; children: ReactNode; tmavy?: boolean }) {
  return (
    <section className={tmavy ? styl.tmavy : undefined}>
      <div className={`${web.sirka} ${styl.oddil}`}>
        <h2>{cz(nadpis)}</h2>
        <div><Cz>{children}</Cz></div>
      </div>
    </section>
  );
}
