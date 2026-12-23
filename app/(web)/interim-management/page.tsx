import type { Metadata } from "next";
import Link from "next/link";
import { Struktura } from "../../_web/Kresby";
import { meta } from "../../_web/seo";
import Sluzba, { Oddil } from "../../_web/Sluzba";
import styl from "../../_web/stranky.module.css";

const popis =
  "Interim manažer a provozní ředitel (COO) na dobu určitou. Expanze, restart ziskovosti, vedení týmů. Ostrava a celá ČR, zkušenost z pěti zemí.";

export const metadata: Metadata = meta({
  titulek: "Interim manažer a COO na dobu určitou | Libor Plecháč",
  popis,
  cesta: "/interim-management",
  nahled: "/nahledy/interim-management.jpg",
});

export default function InterimManagement() {
  return (
    <Sluzba
      nadpis="Provozní ředitel na dobu určitou"
      perex="Nastoupím do firmy jako Interim manažer, popíšu strukturu a kompetence, nastavím provoz, KPI a obchodní strategii a předám to funkční. Poradím vám, jak si změnu řídit sami, aby vydržela i ve chvíli, kdy už u vás nebudu."
      tlacitko="Domluvit hovor"
      Kresba={Struktura}
      popisKresby="Struktura firmy, ve které jedno místo pod vedením zaplňuje oranžový obdélník"
      otazky={[
        {
          otazka: "Co je Interim management?",
          odpoved:
            "Zkušený manažer nastoupí do firmy na dobu určitou, převezme odpovědnost za konkrétní úkol a po jeho splnění firmu předá. Na rozdíl od poradce nejen doporučuje, ale sám rozhoduje a řídí lidi.",
        },
        {
          otazka: "Kdy se Interim manažer vyplatí?",
          odpoved:
            "Když provoz nestíhá růst, některé pobočky prodělávají, chystáte vstup na nový trh nebo vám odešel provozní ředitel a hledání nového potrvá měsíce.",
        },
        {
          otazka: "Jak dlouho taková spolupráce trvá?",
          odpoved: "Podle dohody a náročnosti. Moje dosavadní mise trvaly sedm měsíců a jeden rok.",
        },
        {
          otazka: "Kde působíte?",
          odpoved:
            "Jsem z Ostravy a pracuji po celé České republice. Řídil jsem i provoz na Slovensku, v Rakousku, Německu a Polsku.",
        },
      ]}
      kontakt={{
        nadpis: "Potřebujete někoho, kdo to vezme za své?",
        text: "Napište, co se ve firmě děje a do kdy to potřebujete vyřešit. Ozvu se vám a řekneme si, jestli jsem na to ten pravý.",
        tema: "Interim management",
      }}
      ld={{
        nazev: "Interim management",
        popis,
        cesta: "/interim-management",
        typy: ["Interim management", "Interim COO", "Provozní ředitel na dobu určitou", "Krizové řízení provozu"],
      }}
    >
      <Oddil nadpis="Kdy mě zavolat">
        <dl className={styl.seznam}>
          <div>
            <dt>Expanze a vstup na nové trhy</dt>
            <dd>Růst sítě, akvizice poboček, otevření nové země. Standardy a procesy, aby každé místo fungovalo stejně dobře.</dd>
          </div>
          <div>
            <dt>Restart provozu a ziskovosti</dt>
            <dd>Najdu jednotky, které prodělávají, izoluji slabé místo, nastavím KPI a opakujeme to, dokud čísla nesedí.</dd>
          </div>
          <div>
            <dt>Obchod a vedení týmů</dt>
            <dd>Obchodní řízení, motivace a odpovědnost za výsledek. Tým, který ví, co se od něj čeká, a plní to.</dd>
          </div>
        </dl>
      </Oddil>
      <Oddil nadpis="Jak to probíhá" tmavy>
        <ol className={styl.kroky}>
          <li>
            <h3>Dívám se a ptám</h3>
            <p>Popíšu strukturu a kompetence. Kdo za co odpovídá a kde to dneska padá mezi židle.</p>
          </li>
          <li>
            <h3>Najdu, kde je háček</h3>
            <p>Každou jednotku rozložím na prodej, provoz a logistiku a vyberu slabé místo, které stojí nejvíc.</p>
          </li>
          <li>
            <h3>Nastavím čísla a rytmus</h3>
            <p>Pár KPI, které se sledují denně, a porady, na kterých se rozhoduje.</p>
          </li>
          <li>
            <h3>Předám to vašim lidem</h3>
            <p>Směrnice, jasné odpovědnosti a člověk, který to povede dál.</p>
          </li>
        </ol>
        <p className={styl.poznamka}>
          Háček si můžete zkusit najít sami.{" "}
          <a href="/ke-stazeni/kontrolni-list-ktera-pobocka-prodelava.pdf" download>
            Stáhněte si kontrolní list na jednu stranu (PDF)
          </a>
        </p>
      </Oddil>
      <Oddil nadpis="Kde jsem to dělal">
        <dl className={styl.seznam}>
          <div>
            <dt>Trdlokafe a TWIST</dt>
            <dd>
              Interim COO, 12/2024–11/2025. Z Česka na pět zemí během tří měsíců, vstup do Polska, nová brand identita a organizační
              struktura. Víc v zápisku <Link href="/zapisky/pet-zemi-za-tri-mesice">Pět zemí za tři měsíce</Link>.
            </dd>
          </div>
          <div>
            <dt>HPmarket.cz</dt>
            <dd>Interim manažer, 5/2024–11/2024. Popis oddělení, revize pracovních náplní, nová obchodní strategie a plán růstu obratu.</dd>
          </div>
          <div>
            <dt>Pilulka Lékárny</dt>
            <dd>
              Ředitel sítě poboček, 12/2014–8/2021. Síť 155 lékáren od nuly, odpovědnost za EBITDA. Víc v zápisku{" "}
              <Link href="/zapisky/od-prvni-lekarny-ke-155">Od první lékárny ke 155</Link>.
            </dd>
          </div>
        </dl>
        <p className={styl.poznamka}>Volná kapacita dle dohody a náročnosti.</p>
      </Oddil>
    </Sluzba>
  );
}
