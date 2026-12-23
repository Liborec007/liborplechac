import type { ComponentType, ReactNode } from "react";
import { Pobocky, Report, Rust, Sit, Zeme } from "./Kresby";
import styl from "./clanek.module.css";

export type Zapisek = {
  slug: string;
  titulek: string;
  perex: string;
  /** Kdy vyšel, RRRR-MM-DD */
  datum: string;
  minuty: number;
  Kresba: ComponentType<{ className?: string; popis?: string }>;
  popisKresby: string;
  /** Služba, na kterou text navazuje */
  sluzba: string;
  Text: () => ReactNode;
};

/** První zápisek je na úvodní stránce velký, další tři vedle něj. */
export const zapisky: Zapisek[] = [
  {
    slug: "firmy-nepadaji-kvuli-produktum",
    titulek: "Firmy nepadají kvůli špatným produktům",
    perex: "Padají na operativě, která nestíhá růst. Tři věci, podle kterých to poznám dřív než z výsledovky.",
    datum: "2026-12-22",
    minuty: 2,
    Kresba: Rust,
    popisKresby: "Každý čtvereček je jedna objednávka. Provoz jich za den zvládne pět, oranžové čekají.",
    sluzba: "/interim-management",
    Text: () => (
      <>
        <p>
          Tři roky na pozici Interim manažera mě naučily jednu věc: firmy nepadají kvůli špatným produktům, ale kvůli
          operativě, která nestíhá růst.
        </p>
        <p>
          Zvenku to přitom vypadá jako úspěch. Přibývají zákazníci, objednávky, někdy i pobočky. Jenže provoz je pořád
          stejně velký. Nejdřív to dožene pár ochotných lidí po večerech. Potom začnou chodit reklamace.
        </p>
        <h2>Kompresor v pátek večer</h2>
        <p>
          V Eat Smart dodáváme jídlo do firem přes chytré lednice. Člověka, který si jde pro oběd, náš růst nezajímá.
          Chce, aby lednice fungovala a bylo v ní čerstvé jídlo. Proto je pro mě stejně důležité jako produkt i to, jak
          rychle se opraví porouchaný kompresor v pátek večer.
        </p>
        <p>
          Zkuste si najít svůj páteční kompresor. Kdo se o poruše dozví? Kdo ji řeší? A co se stane, když má zrovna
          dovolenou? Jestli na některou z těch otázek neznáte odpověď hned, máte kde začít.
        </p>
        <h2>Podle čeho to poznám</h2>
        <p>První dny ve firmě se hlavně dívám a ptám. Skoro pokaždé skončím u jedné z těchto tří věcí.</p>
        <p>
          <strong>Všechno jde přes jeden telefon.</strong> Většinou majitelův. Dokud je firma malá, je to výhoda,
          rozhoduje se rychle. Od určité velikosti na něj všichni čekají.
        </p>
        <p>
          <strong>Za chybu nemůže nikdo.</strong> Lidé pracují poctivě, jen není napsané, co je čí. Když se něco pokazí,
          půl dne se hledá, koho se to týká.
        </p>
        <p>
          <strong>Čísla chodí pozdě.</strong> Měsíční výsledovka popíše, co už se stalo. Provoz potřebuje ráno vědět, co
          má dělat dneska.
        </p>
        <h2>Operativa musí růst rychleji než problémy</h2>
        <p>
          Růst kvůli tomu zastavovat nemusíte. Stačí otočit pořadí a procesy, lidi i čísla připravit o kus dřív, než je
          budete potřebovat. Není to tak vidět jako nová pobočka a na LinkedInu se tím nikdo nechlubí. Pozná se to podle
          toho, že v pátek večer nikomu nezvoní telefon.
        </p>
        <p>
          Jestli chcete začít hned, vezměte poslední tři průšvihy a ke každému napište jméno člověka, který o něm měl
          vědět první. Když se vám třikrát sejde stejné jméno, našli jste, kde je háček.
        </p>
      </>
    ),
  },
  {
    slug: "od-prvni-lekarny-ke-155",
    titulek: "Od první lékárny ke 155",
    perex: "První jsem sám vybral, koupil a spustil. Dál už to šlo jen s lidmi, kteří to umí beze mě.",
    datum: "2026-12-22",
    minuty: 2,
    Kresba: Sit,
    popisKresby: "Jeden křížek a k němu dalších 154.",
    sluzba: "/interim-management",
    Text: () => (
      <>
        <p>
          Do Pilulky jsem nastoupil v prosinci 2014. Síť lékáren se stavěla od nuly a tu první jsem sám vybral, koupil a
          spustil. Postupně z ní vyrostlo 155 vlastních a partnerských lékáren, které jsem řídil do srpna 2021.
        </p>
        <h2>Jednu lékárnu řídíte očima</h2>
        <p>
          U první lékárny jste u všeho. Víte, kdo je na směně, co chybí v regálu a proč zákazník odešel s prázdnou. Když
          je potřeba něco změnit, řeknete to nahlas a všichni to slyší.
        </p>
        <p>
          U desáté to přestane fungovat. A u sto padesáté páté máte buď jeden systém, nebo sto padesát pět různých
          obchodů se stejnou cedulí.
        </p>
        <h2>Nejdřív lidi</h2>
        <p>
          Mezi mnou a pultem bylo pět regionálních manažerů, k tomu office manažerka a projektový manažer. Každý měl
          svoje čísla, věděl, za co odpovídá, a pravidelně jsme je spolu procházeli. Já jsem ručil za EBITDA, sklady a
          cash flow.
        </p>
        <p>
          Proto říkám, že lidi jsou první. Z tabulky poznáte, že některá lékárna zaostává. Proč zaostává, vám řekne
          regionální manažer, který v ní ten týden byl.
        </p>
        <h2>Pak čísla</h2>
        <p>
          Co se měří v jedné lékárně, musí se stejně měřit ve všech, vlastních i partnerských. Jinak se nedají srovnat a
          na poradě se hádáte o tabulku místo o práci. Stejné je to s výdejem online objednávek. Zákazník čeká, že ho
          všude vyřídí stejně, a nezajímá ho, komu která lékárna patří.
        </p>
        <h2>První box za tři měsíce</h2>
        <p>
          K lékárnám přibyly výdejní boxy v Česku a na Slovensku. Od výběru dodavatele po první funkční box uběhly tři
          měsíce. To byla jízda. Vedle techniky jsme museli vymyslet i to, kam který box postavit, aby ho lidé opravdu
          používali.
        </p>
        <h2>Co si z toho nesu dál</h2>
        <p>
          Když dnes přijdu do firmy, která otevírá pátou nebo dvacátou pobočku, ptám se hlavně na jedno: co se stane,
          když tam týden nepřijedete? Podle odpovědi se pozná, jestli má firma síť, nebo jen víc adres.
        </p>
      </>
    ),
  },
  {
    slug: "ktera-pobocka-prodelava",
    titulek: "Která pobočka prodělává a proč",
    perex: "Průměr celé sítě vás uklidní. Rozklad jedné pobočky vám řekne, co dělat zítra.",
    datum: "2026-12-22",
    minuty: 3,
    Kresba: Pobocky,
    popisKresby: "Ze všech poboček jedna, z té jedné prodej, provoz a logistika. Oranžová je část, která ji táhne dolů.",
    sluzba: "/interim-management",
    Text: () => (
      <>
        <p>
          Nejdražší věta, kterou můžete na poradě slyšet, zní: „Celkově jsme v plusu.“ Celkově možná ano. Uvnitř ale
          může být pár poboček, lednic nebo klientů, které z toho plusu každý měsíc ukrajují.
        </p>
        <p>Používám na to jednoduchý postup. Funguje na prodejny, lékárny, lednice i zakázky.</p>
        <ol className={styl.postup}>
          <li>
            <h2>Najděte jednotky, které prodělávají</h2>
            <p>
              Konkrétní pobočku, konkrétní lednici, konkrétního klienta. Seřaďte je podle výsledku a věnujte se těm
              dole. Region ani měsíc vám nic neřeknou.
            </p>
          </li>
          <li>
            <h2>Každou rozložte na části</h2>
            <p>
              Mně stačí prodej, provoz a logistika. U každé části se ptejte, čím se liší od pobočky, která vydělává.
            </p>
          </li>
          <li>
            <h2>Vyberte jedno slabé místo</h2>
            <p>Skoro vždycky jich najdete víc. Vezměte to, které stojí nejvíc a dá se do měsíce změnit.</p>
          </li>
          <li>
            <h2>Dejte mu číslo a sledujte ho</h2>
            <p>
              Jedno číslo, jeden člověk, jeden termín. Když se po měsíci nepohne, zkuste jinou úpravu. Když se pohne,
              jděte na další místo.
            </p>
          </li>
        </ol>
        <h2>Jak to vypadá v číslech</h2>
        <figure className={styl.tabulka}>
          <table>
            <thead>
              <tr><th scope="col">V procentech tržeb</th><th scope="col">Průměr sítě</th><th scope="col">Tahle pobočka</th></tr>
            </thead>
            <tbody>
              <tr><th scope="row">Zboží</th><td>52</td><td>53</td></tr>
              <tr><th scope="row">Odpisy zboží</th><td>3</td><td>4</td></tr>
              <tr><th scope="row">Lidé</th><td>18</td><td>19</td></tr>
              <tr><th scope="row">Nájem a energie</th><td>11</td><td>11</td></tr>
              <tr className={styl.slabeMisto}><th scope="row">Logistika</th><td>8</td><td>17</td></tr>
            </tbody>
            <tfoot>
              <tr><th scope="row">Zbude</th><td>8</td><td>−4</td></tr>
            </tfoot>
          </table>
          <figcaption>Modelový příklad. Čísla jsou vymyšlená, nepatří žádné konkrétní firmě.</figcaption>
        </figure>
        <p>
          Pobočka prodělává čtyři procenta. Po rozkladu je vidět, že zboží, lidi i nájem má skoro stejné jako ostatní.
          Háček je v logistice. Propouštět ani zdražovat tu nemá smysl, změnit se musí to, jak často a jak se tam
          zboží vozí.
        </p>
        <p>
          Celé to má jednu nevýhodu: za měsíc to musíte udělat znovu. Kdo vydrží půl roku, přestane se na poradách
          dohadovat, protože má před sebou čísla, kterým všichni rozumí.
        </p>
        <p className={styl.stahnout}>
          <a href="/ke-stazeni/kontrolni-list-ktera-pobocka-prodelava.pdf" download>
            Stáhnout kontrolní list (PDF, 1 strana)
          </a>
        </p>
      </>
    ),
  },
  {
    slug: "ai-ve-firme-zacnete-u-reportu",
    titulek: "AI ve firmě: začněte u reportu, který nikdo nečte",
    perex: "Nejrychlejší cesta, jak dostat umělou inteligenci z prezentací do práce, vede přes jednu nudnou věc.",
    datum: "2026-12-22",
    minuty: 2,
    Kresba: Report,
    popisKresby: "Tabulka, kterou nikdo nečte, a v ní jeden řádek, na kterém záleží.",
    sluzba: "/skoleni-ai",
    Text: () => (
      <>
        <p>
          O AI se mluví na každé konferenci. Ve firmě pak všichni dostanou přístup do ChatGPT a po měsíci ho používají
          tři lidé.
        </p>
        <p>
          Já ji používám denně. Stavím si vlastní agenty, kteří mi připravují reporty, analýzy prodejů a podklady pro
          vedení. A když se mě někdo ptá, kde začít, odpovídám pořád stejně: u reportu, který nikdo nečte.
        </p>
        <h2>Proč zrovna report</h2>
        <p>
          Skoro každá firma má tabulku, kterou někdo jednou týdně skládá ručně z několika míst. Zabere mu to půl dne,
          rozešle ji e-mailem a otevře ji jen on. Na první pokus je ideální. Opakuje se, má jasná pravidla, a když se
          něco nepovede, nic nespadne.
        </p>
        <ol className={styl.postup}>
          <li>
            <h2>Napište si, jaké rozhodnutí má podpořit</h2>
            <p>Když vás žádné nenapadne, report zrušte. Právě jste ušetřili půl dne týdně i bez AI.</p>
          </li>
          <li>
            <h2>Zadejte to jako novému kolegovi</h2>
            <p>Stejná data, stejné vysvětlení, i to, co který sloupec znamená. AI vaši firmu nezná.</p>
          </li>
          <li>
            <h2>Chtějte tři věty místo tabulky</h2>
            <p>Co se změnilo, proč to vadí a co s tím dnes udělat.</p>
          </li>
          <li>
            <h2>Měsíc to porovnávejte s ruční verzí</h2>
            <p>Teprve až to bude sedět, pusťte to automaticky.</p>
          </li>
        </ol>
        <h2>Na co si dát pozor</h2>
        <p>
          AI se umí splést velmi sebejistě. U každého výstupu proto musí být člověk, který pozná nesmysl. Programovat
          umět nemusí, rozumět provozu ano. A do veřejných nástrojů nepatří osobní údaje ani smlouvy. Pravidla si
          napište první den, ne až po průšvihu.
        </p>
        <h2>Kdy přijde na řadu robot</h2>
        <p>
          Až budete vědět, že výstup sedí, můžete ho nechat běžet sám, napojit na pokladnu, sklad nebo e-mail a přidat
          další úlohu. Automatizovat se vyplatí věc, která už funguje. Chaos se automatizací jen zrychlí.
        </p>
      </>
    ),
  },
  {
    slug: "pet-zemi-za-tri-mesice",
    titulek: "Pět zemí za tři měsíce",
    perex: "V prosinci jsem nastoupil jako COO pro Česko. V únoru jsem odpovídal za provoz v pěti zemích.",
    datum: "2026-12-22",
    minuty: 2,
    Kresba: Zeme,
    popisKresby: "Česko, Slovensko, Rakousko, Německo a Polsko. Začínalo se tou oranžovou.",
    sluzba: "/interim-management",
    Text: () => (
      <>
        <p>
          V prosinci 2024 jsem nastoupil jako Interim COO pro Česko v Trdlokafe a TWIST. V lednu k tomu přibylo
          Slovensko. V únoru Rakousko, Německo a Polsko.
        </p>
        <p>
          Kdybych chtěl být všude osobně, skončím do měsíce. Muselo to jít jinak.
        </p>
        <h2>Začal jsem krabičkami</h2>
        <p>
          Popisoval jsem organizační strukturu a vysvětloval týmu, kdo má jaké kompetence. Povídali jsme si a u toho
          jsme ji postupně skládali.
        </p>
        <p>
          Zní to jako papírování. Jenže když vám přibývají země, narážíte pořád na stejnou otázku: kdo o tom rozhoduje?
          Napsaná odpověď vám ušetří desítky telefonátů.
        </p>
        <h2>Co má být všude stejné</h2>
        <p>
          Směrnice, reporting, rozhodovací pravomoci a značka. Proto vznikla nová brand identita i organizační struktura
          s popsanými kompetencemi. Zákazník na Slovensku i v Rakousku má poznat, že je u stejné značky.
        </p>
        <h2>Co stejné být nemůže</h2>
        <p>
          Nájmy, směny, úřady, zvyky zákazníků. O tom musí rozhodovat člověk na místě. U nového trhu, jako bylo Polsko,
          to platí dvojnásob. Zkopírovat se dá postup, jak pobočku otevřít. Důvod, proč do ní lidé přijdou, si každá
          země musí najít sama.
        </p>
        <h2>Než otevřete druhou zemi</h2>
        <p>
          Napište si dva seznamy: co bude všude stejné a co rozhodne místní tým. Když se oba vejdou na jednu stránku,
          jste připravení. Když je ten první prázdný, chystáte se řídit dvě různé firmy.
        </p>
      </>
    ),
  },
];

export const datumCesky = (d: string) =>
  new Intl.DateTimeFormat("cs-CZ", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(d));
