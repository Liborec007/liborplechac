import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Red Bull - Kiki & Eli | liborplechac.cz',
  description: 'Vse o Red Bullu - historie, znacka, sponzori, varovani a kviz.',
}

export default function RedBullPage() {
  return (
    <main style={{ fontFamily: 'system-ui, Arial, sans-serif', background: '#0a0a0a', color: '#f0f0f0', minHeight: '100vh' }}>
      <section style={{ background: 'linear-gradient(135deg, #c0001a 0%, #e60020 40%, #f5c000 100%)', padding: '60px 20px', textAlign: 'center' }}>
        <div style={{ fontSize: 64, marginBottom: 8 }}>&#x1F402;</div>
        <h1 style={{ fontSize: 42, fontWeight: 900, color: '#fff', margin: 0 }}>RED BULL</h1>
        <p style={{ fontSize: 22, fontWeight: 700, color: '#ffe500', marginTop: 6 }}>KIKI &amp; ELI</p>
        <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.85)', marginTop: 12, maxWidth: 500, margin: '12px auto 0' }}>
          Vse o Red Bullu - historie, znacka, sponzori, rizika a kviz
          <br /><span style={{ fontSize: 13, opacity: 0.7 }}>Everything about Red Bull - history, brand, sponsors, risks & quiz</span>
        </p>
      </section>
      <div style={{ maxWidth: 860, margin: '0 auto', padding: '0 20px 60px' }}>
        <section style={{ marginTop: 40 }}>
          <h2 style={{ fontSize: 22, fontWeight: 700, color: '#ffe500', marginBottom: 20, borderBottom: '1px solid #222', paddingBottom: 12 }}>Znacka / Brand</h2>
          <p style={{ color: '#ccc', lineHeight: 1.75 }}><strong style={{ color: '#ffe500' }}>CZ:</strong> Logo Red Bullu zobrazuje dva cervene byky nad zlatym sluncem. Barvy: cervena #DA0A11 a zlata #F5C000. Slogan Red Bull gives you wings.</p>
          <p style={{ color: '#aaa', fontSize: 14, lineHeight: 1.75, marginTop: 8 }}><strong style={{ color: '#ffe500' }}>EN:</strong> The logo features two red bulls above a golden sun. Colors: red #DA0A11 and gold #F5C000.</p>
        </section>
        <section style={{ marginTop: 40 }}>
          <h2 style={{ fontSize: 22, fontWeight: 700, color: '#ffe500', marginBottom: 20, borderBottom: '1px solid #222', paddingBottom: 12 }}>Historie / History</h2>
          {[
            { year: '1976', cz: 'Chaleo Yoovidhya uvede na trh Krating Daeng v Thajsku - energeticky napoj pro delniky.', en: 'Chaleo Yoovidhya launches Krating Daeng in Thailand.' },
            { year: '1984', cz: 'Dietrich Mateschitz zkusi Krating Daeng a zjisti, ze mu pomaha s jet lagem.', en: 'Mateschitz tries Krating Daeng and finds it cures jet lag.' },
            { year: '1987', cz: 'Zakladaji Red Bull GmbH. Napoj uveden v Rakousku 1. dubna.', en: 'Red Bull GmbH founded. Drink launches in Austria on April 1st.' },
            { year: '1997', cz: 'Vstup na americky trh. Red Bull = synonymum energy drinku.', en: 'US market entry. Red Bull becomes synonymous with energy drinks.' },
            { year: '2012', cz: 'Felix Baumgartner skoci z 39 km - Red Bull Stratos. 8M lidi na YouTube.', en: 'Felix Baumgartner jumps from 39km - Red Bull Stratos. 8M+ YouTube viewers.' },
            { year: '2023', cz: 'Pres 12 miliard plechovek celosvetove. Znacka ve 175+ zemich.', en: '12 billion+ cans worldwide. Brand in 175+ countries.' },
          ].map((item, i) => (
            <div key={i} style={{ paddingLeft: 16, borderLeft: '3px solid #c0001a', marginBottom: 16 }}>
              <div style={{ fontWeight: 700, color: '#f5c000' }}>{item.year}</div>
              <p style={{ fontSize: 14, color: '#ccc', margin: '4px 0 2px' }}>{item.cz}</p>
              <p style={{ fontSize: 12, color: '#666', margin: 0 }}>{item.en}</p>
            </div>
          ))}
        </section>
        <section style={{ marginTop: 40 }}>
          <h2 style={{ fontSize: 22, fontWeight: 700, color: '#ffe500', marginBottom: 20, borderBottom: '1px solid #222', paddingBottom: 12 }}>Zakladatele / Founders</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
            <div style={{ background: '#1a1a1a', border: '1px solid #333', borderRadius: 12, padding: '20px 18px' }}>
              <div style={{ width: 48, height: 48, borderRadius: '50%', background: '#c0001a', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, marginBottom: 12 }}>DM</div>
              <div style={{ fontWeight: 700, color: '#fff' }}>Dietrich Mateschitz</div>
              <div style={{ fontSize: 12, color: '#666', marginBottom: 10 }}>1944-2022</div>
              <p style={{ fontSize: 13, color: '#ccc', lineHeight: 1.6, margin: 0 }}>Rakousky podnikatel, ktery privezl myslenku z Thajska a vybudoval globalni imperium. Spoluzakladatel a CEO.</p>
              <p style={{ fontSize: 12, color: '#666', margin: '4px 0 0' }}>Austrian entrepreneur who built a global empire from Krating Daeng.</p>
            </div>
            <div style={{ background: '#1a1a1a', border: '1px solid #333', borderRadius: 12, padding: '20px 18px' }}>
              <div style={{ width: 48, height: 48, borderRadius: '50%', background: '#f5c000', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, marginBottom: 12 }}>CY</div>
              <div style={{ fontWeight: 700, color: '#fff' }}>Chaleo Yoovidhya</div>
              <div style={{ fontSize: 12, color: '#666', marginBottom: 10 }}>1923-2012</div>
              <p style={{ fontSize: 13, color: '#ccc', lineHeight: 1.6, margin: 0 }}>Thajsky miliardar a farmaceut, tvurce puvodniho napoje Krating Daeng.</p>
              <p style={{ fontSize: 12, color: '#666', margin: '4px 0 0' }}>Thai billionaire, pharmacist, creator of Krating Daeng.</p>
            </div>
          </div>
        </section>
        <section style={{ marginTop: 40 }}>
          <h2 style={{ fontSize: 22, fontWeight: 700, color: '#ffe500', marginBottom: 20, borderBottom: '1px solid #222', paddingBottom: 12 }}>Sponzori a sport / Sponsors & Sport</h2>
          <p style={{ color: '#ccc', lineHeight: 1.75, marginBottom: 16 }}><strong style={{ color: '#ffe500' }}>CZ:</strong> Red Bull je jednim z nejvetsich sportovnich sponzoru sveta - buduje vlastni tymy misto klasicke reklamy.<br /><span style={{ fontSize: 13, color: '#888' }}><strong>EN:</strong> Red Bull builds its own teams and events rather than traditional advertising.</span></p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 10 }}>
            {[
              { icon: '&#x1F3CE;&#xFE0F;', name: 'Formule 1', detail: 'Red Bull Racing, RB' },
              { icon: '&#x26BD;', name: 'Fotbal', detail: 'Leipzig, Salzburg, NY' },
              { icon: '&#x1F3D2;', name: 'Ledni hokej', detail: 'Salzburg, Munchen' },
              { icon: '&#x1F3C4;', name: 'Extremni sporty', detail: 'Surf, skate, base jump' },
              { icon: '&#x1F3B5;', name: 'Hudba', detail: 'Red Bull Music Academy' },
              { icon: '&#x1FA82;', name: 'Letectvi', detail: 'Air Race, Flugtag' },
              { icon: '&#x1F9D7;', name: 'Cliff Diving', detail: 'World Series' },
              { icon: '&#x1F3AE;', name: 'Esports', detail: 'Red Bull Gaming' },
            ].map((s, i) => (
              <div key={i} style={{ background: '#1a1a1a', border: '1px solid #333', borderRadius: 10, padding: '12px 14px' }}>
                <div style={{ fontSize: 24, marginBottom: 4 }} dangerouslySetInnerHTML={{ __html: s.icon }} />
                <div style={{ fontWeight: 600, fontSize: 13, color: '#ffe500' }}>{s.name}</div>
                <div style={{ fontSize: 11, color: '#666', marginTop: 3 }}>{s.detail}</div>
              </div>
            ))}
          </div>
        </section>
        <section style={{ margin: '40px 0', background: 'linear-gradient(135deg, #1a0000, #2a0505)', border: '1px solid #8b0000', borderRadius: 14, padding: '28px 24px' }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: '#ff4444', marginBottom: 16 }}>Varovani / Warning</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
            <div>
              <p style={{ fontWeight: 600, color: '#ff6666', marginBottom: 8 }}>Cesky</p>
              <ul style={{ paddingLeft: 20, lineHeight: 2, color: '#ccc', fontSize: 14 }}>
                <li>Nevhodne pro deti, tehotne a kojici zeny.</li>
                <li>Nepijte s alkoholem - maskuje opilost.</li>
                <li>Nadmerna konzumace muze zpusobit palpitace srdce.</li>
                <li>Max: <strong>1 plechovka (250 ml) denne.</strong></li>
                <li>Vysoke mnozstvi cukru - az 27 g na plechovku.</li>
                <li>Nevhodne pro citlive na kofein.</li>
              </ul>
            </div>
            <div>
              <p style={{ fontWeight: 600, color: '#ff6666', marginBottom: 8 }}>English</p>
              <ul style={{ paddingLeft: 20, lineHeight: 2, color: '#aaa', fontSize: 14 }}>
                <li>Not suitable for children, pregnant or breastfeeding women.</li>
                <li>Do not mix with alcohol - masks intoxication.</li>
                <li>Excessive use may cause heart palpitations.</li>
                <li>Max: <strong>1 can (250 ml) per day.</strong></li>
                <li>High sugar - up to 27 g per can.</li>
                <li>Not suitable for caffeine-sensitive people.</li>
              </ul>
            </div>
          </div>
        </section>
        <section style={{ background: 'linear-gradient(135deg, #c0001a, #f5c000)', borderRadius: 16, padding: '36px 24px', textAlign: 'center', marginTop: 32 }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>&#x1F3C6;</div>
          <h2 style={{ fontSize: 28, fontWeight: 900, color: '#fff', margin: '0 0 8px' }}>Kviz o Red Bullu</h2>
          <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: 16, marginBottom: 6 }}>Otestuj co vis - ohodno Red Bull!</p>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13, marginBottom: 24 }}>Test your knowledge - rate Red Bull!</p>
          <a href="https://forms.gle/wjr8Tgcniu8SmjQW6" target="_blank" rel="noopener noreferrer"
            style={{ display: 'inline-block', background: '#fff', color: '#c0001a', fontWeight: 800, fontSize: 17, padding: '14px 36px', borderRadius: 50, textDecoration: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.3)' }}>
            Spustit kviz / Start Quiz
          </a>
        </section>
        <p style={{ textAlign: 'center', color: '#444', fontSize: 12, marginTop: 40 }}>Stranka vytvorena pro Kiki & Eli - liborplechac.cz</p>
      </div>
    </main>
  )
}
