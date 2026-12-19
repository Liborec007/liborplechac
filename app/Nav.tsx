"use client";

import { useState } from "react";
import styles from "./page.module.css";

const odkazy = [
  { href: "#potize", text: "Co řeším" },
  { href: "#sluzby", text: "Jak pomůžu" },
  { href: "#ai", text: "AI pro firmy" },
  { href: "#coo-klub", text: "COO klub" },
  { href: "#clovek", text: "Člověk" },
];

export default function Nav() {
  const [otevreno, setOtevreno] = useState(false);
  const zavrit = () => setOtevreno(false);

  return (
    <nav
      className={styles.nav}
      aria-label="Hlavní menu"
      onKeyDown={(e) => e.key === "Escape" && zavrit()}
    >
      <div className={`${styles.wrap} ${styles.navInner}`}>
        <a href="#top" onClick={zavrit} className={`${styles.heading} ${styles.brand}`}>Libor Plecháč</a>
        <div id="menu" className={`${styles.navLinks} ${otevreno ? styles.navOpen : ""}`}>
          {odkazy.map((o) => (
            <a key={o.href} href={o.href} onClick={zavrit}>{o.text}</a>
          ))}
        </div>
        <a href="#kontakt" onClick={zavrit} className={styles.navCta}>Napište mi</a>
        <button
          type="button"
          className={styles.navToggle}
          aria-expanded={otevreno}
          aria-controls="menu"
          aria-label={otevreno ? "Zavřít menu" : "Otevřít menu"}
          onClick={() => setOtevreno(!otevreno)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d={otevreno ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
          </svg>
        </button>
      </div>
    </nav>
  );
}
