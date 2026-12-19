import styles from "./page.module.css";

// Smrk: základna v bodě x, y; v = výška
function smrk(x: number, y: number, v: number) {
  const s = v * 0.2;
  return `M${x} ${y - v}l${s * 0.6} ${v * 0.38}h${-s * 0.25}l${s * 0.5} ${v * 0.3}h${-s * 0.25}l${s * 0.5} ${v * 0.36}h${-s * 2.2}l${s * 0.5} ${-v * 0.36}h${-s * 0.25}l${s * 0.5} ${-v * 0.3}h${-s * 0.25}z`;
}

const stromy = [
  [30, 408, 120], [78, 412, 86], [118, 414, 142], [172, 410, 96], [1004, 400, 78], [1046, 398, 112], [1098, 396, 84],
  [1150, 398, 150], [1206, 400, 104], [1262, 402, 168], [1322, 404, 118], [1370, 408, 146], [1418, 412, 100],
];

export default function Beskydy() {
  return (
    <svg className={styles.hory} viewBox="0 0 1440 420" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Kresba Beskyd s vysílačem na Lysé hoře">
      <circle cx="372" cy="118" r="52" fill="#ffcc00" />
      <path fill="#a9c4e4" d="M0 236C120 200 210 176 330 190S520 232 640 196 840 128 960 150s190 64 300 44 130-30 180-34V420H0z" />
      {/* Lysá hora s vysílačem */}
      <path fill="#14161a" d="M782 34h4l3 60h6v44h-22V94h6z" />
      <path fill="#6f97cb" d="M0 300C140 262 240 262 360 246S600 150 744 130c60-8 110 2 170 34 100 54 190 92 310 84 90-6 150-28 216-36V420H0z" />
      <path fill="#5f88be" d="M784 128c50 0 90 14 130 36 100 54 190 92 310 84 90-6 150-28 216-36V420H1010C960 300 880 200 784 128z" />
      <path fill="#3563a3" d="M0 336c150-40 290-20 430-34s250-52 400-34 250 62 370 54 180-34 240-40V420H0z" />
      {/* Trail */}
      <path fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" d="M560 420c40-34 150-34 148-58s-96-16-84-38 84-18 96-40" />
      <path fill="#12233d" d="M0 384c120-24 230 14 360 20s190-6 300-2 220-20 360-22 290 20 420 14V420H0z" />
      <path fill="#12233d" d={stromy.map(([x, y, v]) => smrk(x, y, v)).join("")} />
    </svg>
  );
}
