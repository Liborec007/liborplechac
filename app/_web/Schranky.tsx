"use client";

import { useRef, useState } from "react";
import { cz } from "./cestina";
import { potize } from "./potize";
import { PREDVYPLNIT, type Predvyplneni } from "./temata";
import { HACEK } from "./Znak";
import styl from "./domu.module.css";

/** Stěna výdejních schránek. Na dvířkách je potíž, uvnitř jak ji řeším. */
export default function Schranky() {
  const [otevrene, setOtevrene] = useState<number[]>([0]);
  const dvirka = useRef<(HTMLButtonElement | null)[]>([]);
  const vnitrky = useRef<(HTMLDivElement | null)[]>([]);

  function otevrit(i: number) {
    setOtevrene((o) => [...o, i]);
    requestAnimationFrame(() => vnitrky.current[i]?.focus({ preventScroll: true }));
  }
  function zavrit(i: number) {
    setOtevrene((o) => o.filter((x) => x !== i));
    requestAnimationFrame(() => dvirka.current[i]?.focus({ preventScroll: true }));
  }
  function napsat(i: number) {
    const detail: Predvyplneni = { tema: potize[i].tema, zprava: `Řešíme tohle: „${potize[i].problem}“\n\n` };
    window.dispatchEvent(new CustomEvent(PREDVYPLNIT, { detail }));
  }

  return (
    <ul className={styl.schranky}>
      {potize.map((p, i) => {
        const je = otevrene.includes(i);
        return (
          <li key={p.problem} className={`${styl.schranka} ${je ? styl.otevrena : ""}`}>
            <div
              id={`schranka-${i}`}
              ref={(e) => { vnitrky.current[i] = e; }}
              tabIndex={-1}
              role="group"
              aria-label={p.nazev}
              className={styl.vnitrek}
              inert={!je}
            >
              <h3>{cz(p.nazev)}</h3>
              <p className={styl.reseni}>{cz(p.reseni)}</p>
              <p className={styl.opora}>{cz(`Opírám se o: ${p.zkusenost}.`)}</p>
              <p className={styl.akce}>
                <a href="#kontakt" onClick={() => napsat(i)}>Tohle řešíme, napsat</a>
                <button type="button" onClick={() => zavrit(i)} aria-label="Zavřít schránku">Zavřít</button>
              </p>
            </div>
            <button
              type="button"
              ref={(e) => { dvirka.current[i] = e; }}
              className={styl.dvirka}
              aria-expanded={je}
              aria-controls={`schranka-${i}`}
              tabIndex={je ? -1 : undefined}
              onClick={() => otevrit(i)}
            >
              <span>{cz(p.problem)}</span>
              <svg className={styl.klika} viewBox="0 -762 350 204" aria-hidden="true">
                <path d={HACEK} />
              </svg>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
