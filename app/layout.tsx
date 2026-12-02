import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin", "latin-ext"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-heading",
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://liborplechac.cz"),
  title: "Libor Plecháč | COO, interim management, AI pro firmy",
  description:
    "Provozní a obchodní ředitel s praxí od roku 2006. Interim management od 1. 3. 2027, školení a nasazení AI ve firmách, zakladatel COO klubu.",
  openGraph: {
    title: "Libor Plecháč | Provoz, obchod a výsledky",
    description: "Interim COO, AI pro firmy a COO klub. Ostrava a celá ČR.",
    url: "https://liborplechac.cz",
    locale: "cs_CZ",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="cs" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>{children}</body>
    </html>
  );
}
