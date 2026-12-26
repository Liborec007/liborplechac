import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import beskydy from "../../public/libor-plechac-beskydy.jpg";
import portret from "../../public/libor-plechac-provozni-reditel.jpg";
import { cz, Cz } from "../_web/cestina";
import Kontakt from "../_web/Kontakt";
import { Stoly } from "../_web/Kresby";
import Schranky from "../_web/Schranky";
import { meta } from "../_web/seo";
import { sluzby } from "../_web/sluzby";
import { zapisky } from "../_web/zapisky";
import styl from "../_web/domu.module.css";
import web from "../_web/web.module.css";

export const metadata: Metadata = meta({
  titulek: "Libor Plecháč | Interim manažer, školení AI a automatizace",
  popis:
    "Provozní ředitel z Ostravy s praxí od roku 2006. Interim management, školení AI pro firmy, automatizace a robotizace procesů. Ostrava a celá ČR.",
  cesta: "/",
});

export default function Domu() {
  const [hlavni, ...dalsi] = zapisky;

  return (
    <>
      <section className={styl.uvod}>
        <div className={styl.uvodText}>
          <h1>
            <span>Nejdřív lidi.</span> <span>Pak čísla.</span> <span>Výsledky pak přijdou samy.</span>
          </h1>
          <p>
            <Cz>
              Jsem Libor, provozák z Ostravy, co radši maká, než prezentuje. Pomůžu vaší firmě nastavit provoz, který
              vydělává, a dostat AI do každodenní práce.
            </Cz>
          </p>
          <div className={styl.uvodAkce}>
            <a href="#kontakt" className={web.tlacitko}>Domluvit hovor</a>
            <a href="#sluzby" className={web.odkaz}>Jak pomůžu</a>
          </div>
          <p className={styl.volno}>{cz("Volná kapacita dle dohody a náročnosti")}</p>
        </div>
        <div className={styl.uvodFoto}>
          <Image src={portret} alt="Libor Plecháč" fill sizes="(max-width: 820px) 100vw, 44vw" preload />
        </div>
      </section>

      <section className={web.sirka}>
        <p className={styl.vizitka}>
          <Cz>
            Od roku 2006 stavím a vedu obchodní a provozní týmy. Začínal jsem na prodejně, pak jsem od nuly budoval{" "}
            <Link href="/zapisky/od-prvni-lekarny-ke-155">síť 155 lékáren</Link>, jako Interim COO řídil{" "}
            <Link href="/zapisky/pet-zemi-za-tri-mesice">provoz v pěti zemích</Link> a dnes mám na starosti{" "}
            <Link href="/o-mne#kariera">přes sto chytrých lednic</Link> v Eat Smart. Firmám pomáhám jako{" "}
            <Link href="/interim-management">Interim manažer</Link>, <Link href="/skoleni-ai">učím je pracovat s AI</Link>{" "}
            a <Link href="/automatizace">automatizuju to, co dnes dělají ručně</Link>.
          </Cz>
        </p>
      </section>

      <section className={`${web.sirka} ${styl.titulka}`} aria-labelledby="zapisky">
        <header>
          <h2 id="zapisky">Zápisky z provozu</h2>
          <Link href="/zapisky" className={web.odkaz}>Všechny zápisky</Link>
        </header>
        <article className={styl.hlavni}>
          <Link href={`/zapisky/${hlavni.slug}`}>
            <hlavni.Kresba className={styl.obalka} popis={hlavni.popisKresby} />
            <h3>{cz(hlavni.titulek)}</h3>
          </Link>
          <p>{cz(hlavni.perex)}</p>
        </article>
        <div className={styl.vedle}>
          {dalsi.slice(0, 2).map((z) => (
            <article key={z.slug}>
              <Link href={`/zapisky/${z.slug}`}>
                <z.Kresba className={styl.obalka} popis={z.popisKresby} />
                <h3>{cz(z.titulek)}</h3>
              </Link>
              <p>{cz(z.perex)}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="potize" className={styl.stena}>
        <div className={`${web.sirka} ${styl.stenaRada}`}>
          <div className={styl.stenaText}>
            <h2>{cz("Kde je u vás háček?")}</h2>
            <p>
              <Cz>
                Tohle řeší většina firem, za kterými chodím. Já už jsem to řešil. Otevřete schránku, ve které se
                poznáváte.
              </Cz>
            </p>
          </div>
          <Schranky />
        </div>
      </section>

      <section id="sluzby" className={`${web.sirka} ${styl.sluzby}`}>
        <h2>Jak pomůžu</h2>
        <ul>
          {sluzby.map((s) => (
            <li key={s.href} id={s.kotva}>
              <h3><Link href={s.href}>{cz(s.nazev)}</Link></h3>
              <p>{cz(s.kratce)}</p>
              <s.Kresba className={styl.sluzbaKresba} />
            </li>
          ))}
        </ul>
      </section>

      <section id="coo-klub" className={styl.klub}>
        <div className={`${web.sirka} ${styl.klubRada}`}>
          <Stoly className={styl.stoly} popis="Čtyři kulaté stoly pro Ostravu, Brno, Prahu a Plzeň. Jedna židle je oranžová a volná." />
          <div>
            <h2>Zakládám COO klub</h2>
            <p>
              <Cz>
                Klub, kde se neřeší vize, ale co v pondělí ráno nefunguje. Přinesete problém, který vás pálí, a rozeberou
                ho s vámi lidé, kteří sami řídí provoz. Hledám prvních deset.
              </Cz>
            </p>
            <p>{cz("Ostrava, Brno, Praha a Plzeň. Jedna židle je vaše.")}</p>
            <Link href="/coo-klub" className={web.tlacitko}>Chci být u zrodu</Link>
          </div>
        </div>
      </section>

      <section id="clovek" className={styl.clovek}>
        <Image src={beskydy} alt="Libor Plecháč se psem v zasněžených Beskydech" sizes="100vw" />
        <div className={styl.clovekText}>
          <h2>{cz("Čísla mě živí. Rovnováhu mi dávají hory, rodina a pohyb.")}</h2>
          <p>
            <Cz>
              Nejsem guru od stolu. Abych u téhle práce zůstal celý a vydržel tempo roky, musím umět vypnout. Nejčastěji
              mě najdete na trailu v Beskydech.
            </Cz>
          </p>
          <Link href="/o-mne" className={web.odkaz}>Víc o mně a moje kariéra</Link>
        </div>
      </section>

      <Kontakt />
    </>
  );
}
