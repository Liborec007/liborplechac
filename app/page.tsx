// Úvodní stránka liborplechac.cz
// Kontakty a fotku uprav v konstantách níže.
import { Barlow, Barlow_Semi_Condensed } from "next/font/google";
import Beskydy from "./Beskydy";
import Formular from "./Formular";
import Nav from "./Nav";
import styles from "./page.module.css";

const barlow = Barlow({ variable: "--font-text", subsets: ["latin", "latin-ext"], weight: ["400", "500", "600"] });
const barlowSemi = Barlow_Semi_Condensed({ variable: "--font-title", subsets: ["latin", "latin-ext"], weight: ["600", "700"] });


// Prázdný řetězec = tlačítko se nezobrazí
const EMAIL: string = "";
const TELEFON: string = "";
const LINKEDIN = "https://www.linkedin.com/in/liborplechac/";
// Formulář se ukáže, až když je ve Vercelu nastavené odesílání (viz app/api/kontakt/route.ts).
// Stránka je statická, po změně proměnných je potřeba web znovu nasadit.
const FORMULAR = Boolean(process.env.RESEND_API_KEY && process.env.KONTAKT_EMAIL);

// Portrét s průhledným pozadím, stojí na žluté ploše
const FOTKA = "/libor-vyrez.webp";

// Časová osa kariéry: od/do jako rok + zlomek roku (duben 2026 = 2026.25)
const OSA_OD = 2007;
const OSA_DO = 2027;
const naOse = (rok: number) => ((rok - OSA_OD) / (OSA_DO - OSA_OD)) * 100;

const kariera = [
  {
    obdobi: "4/2026 –",
    od: 2026.25,
    do: 2027,
    role: "Chief Operations Officer · Eat Smart (HOPI Group)",
    popis:
      "Firemní stravování přes 100+ chytrých lednic, 50 000+ jídel měsíčně. Úkol: aby spolehlivost rostla rychleji než ambice. AI predikce obratu.",
    aktualni: true,
  },
  {
    obdobi: "9/2025–3/2026",
    od: 2025.67,
    do: 2026.25,
    role: "Business Development · LOKNI",
    popis: "Koordinace projektů a rozvoj obchodu.",
  },
  {
    obdobi: "12/2024–11/2025",
    od: 2024.92,
    do: 2025.92,
    role: "Interim COO · Trdlokafe / TWIST",
    popis:
      "Řízení provozu zemí CZ, SK, AT, DE a centrály, B2C marketing, otevření polského trhu a expanzní strategie. Nová brand identita, růst obratu a efektivity týmu.",
  },
  {
    obdobi: "5/2024–11/2024",
    od: 2024.33,
    do: 2024.92,
    role: "Interim manager · HPmarket.cz",
    popis:
      "Popis oddělení, revize náplní práce, kompetence a odpovědnosti, obchodní strategie, vize firmy.",
  },
  {
    obdobi: "12/2021–11/2025",
    od: 2021.92,
    do: 2025.92,
    role: "CEO a spoluzakladatel · PH Carrier",
    popis:
      "Denní operativa a reporting, poslední míle k zákazníkovi, procesy a otáčka skladu, finanční řízení, nábor.",
  },
  {
    obdobi: "12/2014–8/2021",
    od: 2014.92,
    do: 2021.67,
    role: "Ředitel sítě poboček · Pilulka",
    popis:
      "155 vlastních a partnerských lékáren, 5 regionálních manažerů, odpovědnost za EBITDA. Akvizice a výstavba sítě, výdej online objednávek, výdejní boxy CZ/SK. První funkční box 3 měsíce od výběru dodavatele.",
  },
  { obdobi: "2/2013–11/2014", od: 2013.08, do: 2014.92, role: "Area Retail Sales Manager · Sectron Mobil" },
  {
    obdobi: "2007–2013",
    od: 2007,
    do: 2013.08,
    role: "T-Mobile",
    popis: "Data specialist → zástupce vedoucího prodejen → vedoucí prodejny.",
  },
];

