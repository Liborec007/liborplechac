// Kontaktní formulář → e-mail přes Resend.
// Ve Vercelu: RESEND_API_KEY a KONTAKT_EMAIL (kam zprávy chodí).
// Adresa odesílatele onboarding@resend.dev doručuje jen na e-mail, na který je účet Resend založený.
const TEMATA = ["Interim management", "AI pro firmy", "COO klub", "Něco jiného"];

const chyba = (error: string, status: number) => Response.json({ error }, { status });

export async function POST(req: Request) {
  const klic = process.env.RESEND_API_KEY;
  const komu = process.env.KONTAKT_EMAIL;
  if (!klic || !komu) return chyba("Formulář je teď vypnutý. Napište mi prosím na LinkedIn.", 503);

  const data = await req.json().catch(() => null);
  const pole = (nazev: string, max: number) => {
    const v = data?.[nazev];
    return typeof v === "string" ? v.trim().slice(0, max + 1) : "";
  };

  // Skryté pole vyplní jen robot. Tváříme se, že je vše v pořádku.
  if (pole("web", 200)) return Response.json({ ok: true });

  const jmeno = pole("jmeno", 100).replace(/\s+/g, " ");
  const email = pole("email", 200);
  const telefon = pole("telefon", 30);
  const tema = pole("tema", 50);
  const zprava = pole("zprava", 5000);

  if (!jmeno || jmeno.length > 100) return chyba("Vyplňte prosím jméno.", 400);
  if (email.length > 200 || !/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(email))
    return chyba("Zkontrolujte prosím e-mail, nevypadá správně.", 400);
  // Aspoň 9 číslic, povolené jsou i mezery, +, pomlčky, tečky, lomítka a závorky
  if (telefon.length > 30 || !/^[\d\s+().\/-]+$/.test(telefon) || telefon.replace(/\D/g, "").length < 9)
    return chyba("Zkontrolujte prosím telefon, má mít aspoň 9 číslic.", 400);
  if (!TEMATA.includes(tema)) return chyba("Vyberte prosím téma.", 400);
  if (!zprava) return chyba("Napište prosím, co řešíte.", 400);
  if (zprava.length > 5000) return chyba("Zpráva je moc dlouhá. Zkraťte ji prosím pod 5 000 znaků.", 400);

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${klic}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: "Web liborplechac.cz <onboarding@resend.dev>",
        to: [komu],
        reply_to: email,
        subject: `${tema}: ${jmeno}`,
        text: `${zprava}\n\n---\nJméno: ${jmeno}\nE-mail: ${email}\nTelefon: ${telefon}\nTéma: ${tema}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (res.ok) return Response.json({ ok: true });
    console.error("Resend odmítl zprávu:", res.status);
  } catch {
    console.error("Resend neodpověděl");
  }
  return chyba("Zprávu se nepodařilo odeslat. Zkuste to prosím znovu, nebo mi napište na LinkedIn.", 502);
}
