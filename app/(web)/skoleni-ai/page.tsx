import type { Metadata } from "next";
import Link from "next/link";
import { Report } from "../../_web/Kresby";
import { meta } from "../../_web/seo";
import Sluzba, { Oddil } from "../../_web/Sluzba";
import styl from "../../_web/stranky.module.css";

const popis =
  "Praktické školení umělé inteligence pro vedení firem a týmy. ChatGPT, Claude a Gemini na vašich vlastních úlohách. Ostrava a celá ČR.";

export const metadata: Metadata = meta({
  titulek: "Školení AI pro firmy, Ostrava a celá ČR | Libor Plecháč",
  popis,
  cesta: "/skoleni-ai",
  nahled: "/nahledy/skoleni-ai.jpg",
});

export default function SkoleniAi() {
  return (
    <Sluzba
      nadpis="Školení AI pro firmy"
      perex="Praktický workshop pro vedení a týmy. Pracujeme na tom, co vaši lidé dělají každý týden: na e-mailech, reportech, analýzách a plánování. AI používám denně v řízení provozu a učím to stejně, jak s tím sám pracuju."
      tlacitko="Domluvit školení"
      Kresba={Report}
      popisKresby="Tabulka s mnoha řádky, jeden je zvýrazněný oranžově"
      otazky={[
        {
          otazka: "Pro koho je školení AI určené?",
          odpoved:
            "Pro vedení firem, vedoucí týmů a lidi z provozu, obchodu a administrativy, kteří s umělou inteligencí začínají nebo ji zatím zkoušejí jen občas. Programovat umět nemusí nikdo.",
        },
        {
          otazka: "S jakými nástroji se pracuje?",
          odpoved:
            "S ChatGPT, Claude a Gemini. Všechny tři sám denně používám. Vybereme ten, který ve firmě máte nebo smíte používat.",
        },
        {
          otazka: "Kde školení probíhá?",
          odpoved: "U vás ve firmě. Jsem z Ostravy a jezdím po celé České republice.",
        },
        {
          otazka: "Jak dlouho školení trvá?",
          odpoved: "Půl dne nebo celý den. Když dává smysl rozdělit ho do víc setkání, domluvíme se.",
        },
        {
          otazka: "Kolik školení AI stojí?",
          odpoved:
            "Podle počtu lidí a rozsahu. Napište mi, kolik vás bude a co chcete řešit, a pošlu vám konkrétní cenu.",
        },
        {
          otazka: "Co když pak budeme chtít něco zautomatizovat?",
          odpoved:
            "To je častý další krok. Úlohu, která se na školení osvědčí, umím převést na bota nebo AI agenta, který ji dělá sám.",
        },
      ]}
      kontakt={{
        nadpis: "Domluvíme školení AI pro vaše lidi?",
        text: "Napište, kolik vás bude a co vás v práci nejvíc zdržuje. Ozvu se vám a navrhnu, jak by školení vypadalo.",
        tema: "AI pro firmy",
      }}
      ld={{
        nazev: "Školení AI pro firmy",
        popis,
        cesta: "/skoleni-ai",
        typy: ["Školení AI", "Školení umělé inteligence", "Školení ChatGPT", "Firemní školení"],
      }}
    >
      <Oddil nadpis="Co si lidé odnesou">
        <dl className={styl.seznam}>
          <div>
            <dt>E-maily a nabídky</dt>
            <dd>Odpověď zákazníkovi, reklamace nebo nabídka ve vašem tónu. Zadání, které se dá použít znovu.</dd>
          </div>
          <div>
            <dt>Reporty</dt>
            <dd>Z tabulky tři věty, podle kterých se dá ráno rozhodnout: co se změnilo, proč to vadí a co s tím.</dd>
          </div>
          <div>
            <dt>Analýzy</dt>
            <dd>Jak se zeptat na data normální větou a jak poznat, kdy se odpovědi nedá věřit.</dd>
          </div>
          <div>
            <dt>Plánování</dt>
            <dd>Směny, trasy, kampaně, porady. První návrh připraví AI, rozhodne člověk.</dd>
          </div>
          <div>
            <dt>Pravidla</dt>
            <dd>Co do AI nepatří, kdo výstupy kontroluje a jak to ve firmě jednoduše popsat.</dd>
          </div>
        </dl>
      </Oddil>
      <Oddil nadpis="Jak to probíhá" tmavy>
        <ol className={styl.kroky}>
          <li>
            <h3>Pošlete mi pár úloh</h3>
            <p>Tři až pět věcí, které vaše lidi každý týden nejvíc zdržují.</p>
          </li>
          <li>
            <h3>Postavím na nich školení</h3>
            <p>Místo obecných ukázek přijdu s příklady z vaší firmy.</p>
          </li>
          <li>
            <h3>Každý pracuje na svém</h3>
            <p>Na vlastním počítači a na vlastní úloze. Mluvím co nejmíň, zkouší se co nejvíc.</p>
          </li>
          <li>
            <h3>Projdeme, co se uchytilo</h3>
            <p>Po čase se vrátíme k tomu, co lidé opravdu používají a co je potřeba ještě ukázat.</p>
          </li>
        </ol>
      </Oddil>
      <Oddil nadpis="Formáty">
        <dl className={styl.seznam}>
          <div>
            <dt>Půl dne</dt>
            <dd>Pro tým, který s AI začíná. Co do ní nepatří, jak se jí ptát a vlastní úlohy vyzkoušené na místě.</dd>
          </div>
          <div>
            <dt>Celý den</dt>
            <dd>Pro tým, který chce odejít s hotovými zadáními na svoji práci: e-maily, reporty, analýzy a plánování.</dd>
          </div>
        </dl>
        <p className={styl.poznamka}>Cenu pošlu podle počtu lidí a rozsahu.</p>
      </Oddil>
      <Oddil nadpis="Proč se mnou">
        <p className={styl.velky}>
          Řídím provoz a stavím si vlastní AI agenty na reporty, analýzy prodejů a podklady pro vedení. Ukazuju to, co
          sám používám v úterý ráno, když se řeší skutečná práce.
        </p>
        <p>
          O tom, kde podle mě začít, jsem napsal zápisek{" "}
          <Link href="/zapisky/ai-ve-firme-zacnete-u-reportu">AI ve firmě: začněte u reportu, který nikdo nečte</Link>.
        </p>
      </Oddil>
    </Sluzba>
  );
}