const cisla = [
  { hodnota: "155", text: "lékáren v síti Pilulka, kterou jsem řídil a budoval" },
  { hodnota: "5 trhů", text: "jako Interim COO: CZ, SK, AT, DE a nově PL" },
  { hodnota: "100+", text: "chytrých lednic a 50 000+ jídel měsíčně v Eat Smart" },
  { hodnota: "3 měsíce", text: "od výběru dodavatele po první funkční výdejní box" },
];

const interim = [
  {
    nadpis: "Expanze a vstup na nové trhy",
    text: "Růst sítě, akvizice poboček, otevření nové země. Standardy a procesy, aby každé místo fungovalo stejně dobře.",
  },
  {
    nadpis: "Restart provozu a ziskovosti",
    text: "Najdu jednotky, které prodělávají, izoluji slabé místo, nastavím KPI a iterujeme, dokud čísla nesedí.",
  },
  {
    nadpis: "Obchod a vedení týmů",
    text: "Obchodní řízení, motivace a odpovědnost za výsledek. Tým, který ví, co se od něj čeká, a plní to.",
  },
];

const ai = [
  {
    nadpis: "Školení AI pro vedení a týmy",
    text: "Praktické workshopy na vašich reálných úlohách: e-maily, reporty, analýzy, plánování.",
  },
  {
    nadpis: "Nasazení AI asistentů a botů",
    text: "Boti napojení na vaše data a nástroje, třeba zákaznická podpora, interní dotazy, provozní hlášení.",
  },
  {
    nadpis: "Automatizace reportingu a provozu",
    text: "Data, KPI a predikce na jednom místě, bez ručního přepisování tabulek.",
  },
];

const osobni = [
  {
    nadpis: "Hory a Beskydy",
    text: "Nejčastěji mě najdete na trailu v Beskydech. Kopce mi čistí hlavu líp než cokoli jiného.",
  },
  {
    nadpis: "Rodina a děti",
    text: "Děti a čas s nimi. Zbytek počká.",
  },
  {
    nadpis: "Dobré jídlo",
    text: "Mám rád dobré jídlo. I proto mě baví, co stavíme v Eat Smart.",
  },
  {
    nadpis: "Posilovna a intervalové běhání",
    text: "Posilovna a intervaly mě drží ve formě, v nohách i v hlavě. Disciplína, která se přelévá do práce.",
  },
];

const potize = [
  {
    problem: "Rosteme, ale provoz nestíhá. Víc zákazníků znamená víc chaosu, reklamací a hašení.",
    reseni: "Nastavím procesy a odpovědnosti tak, aby spolehlivost rostla rychleji než objem.",
    zkusenost: "Eat Smart · 100+ lednic, 50 000+ jídel měsíčně",
  },
  {
    problem: "Některé pobočky prodělávají a nikdo přesně neví proč.",
    reseni: "Každou jednotku rozložím na prodej, provoz a logistiku, najdu slabé místo a nastavím KPI, které se opravdu sledují.",
    zkusenost: "Pilulka · 155 lékáren, odpovědnost za EBITDA",
  },
  {
    problem: "Chceme na nový trh nebo otevřít další pobočky, ale bojíme se drahých chyb.",
    reseni: "Expanzní strategie, akvizice, standardy pro každé nové místo a rozjezd v reálném termínu.",
    zkusenost: "Interim COO · otevření Polska, akvizice lékáren",
  },
  {
    problem: "Firma stojí na majiteli. Bez něj se nic nerozhodne a všechno jde přes jeden telefon.",
    reseni: "Popíšu strukturu, kompetence a směrnice, aby tým rozhodoval sám a majitel řídil firmu, ne provoz.",
    zkusenost: "HPmarket.cz, Trdlokafe / TWIST",
  },
  {
    problem: "Reporty se dělají ručně, čísla nikdo nečte a rozhoduje se podle pocitu.",
    reseni: "Denní reporting a pár KPI, které řeknou, co dělat zítra. Žádné tabulky, které nikdo neotevře.",
    zkusenost: "PH Carrier · denní operativa a reporting",
  },
  {
    problem: "O AI se mluví všude, ale u nás ji nikdo reálně nepoužívá.",
    reseni: "Školení na vašich úlohách a nasazení botů a automatizací, které šetří hodiny týdně.",
    zkusenost: "Eat Smart · AI predikce prodejů lednic",
  },
];

