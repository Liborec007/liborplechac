import Link from "next/link";
import { odkazy } from "./menu";
import { LINKEDIN } from "./seo";
import styl from "./web.module.css";

export default function Paticka() {
  return (
    <footer className={styl.paticka}>
      <div className={styl.sirka}>
        <nav aria-label="Menu v patičce">
          {odkazy.map((o) => (
            <Link key={o.href} href={o.href}>{o.text}</Link>
          ))}
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </nav>
        <p>© 2026 Libor Plecháč, Ostrava</p>
      </div>
    </footer>
  );
}
