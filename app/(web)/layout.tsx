// Společný obal veřejného webu. /eatsmart a /redbull.kiki.eli mají vlastní vzhled a sem nepatří.
import { Analytics } from "@vercel/analytics/next";
import localFont from "next/font/local";
import Hlavicka from "../_web/Hlavicka";
import Paticka from "../_web/Paticka";
import { JsonLd, osoba } from "../_web/seo";
import styl from "../_web/web.module.css";

const piazzolla = localFont({ src: "../fonty/piazzolla.woff2", variable: "--piazzolla", weight: "400 800" });
const franklin = localFont({ src: "../fonty/libre-franklin.woff2", variable: "--franklin", weight: "400 700" });

export default function WebLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${styl.web} ${piazzolla.variable} ${franklin.variable}`}>
      <a href="#obsah" className={styl.preskocit}>Přeskočit na obsah</a>
      <Hlavicka />
      <main id="obsah">{children}</main>
      <Paticka />
      <JsonLd data={osoba} />
      {/* Měření bez cookies, jen na veřejném webu. */}
      <Analytics />
    </div>
  );
}