export default function Home() {
  return (
    <div className={`${styles.page} ${barlow.variable} ${barlowSemi.variable}`}>
      <Nav />

      <main>
        <section id="top" className={styles.hero}>
          <div className={`${styles.wrap} ${styles.heroInner}`}>
            <div className={styles.heroText}>
              <h1>
                <span>Nejdřív lidi.</span> <span>Pak čísla.</span> <span>Výsledky pak přijdou samy.</span>
              </h1>
              <p className={styles.lead}>
                Jsem Libor, provozák z Ostravy, co radši maká, než prezentuje. Od roku 2007 stavím a vedu obchodní
                a provozní týmy: od prodejny přes síť 155 lékáren po Interim COO na pěti trzích. Dnes COO v Eat Smart.
                Pomůžu vaší firmě nastavit provoz, který vydělává, a dostat AI do každodenní práce.
              </p>
              <div className={styles.buttons}>
                <a href="#kontakt" className={styles.btn}>Domluvit hovor</a>
                <a href="#sluzby" className={styles.btnLine}>Jak pomůžu</a>
              </div>
              <p className={styles.volno}>Volná kapacita pro Interim od 1. 3. 2027</p>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={styles.portret} src={FOTKA} alt="Libor Plecháč" width={761} height={944} fetchPriority="high" />
          </div>
        </section>

        <section className={styles.cisla}>
          <dl className={styles.wrap}>
            {cisla.map((c) => (
              <div key={c.hodnota}>
                <dt>{c.hodnota}</dt>
                <dd>{c.text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="potize" className={`${styles.wrap} ${styles.section}`}>
          <h2>Tohle řeší většina firem, za kterými chodím. Já už jsem to řešil.</h2>
          <div className={styles.potize}>
            {potize.map((p) => (
              <article key={p.problem}>
                <h3>„{p.problem}“</h3>
                <div>
                  <p>{p.reseni}</p>
                  <p className={styles.dukaz}>{p.zkusenost}</p>
                </div>
              </article>
            ))}
          </div>
          <div className={styles.vyzva}>
            <p>Našli jste se aspoň v jednom bodě?</p>
            <a href="#kontakt" className={styles.btn}>Pojďme to probrat</a>
          </div>
        </section>

        <section id="sluzby" className={styles.sluzby}>
          <div className={`${styles.wrap} ${styles.section}`}>
            <div className={styles.dvaSloupce}>
              <h2>Firmy nepadají kvůli špatným produktům, ale kvůli operativě, která nestíhá růst.</h2>
              <p className={styles.lead}>
                To mě naučily tři roky Interim managementu. Nastoupím na dobu určitou, popíšu strukturu a kompetence,
                nastavím provoz, KPI a obchodní strategii a předám to funkční. K dispozici od 1. 3. 2027.
              </p>
            </div>
            <div className={styles.trojice}>
              {interim.map((s) => (
                <article key={s.nadpis}>
                  <h3>{s.nadpis}</h3>
                  <p>{s.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="ai" className={styles.ai}>
          <div className={`${styles.wrap} ${styles.section} ${styles.dvaSloupce}`}>
            <div>
              <h2>AI, která ve firmě opravdu pracuje.</h2>
              <p className={styles.lead}>
                AI používám denně v řízení provozu, od reportingu po predikci prodejů. Naučím váš tým totéž a
                nasadím nástroje, které ušetří hodiny práce týdně.
              </p>
              <a href="#kontakt" className={styles.btnZluty}>Chci školení nebo nasazení</a>
            </div>
            <div className={styles.aiSeznam}>
              {ai.map((a) => (
                <article key={a.nadpis}>
                  <h3>{a.nadpis}</h3>
                  <p>{a.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="coo-klub" className={styles.klub}>
          <div className={`${styles.wrap} ${styles.section} ${styles.dvaSloupce}`}>
            <div>
              <h2>Zakládám COO klub</h2>
              <p className={styles.lead}>
                Komunita provozních ředitelů v Česku. Pravidelná setkání, sdílení praxe a čísel mezi lidmi, kteří
                řeší to samé: jak firmu dostat do chodu a udržet ji ziskovou.
              </p>
              <a href={FORMULAR ? "#kontakt" : EMAIL ? `mailto:${EMAIL}?subject=COO%20klub` : LINKEDIN} className={styles.btn}>Chci být u zrodu</a>
            </div>
            <ul className={styles.mesta}>
              {["Ostrava", "Brno", "Praha", "Plzeň"].map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="clovek" className={styles.clovek}>
          <div className={`${styles.wrap} ${styles.clovekText}`}>
            <h2>Čísla mě živí. Rovnováhu mi dávají hory, rodina a pohyb.</h2>
            <p className={styles.lead}>
              Nejsem guru od stolu. Abych u téhle práce zůstal celý a vydržel tempo roky, musím umět vypnout.
              Takhle dobíjím a stejnou disciplínu beru pak do práce.
            </p>
          </div>
          <Beskydy />
          <div className={styles.les}>
            <div className={`${styles.wrap} ${styles.osobni}`}>
              {osobni.map((o) => (
                <article key={o.nadpis}>
                  <h3>{o.nadpis}</h3>
                  <p>{o.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="kariera" className={`${styles.wrap} ${styles.section}`}>
          <div className={styles.dvaSloupce}>
            <h2>Čísla jsou můj život.</h2>
            <div>
              <p className={styles.lead}>
                Mám rád výzvy a měním zajeté standardy. Nit, která se táhne všemi rolemi: odpovědnost za výsledek a
                lidi, kteří ho plní.
              </p>
              <blockquote>„Operativa musí růst rychleji než problémy.“</blockquote>
            </div>
          </div>
          <div className={styles.osa}>
            <div className={styles.roky} aria-hidden="true">
              {[2007, 2011, 2015, 2019, 2023, 2027].map((r) => (
                <span key={r} style={{ left: `${naOse(r)}%` }}>{r}</span>
              ))}
            </div>
            {kariera.map((k) => (
              <article key={k.obdobi + k.role} className={k.aktualni ? styles.ted : undefined}>
                <div>
                  <h3>{k.role}</h3>
                  {k.popis && <p>{k.popis}</p>}
                </div>
                <div className={styles.draha}>
                  <div className={styles.pruh} style={{ left: `${naOse(k.od)}%`, width: `${naOse(k.do) - naOse(k.od)}%` }} />
                  <p className={styles.obdobi} style={naOse(k.od) > 50 ? { right: `${100 - naOse(k.do)}%` } : { left: `${naOse(k.od)}%` }}>
                    {k.obdobi}
                  </p>
                </div>
              </article>
            ))}
          </div>
          <p className={styles.studium}>Studuji na Panevropské univerzitě. Mimo práci hory, posilovna, cesty a rodina.</p>
        </section>
      </main>

      <section id="kontakt" className={styles.kontakt}>
        <div className={`${styles.wrap} ${styles.section}`}>
          <div className={FORMULAR ? styles.dvaSloupce : undefined}>
            <div>
              <h2>Řešíte provoz, růst nebo AI? Kontaktujte mě.</h2>
              <p className={styles.lead}>Interim management od 1. 3. 2027 · školení a nasazení AI · COO klub</p>
              <div className={styles.buttons}>
                {EMAIL && <a href={`mailto:${EMAIL}`} className={styles.btnLine}>{EMAIL}</a>}
                {TELEFON && <a href={`tel:${TELEFON.replace(/\s/g, "")}`} className={styles.btnLine}>{TELEFON}</a>}
                <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className={FORMULAR || EMAIL ? styles.btnLine : styles.btnZluty}>
                  {FORMULAR || EMAIL ? "LinkedIn" : "Napište mi na LinkedIn"}
                </a>
              </div>
            </div>
            {FORMULAR && <Formular />}
          </div>
          <footer>
            <span>© 2026 Libor Plecháč · Ostrava</span>
            <a href="/eatsmart">Eat Smart</a>
          </footer>
        </div>
      </section>
    </div>
  );
}
