import { cz } from "./cestina";
import { kariera } from "./kariera";
import styl from "./stranky.module.css";

const OD = 2005;
const DO = 2027;
const misto = (rok: number) => `${((rok - OD) / (DO - OD)) * 100}%`;
const delka = (od: number, konec: number) => `${((konec - od) / (DO - OD)) * 100}%`;

/** Kariéra jako časová osa: vlevo co, vpravo kdy. Je vidět i souběh rolí. */
export default function Osa() {
  return (
    <ol className={styl.osa}>
      {kariera.map((k) => (
        <li key={k.obdobi} className={k.ted ? styl.ted : undefined}>
          <h3>
            {cz(k.role)}, <span>{cz(k.firma)}</span>
          </h3>
          <p>{cz(k.popis)}</p>
          <div className={styl.draha}>
            <span className={styl.pruh} style={{ left: misto(k.od), width: delka(k.od, k.do) }} />
            <span className={styl.obdobi} style={k.od > 2015 ? { right: `calc(100% - ${misto(k.do)})` } : { left: misto(k.od) }}>
              {k.obdobi}
            </span>
          </div>
        </li>
      ))}
    </ol>
  );
}
