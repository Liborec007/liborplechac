import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import les from "../../../public/beskydy-les.jpg";
import portret from "../../../public/libor-plechac-provozni-reditel.jpg";
import trail from "../../../public/libor-plechac-trail.jpg";
import zima from "../../../public/libor-plechac-zima.jpg";
import { cz, Cz } from "../../_web/cestina";
import Kontakt from "../../_web/Kontakt";
import Osa from "../../_web/Osa";
import { meta } from "../../_web/seo";
import { Oddil } from "../../_web/Sluzba";
import styl from "../../_web/stranky.module.css";
import web from "../../_web/web.module.css";

export const metadata: Metadata = meta({
  titulek: "Libor Plecháč, provozní ředitel z Ostravy | O mně",
  popis:
    "Od prodejny T-Mobile přes síť 155 lékáren Pilulka a provoz v pěti zemích po COO v Eat Smart. Kariéra, vzdělání a co dělám mimo práci.",
  cesta: "/o-mne",
});

export default function OMne() {
  return (
    <>
      <header className={`${web.sirka} ${styl.oMne}`}>
        <div>
          <h1>Provozák z Ostravy</h1>
          <Cz>
            <p className={styl.velky}>
              Dvacet let stojím na straně provozu. Nejdřív za pultem, pak na cestách mezi pobočkami a teď u stolu, kde se
              rozhoduje o celé firmě.
            </p>
            <p>
              Vyšel jsem strojní průmyslovku a hned po škole kontroloval kvalitu. V roce 2006 jsem začal v T-Mobile jako
              asistent prodeje a skončil jako vedoucí desetičlenného týmu. Naše prodejna byla druhá v republice.
            </p>
            <p>
              V Sectronu jsem měl na starosti deset partnerských prodejen a dvakrát z toho byla Partnerská pobočka roku.
              Potom přišla Pilulka a <Link href="/zapisky/od-prvni-lekarny-ke-155">síť 155 lékáren</Link>, vlastní firma
              PH Carrier, dvě Interim mise a dneska Eat Smart.
            </p>
            <p>
              Nit, která se tím vším táhne, je pořád stejná: odpovědnost za výsledek a lidi, kteří ho plní. Čísla jsou
              můj život, ale bez lidí jsou k ničemu.
            </p>
          </Cz>
        </div>
        <Image src={portret} alt="Libor Plecháč, provozní ředitel" sizes="(max-width: 820px) 100vw, 40vw" preload />
      </header>

      <section id="kariera" className={styl.kariera}>
        <div className={web.sirka}>
          <h2>Kariéra</h2>
          <Osa />
        </div>
      </section>

      <div className={`${web.sirka} ${styl.fotky}`}>
        <Image src={trail} alt="Libor Plecháč na jarním trailu nad údolím" sizes="(max-width: 720px) 100vw, 33vw" />
        <Image src={les} alt="Slunce mezi smrky v Beskydech" sizes="(max-width: 720px) 50vw, 33vw" />
        <Image src={zima} alt="Libor Plecháč při zimním běhu ve sněhu" sizes="(max-width: 720px) 50vw, 33vw" />
      </div>

      <Oddil nadpis="Mimo práci">
        <dl className={styl.seznam}>
          <div>
            <dt>Hory a Beskydy</dt>
            <dd>Nejčastěji mě najdete na trailu v Beskydech. Kopce mi čistí hlavu líp než cokoli jiného.</dd>
          </div>
          <div>
            <dt>Rodina a děti</dt>
            <dd>Děti a čas s nimi. Zbytek počká.</dd>
          </div>
          <div>
            <dt>Posilovna a intervalové běhání</dt>
            <dd>Drží mě ve formě, v nohách i v hlavě. Disciplína z tréninku se přelévá do práce.</dd>
          </div>
          <div>
            <dt>Dobré jídlo</dt>
            <dd>Mám ho rád. I proto mě baví, co stavíme v Eat Smart.</dd>
          </div>
        </dl>
      </Oddil>

      <Oddil nadpis="Vzdělání">
        <dl className={styl.seznam}>
          <div>
            <dt>Panevropská univerzita</dt>
            <dd>Bakalář v oboru Podnikání a management (2023–2026). Od roku 2026 tamtéž studuju navazující inženýrský obor.</dd>
          </div>
          <div>
            <dt>SPŠ strojnická</dt>
            <dd>Zaměření na výpočetní techniku (2001–2005).</dd>
          </div>
        </dl>
        <blockquote className={styl.motto}>„Můžeš vše, co chceš, jen si to musíš umět představit.“</blockquote>
      </Oddil>

      <Kontakt nadpis={cz("Chcete to se mnou probrat?")} />
    </>
  );
}
