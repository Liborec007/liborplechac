// Kresby k textům. Pravidlo: značky jsou spočítané (155 lékáren = 155 křížků)
// a oranžová je v každé kresbě jen jedna věc, ta, na které záleží.
import { mapa } from "./mapa";

const S = 1600;
const V = 900;
const smrk = "var(--smrk)";
const hacek = "var(--hacek)";

/** uzka = výřez 5 : 4 do záhlaví služby, ostatní kresby jsou 16 : 9 */
type Vlastnosti = { className?: string; popis?: string; uzka?: boolean };

function Platno({ className, popis, pozadi, vyrez, children }: Vlastnosti & { pozadi: string; vyrez?: string | false; children: React.ReactNode }) {
  return (
    <svg
      className={className}
      viewBox={vyrez || `0 0 ${S} ${V}`}
      preserveAspectRatio="xMidYMid slice"
      {...(popis ? { role: "img", "aria-label": popis } : { "aria-hidden": true })}
    >
      <rect width={S} height={V} fill={pozadi} />
      {children}
    </svg>
  );
}

/** Čtvereček o straně a, značky se skládají do jedné cesty */
const ctverec = (x: number, y: number, a: number) => `M${x} ${y}h${a}v${a}h${-a}z`;

/** Objednávky rostou, provoz jich stihne pořád pět za den. Oranžové už nikdo nezvládá včas. */
export function Rust(p: Vlastnosti) {
  const krok = 56;
  const kapacita = 5;
  const objednavky = [2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 5, 5, 5, 5, 6, 6, 7, 7, 8, 8, 9, 10, 11, 12, 13, 14, 15];
  const cesta = (ktere: (n: number) => boolean) =>
    objednavky
      .flatMap((kolik, i) =>
        Array.from({ length: kolik }, (_, n) => (ktere(n) ? ctverec(49 + i * krok, 826 - n * krok, 46) : "")),
      )
      .join("");
  return (
    <Platno {...p} pozadi="var(--kosile)">
      <path fill={smrk} d={cesta((n) => n < kapacita)} />
      <path fill={hacek} d={cesta((n) => n >= kapacita)} />
    </Platno>
  );
}

/** 1 + 154 = 155 lékáren */
export function Sit(p: Vlastnosti) {
  // Lékárnický křížek 36 × 36 od levého horního rohu
  const kriz = (x: number, y: number) => `M${x + 12} ${y}h12v12h12v12h-12v12h-12v-12h-12v-12h12z`;
  const zbytek = Array.from({ length: 154 }, (_, n) => kriz(634 + (n % 14) * 62, 123 + Math.floor(n / 14) * 62));
  return (
    <Platno {...p} pozadi="var(--mlha)">
      <path fill={smrk} d={zbytek.join("")} />
      <path fill={hacek} d={kriz(0, 0)} transform="translate(200 376) scale(4.1)" />
    </Platno>
  );
}

/** Mapa z teček, Česko oranžově */
export function Zeme(p: Vlastnosti) {
  return (
    <Platno {...p} pozadi={smrk}>
      <g fill="none" strokeLinecap="round" strokeWidth={13.5}>
        <path stroke="var(--mech)" d={mapa.DE + mapa.PL + mapa.AT + mapa.SK} />
        <path stroke={hacek} d={mapa.CZ} />
      </g>
    </Platno>
  );
}

/** Z mnoha poboček jedna, z té jedné pobočky jedna část */
export function Pobocky(p: Vlastnosti) {
  const k = 84;
  const x0 = 120;
  const y0 = 156;
  const [sx, sy] = [6, 2];
  const x = x0 + sx * k;
  const y = y0 + sy * k;
  const casti = ["prodej", "provoz", "logistika"];
  return (
    <Platno {...p} pozadi="var(--mlha)">
      <path fill={smrk} d={Array.from({ length: 49 }, (_, n) => ctverec(x0 + (n % 7) * k, y0 + Math.floor(n / 7) * k, 60)).join("")} />
      <path d={`M${x + 60} ${y}L920 156M${x + 60} ${y + 60}L920 720`} stroke={smrk} strokeWidth={3} />
      <rect x={x - 11} y={y - 11} width={82} height={82} fill="none" stroke={smrk} strokeWidth={5} />
      {casti.map((c, i) => (
        <g key={c}>
          <rect x={920} y={156 + i * 192} width={564} height={180} fill={i === 2 ? hacek : smrk} />
          <text x={952} y={156 + i * 192 + 108} fontSize={58} fontWeight={650} fill={i === 2 ? "var(--inkoust)" : "#fff"} fontFamily="var(--serif)">
            {c}
          </text>
        </g>
      ))}
    </Platno>
  );
}

/** Tabulka, kterou nikdo nečte, a v ní jeden řádek, na kterém záleží */
export function Report(p: Vlastnosti) {
  const radku = 15;
  const sloupce = [300, 150, 150, 150, 150, 190];
  // Délky zápisů v buňkách, ať to vypadá jako skutečná tabulka a ne jako mřížka
  const delka = (r: number, s: number) => 0.42 + (((r * 7 + s * 13 + r * s * 3) % 11) / 11) * 0.5;
  const vybrany = 9;
  let x = 128;
  const xs = sloupce.map((w) => {
    const z = x;
    x += w + 42;
    return z;
  });
  return (
    <Platno {...p} pozadi="var(--kosile)" vyrez={p.uzka && "0 32 1025 820"}>
      {Array.from({ length: radku }, (_, r) => {
        const y = 72 + r * 52;
        if (r === vybrany) return <rect key={r} x={96} y={y - 16} width={S - 96} height={56} fill={hacek} />;
        return (
          <path
            key={r}
            stroke={smrk}
            strokeWidth={r === 0 ? 22 : 14}
            d={sloupce
              .map((w, s) => {
                const d = Math.round(w * delka(r, s));
                return s === 0 ? `M${xs[s]} ${y + 12}h${d}` : `M${xs[s] + w - d} ${y + 12}h${d}`;
              })
              .join("")}
          />
        );
      })}
      <path
        stroke="var(--inkoust)"
        strokeWidth={14}
        d={sloupce
          .map((w, s) => {
            const d = Math.round(w * delka(vybrany, s));
            const y = 72 + vybrany * 52 + 12;
            return s === 0 ? `M${xs[s]} ${y}h${d}` : `M${xs[s] + w - d} ${y}h${d}`;
          })
          .join("")}
      />
    </Platno>
  );
}

