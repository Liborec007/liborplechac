import type { Metadata } from "next";
import Link from "next/link";
import { Prepis } from "../../_web/Kresby";
import { meta } from "../../_web/seo";
import Sluzba, { Oddil } from "../../_web/Sluzba";
import styl from "../../_web/stranky.module.css";

const popis =
  "Automatizace a robotizace firemních procesů. Boti, softwaroví roboti (RPA) a AI agenti napojení na vaše data. Ostrava a celá ČR.";

export const metadata: Metadata = meta({
  titulek: "Automatizace a robotizace procesů ve firmě | Libor Plecháč",
  popis,
  cesta: "/automatizace",
  nahled: "/nahledy/automatizace.jpg",
});

export default function Automatizace() {
  return (
    <Sluzba
      nadpis="Automatizace a robotizace procesů"
      perex="Práci, kterou dnes někdo dělá ručně a pořád dokola, převezme software. Postavím boty a AI agenty napojené na vaše data a nástroje, lidem zůstane rozhodování."
      tlacitko="Probrat, co automatizovat"
      Kresba={Prepis}
      popisKresby="Dvě tabulky propojené čarami, jedna čára je oranžová"
      otazky={[
        {
          otazka: "Jaký je rozdíl mezi automatizací, robotizací a AI agentem?",
          odpoved:
            "Automatizace je pravidlo: když přijde objednávka, pošli potvrzení. Robotizace procesů (RPA) je software, který místo člověka kliká a přepisuje údaje mezi programy. AI agent k tomu přidá čtení a úsudek: přečte e-mail, pozná, co zákazník chce, a připraví další krok.",
        },
        {
          otazka: "Kde s automatizací začít?",
          odpoved:
            "U úlohy, která se opakuje aspoň jednou týdně, má jasná pravidla a dnes ji někdo dělá ručně v tabulce nebo přepisováním. Když funguje první, přidá se další.",
        },
        {
          otazka: "Děláte i průmyslové roboty do výroby?",
          odpoved:
            "Ne. Moje robotizace je softwarová, tedy boti a AI agenti pro provoz, obchod a administrativu. Robotická ramena a výrobní linky patří strojařským firmám.",
        },
        {
          otazka: "Musíme kvůli tomu měnit svoje programy?",
          odpoved:
            "Většinou ne. Začíná se s tím, co už máte: tabulky, e-mail, pokladna, sklad. Teprve když je některý systém opravdu brzda, řeší se jeho výměna.",
        },
        {
          otazka: "Kolik automatizace stojí?",
          odpoved:
            "Podle toho, kolik systémů se propojuje a jak složitá pravidla mají. Popište mi jednu konkrétní úlohu a řeknu vám cenu i to, jestli se to vůbec vyplatí.",
        },
      ]}
      kontakt={{
        nadpis: "Co u vás někdo dělá ručně a pořád dokola?",
        text: "Popište mi jednu takovou věc. Ozvu se vám s tím, jestli se dá automatizovat a jestli to dává smysl.",
        tema: "AI pro firmy",
      }}
      ld={{
        nazev: "Automatizace a robotizace procesů",
        popis,
        cesta: "/automatizace",
        typy: ["Automatizace procesů", "Robotizace procesů", "RPA", "AI agenti", "Chatboti pro firmy"],
      }}
    >
      <Oddil nadpis="Co se dá svěřit softwaru">
        <dl className={styl.seznam}>
          <div>
            <dt>Reporty</dt>
            <dd>Data z pokladny, skladu a tabulek na jednom místě, každé ráno, bez ručního skládání.</dd>
          </div>
          <div>
            <dt>Zákaznická podpora</dt>
            <dd>Bot odpoví na opakované dotazy. Složitější předá člověku i s tím, co už zjistil.</dd>
          </div>
          <div>
            <dt>Interní dotazy</dt>
            <dd>Směrnice, návody a ceníky, na které se lidé zeptají větou a dostanou odpověď hned.</dd>
          </div>
          <div>
            <dt>Provozní hlášení</dt>
            <dd>Porucha, výpadek, chybějící zboží. Systém pozná, komu to patří, a hlídá, že se to vyřešilo.</dd>
          </div>
          <div>
            <dt>Predikce prodejů</dt>
            <dd>Kolik čeho připravit na příští týden podle skutečných prodejů, ne podle pocitu.</dd>
          </div>
        </dl>
      </Oddil>
      <Oddil nadpis="Jak na to jdu" tmavy>
        <ol className={styl.kroky}>
          <li>
            <h3>Najdeme jednu úlohu</h3>
            <p>Takovou, která se opakuje, má jasná pravidla a stojí někoho hodiny týdně.</p>
          </li>
          <li>
            <h3>Napíšeme ji na papír</h3>
            <p>Odkud data přicházejí, kdo je kontroluje a co se stane, když chybí. Bez toho se automatizuje chaos.</p>
          </li>
          <li>
            <h3>Pustíme to vedle člověka</h3>
            <p>Bot i člověk dělají totéž a porovnávají se výsledky, dokud nesedí.</p>
          </li>
          <li>
            <h3>Předám to vašim lidem</h3>
            <p>Někdo u vás musí vědět, jak to běží a co dělat, když to stojí.</p>
          </li>
        </ol>
      </Oddil>
      <Oddil nadpis="Z vlastní praxe">
        <p className={styl.velky}>
          Vlastní agenty používám na reporty, analýzy prodejů a podklady pro vedení. Predikci poptávky počítám po
          jednotlivých lednicích.
        </p>
        <p>
          Nejdřív přitom vždycky hledám, kde je háček. Jak na to, popisuju v zápisku{" "}
          <Link href="/zapisky/ktera-pobocka-prodelava">Která pobočka prodělává a proč</Link>.
        </p>
      </Oddil>
    </Sluzba>
  );
}
