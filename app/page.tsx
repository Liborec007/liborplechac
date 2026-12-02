// Úvodní stránka liborplechac.cz
// Kontakty a fotku uprav v konstantách níže.
import styles from "./page.module.css";


// Prázdný řetězec = tlačítko se nezobrazí
const EMAIL: string = "p.libor@gmail.com";
const TELEFON: string = "+420 732 13 12 11";
const LINKEDIN = "https://www.linkedin.com/in/liborplechac/";
// Po nahrání fotky do /public nastav např. "/libor.jpg"
const FOTKA: string | null = "/libor.webp";

const kariera = [
  {
    obdobi: "od 4/2026",
    role: "Chief Operations Officer · Eat Smart (HOPI Group)",
    popis:
      "Celý provoz sítě 100+ chytrých lednic s čerstvými jídly: logistika, naskladnění, kvalita, odpisy. Sjednocené procesy, forecasting poptávky, pilot vlastní dopravy a vlastní AI agenti pro reporty a analýzy prodejů.",
    aktualni: true,
  },
  {
    obdobi: "9/2025–3/2026",
    role: "Business Development · LOKNI",
    popis: "Firemní klienti od prvního kontaktu po uzavření spolupráce, nabídky a obchodní reporting pro CEO.",
  },
  {
    obdobi: "12/2024–11/2025",
    role: "Interim COO · Trdlokafe / TWIST",
    popis:
      "Odpovědnost rozšířená z ČR na 5 zemí (CZ, SK, AT, DE, PL) během 3 měsíců. Vstup na polský trh, nová brand identita a B2C marketing, nová organizační struktura a směrnice.",
  },
  {
    obdobi: "5/2024–11/2024",
    role: "Interim manager · HPmarket.cz",
    popis:
      "Popis oddělení, revize pracovních náplní, kompetence a odpovědnosti. Nová obchodní strategie a plán dlouhodobého růstu obratu.",
  },
  {
    obdobi: "12/2021–2/2025",
    role: "CEO a spoluzakladatel · PH Carrier",
    popis:
      "Založení a řízení firmy: směřování, finance, nábor. Denní operativa a reporting, rychlá otáčka skladu a doručení k zákazníkovi.",
  },
  {
    obdobi: "12/2014–8/2021",
    role: "Ředitel sítě poboček · Pilulka Lékárny",
    popis:
      "Síť jsem budoval od nuly. První lékárnu jsem sám vybral, koupil a spustil. Pak 155 vlastních a partnerských lékáren, 5 regionálních manažerů, odpovědnost za EBITDA, sklady a cash flow. Výdejní boxy CZ/SK: první box v provozu 3 měsíce od výběru dodavatele.",
  },
  {
    obdobi: "2/2013–11/2014",
    role: "Area Retail Sales Manager · Sectron Mobil",
    popis: "Vedení 10 partnerských prodejen T-Mobile. 2× ocenění Partnerská pobočka roku.",
  },
  {
    obdobi: "9/2006–3/2013",
    role: "T-Mobile",
    popis: "Od shop asistenta přes data specialistu a zástupce vedoucího po vedoucího prodejny. Tým 10 lidí, pobočka na 2. místě v ČR.",
  },
  {
    obdobi: "2005–2006",
    role: "Quality Control Manager · faria",
    popis: "Kontrola kvality a první manažerská zkušenost hned po škole.",
  },
];

const cisla = [
  { hodnota: "155", text: "lékáren v síti Pilulka, kterou jsem řídil a budoval" },
  { hodnota: "5 trhů", text: "jako Interim COO: CZ, SK, AT, DE a nově PL" },
  { hodnota: "100+", text: "chytrých lednic a 50 000+ jídel měsíčně v Eat Smart" },
  { hodnota: "3 měsíce", text: "od výběru dodavatele po první funkční výdejní box" },
];