/** Přepisování z jedné tabulky do druhé */
export function Prepis(p: Vlastnosti) {
  const k = 74;
  const levy = 110;
  const pravy = 1048;
  const y0 = 86;
  const bunka = (x: number, s: number, r: number) => [x + s * k, y0 + r * k + 30] as const;
  // [řádek vlevo, řádek vpravo]
  const spoje = [[0, 2], [1, 0], [2, 5], [4, 1], [5, 8], [6, 4], [8, 6], [9, 9]];
  const jeden = [3, 7];
  const krivka = ([a, b]: number[]) => {
    const [x1, y1] = bunka(levy, 6, a);
    const [x2, y2] = bunka(pravy, 0, b);
    return `M${x1 - 14} ${y1}C${x1 + 210} ${y1} ${x2 - 210} ${y2} ${x2} ${y2}`;
  };
  return (
    <Platno {...p} pozadi="var(--mlha)" vyrez={p.uzka && "251 15 1086 869"}>
      <path fill={smrk} d={Array.from({ length: 60 }, (_, n) => ctverec(levy + (n % 6) * k, y0 + Math.floor(n / 6) * k, 60)).join("")} />
      <path
        fill="none"
        stroke={smrk}
        strokeWidth={4}
        d={Array.from({ length: 60 }, (_, n) => ctverec(pravy + (n % 6) * k + 2, y0 + Math.floor(n / 6) * k + 2, 56)).join("")}
      />
      <path d={spoje.map(krivka).join("")} fill="none" stroke={smrk} strokeWidth={4} />
      <path d={krivka(jeden)} fill="none" stroke={hacek} strokeWidth={12} />
      <rect x={levy + 5 * k} y={y0 + jeden[0] * k} width={60} height={60} fill={hacek} />
      <rect x={pravy} y={y0 + jeden[1] * k} width={60} height={60} fill={hacek} />
    </Platno>
  );
}

/** Struktura firmy a místo, které na čas zaplním */
export function Struktura(p: Vlastnosti) {
  const w = 128;
  const h = 84;
  const n = p.uzka ? 2 : 3; // lidí na jednoho vedoucího
  const sirka = p.uzka ? 1125 : S;
  const krok = (sirka - 2 * 88 - w) / (3 * n - 1);
  const spodni = Array.from({ length: 3 * n }, (_, i) => 88 + i * krok);
  const stred = [0, 1, 2].map((i) => (spodni[i * n] + spodni[i * n + n - 1]) / 2);
  const vrch = (sirka - w) / 2;
  const cx = (x: number) => x + w / 2;
  return (
    <Platno {...p} pozadi="var(--mlha)" vyrez={p.uzka && "0 0 1125 900"}>
      <path
        fill="none"
        stroke={smrk}
        strokeWidth={4}
        d={
          `M${cx(vrch)} 180V300M${cx(stred[0])} 460V380H${cx(stred[2])}V460M${cx(vrch)} 300V460` +
          stred.map((s, i) => `M${cx(s)} 544V620M${cx(spodni[i * n])} 700V620H${cx(spodni[i * n + n - 1])}V700${n % 2 ? `M${cx(s)} 620V700` : ""}`).join("")
        }
      />
      <rect x={vrch} y={116} width={w} height={h} fill={smrk} />
      <rect x={vrch - 22} y={268} width={w + 44} height={h + 28} fill={hacek} />
      {stred.map((x) => <rect key={x} x={x} y={460} width={w} height={h} fill={smrk} />)}
      {spodni.map((x) => <rect key={x} x={x} y={700} width={w} height={h} fill={smrk} />)}
    </Platno>
  );
}

/** Čtyři stoly pro čtyři města, jedna židle je volná */
export function Stoly({ className, popis, vRade }: Vlastnosti & { vRade?: boolean }) {
  const mesta = ["Ostrava", "Brno", "Praha", "Plzeň"];
  const mista = vRade
    ? [[210, 210], [610, 210], [1010, 210], [1410, 210]]
    : [[230, 220], [640, 300], [240, 690], [650, 770]];
  return (
    <svg
      className={className}
      viewBox={vRade ? "0 0 1620 420" : "0 0 880 990"}
      {...(popis ? { role: "img", "aria-label": popis } : { "aria-hidden": true })}
    >
      {mista.map(([x, y], i) => (
        <g key={mesta[i]} transform={`translate(${x} ${y})`}>
          <circle r={128} fill={smrk} />
          {Array.from({ length: 8 }, (_, z) => (
            <rect
              key={z}
              x={-31}
              y={-196}
              width={62}
              height={42}
              fill={i === 0 && z === 1 ? hacek : "var(--jehlici)"}
              transform={`rotate(${z * 45 + (i % 2) * 22.5})`}
            />
          ))}
          <text textAnchor="middle" y={14} fontSize={44} fontWeight={650} fill="#fff" fontFamily="var(--serif)">
            {mesta[i]}
          </text>
        </g>
      ))}
    </svg>
  );
}
