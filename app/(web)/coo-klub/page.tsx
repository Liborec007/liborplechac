import type { Metadata } from "next";
import { cz } from "../../_web/cestina";
import Kontakt from "../../_web/Kontakt";
import { Stoly } from "../../_web/Kresby";
import { meta } from "../../_web/seo";
import { Oddil } from "../../_web/Sluzba";
import styl from "../../_web/stranky.module.css";
import web from "../../_web/web.module.css";

export const metadata: Metadata = meta({
  titulek: "COO klub: komunita provozních ředitelů | Libor Plecháč",
  popis:
    "Zakládám klub provozních ředitelů v Česku. Pravidelná setkání, sdílení praxe a čísel. Ostrava, Brno, Praha a Plzeň.",
  cesta: "/coo-klub",
  nahled: "/nahledy/coo-klub.jpg",
});

export default function CooKlub() {
  return (
    <>
      <header className={styl.klubZahlavi}>
        <div className={web.sirka}>
          <h1>Zakládám COO klub</h1>
          <p>
            {cz(
              "Komunita provozních ředitelů v Česku. Pravidelná setkání, sdílení praxe a čísel mezi lidmi, kteří řeší to samé: jak firmu dostat do chodu a udržet ji ziskovou.",
            )}
          </p>
          <a href="#kontakt" className={web.tlacitko}>Chci být u zrodu</a>
          <Stoly vRade className={styl.klubStoly} popis="Čtyři kulaté stoly pro Ostravu, Brno, Prahu a Plzeň. Jedna židle je oranžová a volná." />
          <Stoly className={styl.klubStolyMobil} />
        </div>
      </header>
      <Oddil nadpis="Pro koho je">
        <p className={styl.velky}>
          Pro lidi, kteří ve firmě odpovídají za provoz. Říkají si COO, provozní ředitel, ředitel operací, nebo jsou
          prostě ti, komu v pátek večer zvoní telefon.
        </p>
      </Oddil>
      <Oddil nadpis="O čem to bude">
        <p className={styl.velky}>
          O věcech, které se na konferencích neprobírají. Odpisy, směny, sklady, výpadky, lidi, kteří odcházejí, a
          čísla, která nesedí. Každý přinese něco ze své praxe a odnese si to, co už vyřešil někdo jiný.
        </p>
      </Oddil>
      <Oddil nadpis="V jaké je to fázi">
        <p className={styl.velky}>
          Na začátku. Hledám první členy v Ostravě, Brně, Praze a Plzni. Kdo se ozve teď, bude rozhodovat o tom, jak
          často se sejdeme, kdo u stolu bude sedět a o čem se bude mluvit.
        </p>
      </Oddil>
      <Oddil nadpis="Jak se přidat" tmavy>
        <ol className={styl.kroky}>
          <li>
            <h3>Napíšete mi</h3>
            <p>Z jakého jste města, ve které firmě řídíte provoz a co chcete u stolu probrat.</p>
          </li>
          <li>
            <h3>Zavoláme si</h3>
            <p>Krátce, ať víme, že to dává smysl oběma.</p>
          </li>
          <li>
            <h3>Složíme stůl</h3>
            <p>Jakmile bude v jednom městě dost lidí, domluvíme první termín.</p>
          </li>
          <li>
            <h3>Sejdeme se</h3>
            <p>Jak často a o čem, určí ti, kdo u prvního stolu budou sedět.</p>
          </li>
        </ol>
      </Oddil>
      <Kontakt
        nadpis="Jedna židle je vaše."
        text="Napište, z jakého jste města, ve které firmě řídíte provoz a co byste u stolu chtěli probrat."
        tema="COO klub"
      />
    </>
  );
}