const interim = [
  {
    nadpis: "Expanze a vstup na nové trhy",
    text: "Růst sítě, akvizice poboček, otevření nové země. Standardy a procesy, aby každé místo fungovalo stejně dobře.",
    ikona: <path d="M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6" />,
  },
  {
    nadpis: "Restart provozu a ziskovosti",
    text: "Najdu jednotky, které prodělávají, izoluji slabé místo, nastavím KPI a iterujeme, dokud čísla nesedí.",
    ikona: (
      <>
        <path d="M3 3v18h18" />
        <path d="M7 15l4-4 3 3 5-6" />
      </>
    ),
  },
  {
    nadpis: "Obchod a vedení týmů",
    text: "Obchodní řízení, motivace a odpovědnost za výsledek. Tým, který ví, co se od něj čeká, a plní to.",
    ikona: (
      <>
        <circle cx="9" cy="8" r="3.5" />
        <path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5" />
        <path d="M16 4.5a3.5 3.5 0 010 7M18.5 14.8c1.6.9 2.6 2.7 3 5.2" />
      </>
    ),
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
    ikona: <path d="M3 20h18L14 7l-3.5 6-2-3L3 20z" />,
  },
  {
    nadpis: "Rodina a děti",
    text: "Děti a čas s nimi. Zbytek počká.",
    ikona: (
      <>
        <circle cx="12" cy="7" r="3.2" />
        <path d="M5.5 20c.6-3.6 3.2-5.6 6.5-5.6s5.9 2 6.5 5.6" />
      </>
    ),
  },
  {
    nadpis: "Dobré jídlo",
    text: "Mám rád dobré jídlo. I proto mě baví, co stavíme v Eat Smart.",
    ikona: (
      <>
        <path d="M6 3v8M9 3v8M6 11h3M7.5 11v10M17 3c-1.5 0-2.5 2-2.5 5s1 4 2.5 4 2.5-1 2.5-4-1-5-2.5-5zM17 12v9" />
      </>
    ),
  },
  {
    nadpis: "Posilovna a intervalové běhání",
    text: "Posilovna a intervaly mě drží ve formě, v nohách i v hlavě. Disciplína, která se přelévá do práce.",
    ikona: (
      <>
        <path d="M6.5 6.5l11 11" />
        <path d="M4 9l2-2-2-2-2 2 2 2zM20 15l-2 2 2 2 2-2-2-2z" />
        <path d="M7.5 4.5l2 2M14.5 17.5l2 2" />
      </>
    ),
  },
];

