import { Cz } from "./cestina";
import Formular from "./Formular";
import { LINKEDIN } from "./seo";
import type { Tema } from "./temata";
import styl from "./web.module.css";

// Formulář se ukáže, až když je ve Vercelu nastavené odesílání (viz app/api/kontakt/route.ts).
// Stránka je statická, po změně proměnných je potřeba web znovu nasadit.
const FORMULAR = Boolean(process.env.RESEND_API_KEY && process.env.KONTAKT_EMAIL);

export default function Kontakt({ nadpis, text, tema }: { nadpis?: string; text?: string; tema?: Tema }) {
  return (
    <section id="kontakt" className={styl.kontakt}>
      <div className={`${styl.sirka} ${styl.kontaktRada}`}>
        <div className={styl.kontaktText}>
          <h2><Cz>{nadpis ?? "Řešíte provoz, růst nebo AI? Kontaktujte mě."}</Cz></h2>
          <p>
            <Cz>{text ?? "Napište pár vět o tom, co vás ve firmě zdržuje. Ozvu se vám a domluvíme hovor."}</Cz>
          </p>
          <p>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className={FORMULAR ? styl.odkaz : styl.tlacitko}>
              {FORMULAR ? "Radši přes LinkedIn" : "Napište mi na LinkedIn"}
            </a>
          </p>
        </div>
        {FORMULAR && <Formular vychozi={tema} />}
      </div>
    </section>
  );
}
