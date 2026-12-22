// Stejný seznam kontroluje app/api/kontakt/route.ts. Při změně upravte obě místa.
export const temata = ["Interim management", "AI pro firmy", "COO klub", "Něco jiného"] as const;
export type Tema = (typeof temata)[number];

/** Schránky na úvodní stránce tím předvyplní formulář. */
export const PREDVYPLNIT = "predvyplnit-formular";
export type Predvyplneni = { tema: Tema; zprava: string };