const potize = [
  {
    problem: "Rosteme, ale provoz nestíhá. Víc zákazníků znamená víc chaosu, reklamací a hašení.",
    reseni: "Nastavím procesy a odpovědnosti tak, aby spolehlivost rostla rychleji než objem.",
    zkusenost: "Eat Smart · 100+ lednic, 50 000+ jídel měsíčně",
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
    <div className={styles.page}>
      <nav className={`${styles.wrap} ${styles.nav}`}>
        <a href="#top" className={`${styles.heading} ${styles.brand}`}>Libor Plecháč</a>
        <div className={styles.navLinks}>
          <a href="#potize">Co řeším</a>
          <a href="#sluzby">Jak pomůžu</a>
          <a href="#ai">AI pro firmy</a>
          <a href="#coo-klub">COO klub</a>
          <a href="#clovek">Člověk</a>
          <a href="#kontakt" className={styles.navCta}>Napište mi</a>
        </div>
      </nav>

      <main>
        <section id="top" className={`${styles.wrap} ${styles.hero}`}>
          <div className={styles.heroText}>
            <div className={styles.badge}>
              <span className={styles.dot} />
              Volná kapacita pro Interim od 1. 3. 2027
            </div>
            <h1 className={styles.h1}>
              Nejdřív lidi. Pak čísla.
              <br />
              <span className={styles.accent}>Výsledky pak přijdou samy.</span>
            </h1>
            <p className={styles.lead}>
              Jsem Libor, provozák z Ostravy, co radši maká, než prezentuje. Od roku 2006 stavím a vedu obchodní
              a provozní týmy: od prodejny přes síť 155 lékáren po Interim COO na pěti trzích. Dnes COO v Eat Smart.
              Pomůžu vaší firmě nastavit provoz, který vydělává, a dostat AI do každodenní práce.
            </p>
            <div className={styles.buttons}>
              <a href="#kontakt" className={styles.btnPrimary}>Domluvit hovor</a>
              <a href="#sluzby" className={styles.btnGhost}>Jak pomůžu</a>
            </div>
          </div>
          <div className={styles.photo}>
            {FOTKA ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={FOTKA} alt="Libor Plecháč" />
            ) : (
              <span className={styles.monogram}>LP</span>
            )}
          </div>
        </section>

        <section className={styles.statsBand}>
          <div className={`${styles.wrap} ${styles.stats}`}>
            {cisla.map((c) => (
              <div key={c.hodnota} className={styles.stat}>
                <div className={`${styles.heading} ${styles.statValue}`}>{c.hodnota}</div>
                <p className={styles.statText}>{c.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="potize" className={`${styles.wrap} ${styles.section}`}>
          <div className={`${styles.sectionHead} ${styles.reveal}`}>
            <div className={styles.label}>Poznáváte se?</div>
            <h2 className={styles.h2}>Tohle řeší většina firem, za kterými chodím. Já už jsem to řešil.</h2>
            <p className={styles.sectionLead}>
              Nepřijdu jen hasit za vás. Poradím vám, jak si změnu řídit sami, aby vydržela i ve chvíli, kdy už u vás nebudu.
            </p>
          </div>
          <div className={styles.painGrid}>
            {potize.map((p) => (
              <div key={p.problem} className={`${styles.pain} ${styles.reveal}`}>
                <p className={`${styles.heading} ${styles.painQuote}`}>„{p.problem}“</p>
                <p className={styles.painFix}>{p.reseni}</p>
                <div className={styles.painProof}>{p.zkusenost}</div>
              </div>
            ))}
          </div>
          <div className={styles.painCta}>
            <span>Našli jste se aspoň v jednom bodě? Poradím vám, jak si změnu řídit sami.</span>
            <a href="#kontakt" className={styles.btnPrimary}>Pojďme to probrat</a>
          </div>
        </section>

        <section id="sluzby" className={`${styles.wrap} ${styles.section}`} style={{ paddingTop: 0 }}>
          <div className={`${styles.sectionHead} ${styles.reveal}`}>
            <div className={styles.label}>Jak pomůžu · Interim management</div>
            <h2 className={styles.h2}>
              Firmy nepadají kvůli špatným produktům, ale kvůli operativě, která nestíhá růst.
            </h2>
            <p className={styles.sectionLead}>
              To mě naučily tři roky Interim managementu. Nastoupím na dobu určitou, popíšu strukturu a kompetence,
              nastavím provoz, KPI a obchodní strategii a předám to funkční. K dispozici od 1. 3. 2027.
            </p>
          </div>
          <div className={styles.cards}>
            {interim.map((s) => (
              <div key={s.nadpis} className={`${styles.card} ${styles.reveal}`}>
                <div className={styles.cardIcon}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#e3a95b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {s.ikona}
                  </svg>
                </div>
                <h3>{s.nadpis}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="ai" className={`${styles.wrap} ${styles.section}`} style={{ paddingTop: 0 }}>
          <div className={`${styles.aiBox} ${styles.reveal}`}>
            <div className={styles.aiCol}>
              <div className={styles.label}>AI pro firmy</div>
              <h2 className={styles.h2sm}>AI, která ve firmě opravdu pracuje.</h2>
              <p className={styles.sectionLead}>
                AI používám denně v řízení provozu, od reportingu po predikci prodejů. Naučím váš tým totéž a
                nasadím nástroje, které ušetří hodiny práce týdně.
              </p>
              <a href="#kontakt" className={styles.btnPrimary}>Chci školení nebo nasazení</a>
            </div>
            <div className={styles.aiList}>
              {ai.map((a, i) => (
                <div key={a.nadpis} className={styles.aiItem}>
                  <div className={`${styles.heading} ${styles.aiNum}`}>0{i + 1}</div>
                  <div>
                    <h3>{a.nadpis}</h3>
                    <p>{a.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="coo-klub" className={`${styles.wrap} ${styles.section}`} style={{ paddingTop: 0 }}>
          <div className={`${styles.club} ${styles.reveal}`}>
            <div className={styles.clubText}>
              <div className={styles.clubKicker}>Zakládám</div>
              <h2 className={styles.clubTitle}>COO klub</h2>
              <p className={styles.clubLead}>
                Komunita provozních ředitelů v Česku. Pravidelná setkání, sdílení praxe a čísel mezi lidmi, kteří
                řeší to samé: jak firmu dostat do chodu a udržet ji ziskovou.
              </p>
              <div className={styles.cities}>
                {["Ostrava", "Brno", "Praha", "Plzeň"].map((m) => (
                  <span key={m} className={styles.city}>{m}</span>
                ))}
              </div>
            </div>
            <a href={EMAIL ? `mailto:${EMAIL}?subject=COO%20klub` : LINKEDIN} className={styles.clubBtn}>Chci být u zrodu</a>
          </div>
        </section>

        <section id="clovek" className={styles.personal}>
          <div className={`${styles.wrap} ${styles.personalInner}`}>
            <div className={`${styles.personalLead} ${styles.reveal}`}>
              <div className={styles.label}>Člověk za čísly</div>
              <p className={styles.personalQuote}>
                Čísla mě živí. Rovnováhu mi dávají <span>hory, rodina a pohyb</span>.
              </p>
              <p className={styles.muted}>
                Nejsem guru od stolu. Abych u téhle práce zůstal celý a vydržel tempo roky, musím umět vypnout.
                Takhle dobíjím a stejnou disciplínu beru pak do práce.
              </p>
            </div>
            <div className={styles.personalGrid}>
              {osobni.map((o) => (
                <div key={o.nadpis} className={`${styles.facet} ${styles.reveal}`}>
                  <div className={styles.facetIcon}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      {o.ikona}
                    </svg>
                  </div>
                  <h3>{o.nadpis}</h3>
                  <p>{o.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="kariera" className={`${styles.wrap} ${styles.career}`}>
          <div className={`${styles.careerIntro} ${styles.reveal}`}>
            <div className={styles.label}>Kariéra</div>
            <h2 className={styles.h2sm}>Čísla jsou můj život.</h2>
            <p className={styles.muted}>
              Mám rád výzvy a měním zajeté standardy. Nit, která se táhne všemi rolemi: odpovědnost za výsledek a
              lidi, kteří ho plní.
            </p>
            <blockquote className={styles.quote}>„Operativa musí růst rychleji než problémy.“</blockquote>
            <p className={styles.small}>Bc. v oboru Podnikání a management, teď studuji navazující Ing. na Panevropské univerzitě. Mimo práci hory, posilovna, cesty a rodina.</p>
          </div>
          <div className={styles.timeline}>
            {kariera.map((k) => (
              <div key={k.obdobi + k.role} className={styles.row}>
                <div className={`${styles.period} ${k.aktualni ? styles.periodNow : ""}`}>{k.obdobi}</div>
                <div className={styles.rowBody}>
                  <h3>{k.role}</h3>
                  {k.popis && <p>{k.popis}</p>}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <section id="kontakt" className={styles.contactBand}>
        <div className={`${styles.wrap} ${styles.contact}`}>
          <h2 className={styles.contactTitle}>Řešíte provoz, růst nebo AI? Kontaktujte mě.</h2>
          <p className={styles.sectionLead}>Interim management od 1. 3. 2027 · školení a nasazení AI · COO klub</p>
          <div className={styles.buttons}>
            {EMAIL && <a href={`mailto:${EMAIL}`} className={styles.btnPrimary}>{EMAIL}</a>}
            {TELEFON && <a href={`tel:${TELEFON.replace(/\s/g, "")}`} className={styles.btnGhost}>{TELEFON}</a>}
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className={EMAIL ? styles.btnGhost : styles.btnPrimary}>
              {EMAIL ? "LinkedIn" : "Napište mi na LinkedIn"}
            </a>
          </div>
          <footer className={styles.footer}>
            <span>© 2026 Libor Plecháč · Ostrava</span>
            <span>
              <a href="/eatsmart">Eat Smart</a>
            </span>
          </footer>
        </div>
      </section>
    </div>
  );
}
