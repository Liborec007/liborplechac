import { Prepis, Report, Struktura } from "./Kresby";

/** Tři služby v pořadí, v jakém jsou na úvodní stránce. Kotvy drží staré odkazy (/#ai). */
export const sluzby = [
  {
    href: "/skoleni-ai",
    kotva: "ai",
    nazev: "Školení AI",
    kratce:
      "Praktické workshopy pro vedení a týmy na vašich reálných úlohách: e-maily, reporty, analýzy, plánování.",
    Kresba: Report,
  },
  {
    href: "/automatizace",
    kotva: "automatizace",
    nazev: "Automatizace a robotizace",
    kratce:
      "Boti a AI agenti napojení na vaše data a nástroje. Zákaznická podpora, interní dotazy, provozní hlášení, reporty bez ručního přepisování tabulek.",
    Kresba: Prepis,
  },
  {
    href: "/interim-management",
    kotva: "interim",
    nazev: "Interim management",
    kratce:
      "Nastoupím jako provozní ředitel na dobu určitou. Popíšu strukturu a kompetence, nastavím provoz, KPI a obchodní strategii a předám to funkční.",
    Kresba: Struktura,
  },
];
