"use client";

import { useEffect, useRef, useState } from "react";
import { PREDVYPLNIT, temata, type Predvyplneni, type Tema } from "./temata";
import styl from "./web.module.css";

export default function Formular({ vychozi }: { vychozi?: Tema }) {
  const [stav, setStav] = useState<"psani" | "odesilam" | "hotovo">("psani");
  const [chyba, setChyba] = useState("");
  const formular = useRef<HTMLFormElement>(null);
  const hotovo = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (stav === "hotovo") hotovo.current?.focus();
  }, [stav]);

  useEffect(() => {
    function predvyplnit(e: Event) {
      const { tema, zprava } = (e as CustomEvent<Predvyplneni>).detail;
      const pole = formular.current?.elements;
      if (!pole) return;
      (pole.namedItem("tema") as RadioNodeList).value = tema;
      const text = pole.namedItem("zprava") as HTMLTextAreaElement;
      // Rozepsanou zprávu nepřepisujeme
      if (!text.value.trim() || text.dataset.predvyplneno === text.value) {
        text.value = zprava;
        text.dataset.predvyplneno = zprava;
      }
    }
    window.addEventListener(PREDVYPLNIT, predvyplnit);
    return () => window.removeEventListener(PREDVYPLNIT, predvyplnit);
  }, []);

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
      <div ref={hotovo} tabIndex={-1} role="status" className={styl.odeslano}>
        <h3>Děkuju, zpráva je odeslaná.</h3>
        <p>Ozvu se vám na e-mail, který jste uvedli.</p>
      </div>
    );
  }

  return (
    <form ref={formular} className={styl.formular} onSubmit={odeslat}>
      <fieldset>
        <legend>Co řešíte?</legend>
        <div className={styl.temata}>
          {temata.map((t) => (
            <label key={t}>
              <input type="radio" name="tema" value={t} defaultChecked={t === vychozi} required />
              <span>{t}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label>
        Jméno
        <input name="jmeno" autoComplete="name" maxLength={100} required />
      </label>
      <div className={styl.dvojice}>
        <label>
          E-mail
          <input name="email" type="email" autoComplete="email" maxLength={200} required />
        </label>
        <label>
          Telefon
          <input name="telefon" type="tel" autoComplete="tel" maxLength={30} required />
        </label>
      </div>
      <label>
        Zpráva
        <textarea name="zprava" rows={5} maxLength={5000} required />
      </label>
      <div className={styl.past} aria-hidden="true">
        <label>
          Nevyplňujte
          <input name="web" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <p role="alert" className={styl.chyba}>{chyba}</p>
      <button type="submit" className={styl.tlacitko} disabled={stav === "odesilam"}>
        {stav === "odesilam" ? "Odesílám…" : "Odeslat zprávu"}
      </button>
      <p className={styl.souhlas}>Údaje použiju jen k tomu, abych vám odpověděl. Zprávu doručuje služba Resend.</p>
    </form>
  );
}
