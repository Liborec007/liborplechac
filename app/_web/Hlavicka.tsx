"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { odkazy } from "./menu";
import Znak from "./Znak";
import styl from "./web.module.css";

export default function Hlavicka() {
  const cesta = usePathname();
  const [otevreno, setOtevreno] = useState(false);
  const zavrit = () => setOtevreno(false);

  return (
    <header className={styl.hlavicka} onKeyDown={(e) => e.key === "Escape" && zavrit()}>
      <div className={styl.hlavickaRada}>
        <Link href="/" onClick={zavrit} className={styl.znak}>
          <Znak />
        </Link>
        <nav id="menu" aria-label="Hlavní menu" className={`${styl.menu} ${otevreno ? styl.menuOtevrene : ""}`}>
          {odkazy.map((o) => (
            <Link key={o.href} href={o.href} onClick={zavrit} aria-current={cesta.startsWith(o.href) ? "page" : undefined}>
              {o.text}
            </Link>
          ))}
        </nav>
        <a href="#kontakt" onClick={zavrit} className={styl.napiste}>Napište mi</a>
        <button
          type="button"
          className={styl.prepinac}
          aria-expanded={otevreno}
          aria-controls="menu"
          aria-label={otevreno ? "Zavřít menu" : "Otevřít menu"}
          onClick={() => setOtevreno(!otevreno)}
        >
          <svg width="26" height="26" viewBox="0 0 26 26" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path d={otevreno ? "M5 5l16 16M21 5L5 21" : "M3 8h20M3 18h20"} />
          </svg>
        </button>
      </div>
    </header>
  );
}
