"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./page.module.css";

const temata = ["Interim management", "AI pro firmy", "COO klub", "Něco jiného"];

export default function Formular() {
  const [stav, setStav] = useState<"psani" | "odesilam" | "hotovo">("psani");
  const [chyba, setChyba] = useState("");
  const hotovo = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (stav === "hotovo") hotovo.current?.focus();
  }, [stav]);

  async function odeslat(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setStav("odesilam");
    setChyba("");
    try {
      const res = await fetch("/api/kontakt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) return setStav("hotovo");
      const odpoved = await res.json().catch(() => null);
      setChyba(odpoved?.error ?? "Zprávu se nepodařilo odeslat. Zkuste to prosím znovu.");
    } catch {
      setChyba("Nepodařilo se připojit. Zkontrolujte internet a zkuste to znovu.");
    }
    setStav("psani");
  }

  if (stav === "hotovo") {
    return (
      <div ref={hotovo} tabIndex={-1} role="status" className={styles.odeslano}>
        <h3>Děkuju, zpráva je odeslaná.</h3>
        <p>Ozvu se vám na e-mail, který jste uvedli.</p>
      </div>
    );
  }

  return (
    <form className={styles.formular} onSubmit={odeslat}>
      <fieldset>
        <legend>Co řešíte?</legend>
        <div className={styles.temata}>
          {temata.map((t) => (
            <label key={t}>
              <input type="radio" name="tema" value={t} required />
              <span>{t}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label>
        Jméno
        <input name="jmeno" autoComplete="name" maxLength={100} required />
      </label>
      <div className={styles.dvojice}>
        <label>
          E-mail
          <input name="email" type="email" autoComplete="email" maxLength={200} required />
        </label>
        <label>
          Telefon (nepovinný)
          <input name="telefon" type="tel" autoComplete="tel" maxLength={30} />
        </label>
      </div>
      <label>
        Zpráva
        <textarea name="zprava" rows={5} maxLength={5000} required />
      </label>
      <div className={styles.past} aria-hidden="true">
        <label>
          Nevyplňujte
          <input name="web" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <p role="alert" className={styles.chyba}>{chyba}</p>
      <button type="submit" className={styles.btnZluty} disabled={stav === "odesilam"}>
        {stav === "odesilam" ? "Odesílám…" : "Odeslat zprávu"}
      </button>
      <p className={styles.souhlas}>Údaje použiju jen k tomu, abych vám odpověděl. Zprávu doručuje služba Resend.</p>
    </form>
  );
}
