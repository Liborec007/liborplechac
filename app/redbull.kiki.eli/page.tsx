import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Red Bull - Kiki & Eli',
  description: 'Vse o Red Bullu - historie, znacka, sponzori, varovani a kviz.',
}

export default function RedBullPage() {
  return (
    <>
      <style>{`
        @font-face { font-family: 'Bull Text'; font-weight: 400; font-display: swap; src: url('https://rbds-static.redbull.com/@cosmos/foundation/latest/fonts/v5.002/BullText-Regular.woff2') format('woff2'); }
        @font-face { font-family: 'Bull Text'; font-weight: 500; font-display: swap; src: url('https://rbds-static.redbull.com/@cosmos/foundation/latest/fonts/v5.002/BullText-Medium.woff2') format('woff2'); }
        @font-face { font-family: 'Bull Text'; font-weight: 700; font-display: swap; src: url('https://rbds-static.redbull.com/@cosmos/foundation/latest/fonts/v5.002/BullText-Bold.woff2') format('woff2'); }
        @font-face { font-family: 'Bull VF'; font-weight: 100 900; font-display: swap; src: url('https://rbds-static.redbull.com/@cosmos/foundation/latest/fonts/v5.002/BullVAR.woff2') format('woff2'); }
        *{box-sizing:border-box;margin:0;padding:0;}
        .rb{font-family:'Bull Text','Helvetica Neue',Helvetica,Arial,sans-serif;background:#fff;color:#00162B;}
        .rb-nav{background:#00162B;padding:0 24px;display:flex;align-items:center;justify-content:space-between;height:56px;position:sticky;top:0;z-index:100;}
        .rb-nav-logo{display:flex;align-items:center;gap:10px;color:#fff;font-weight:700;font-size:17px;}
        .rb-nav-tag{background:#E8111A;color:#fff;font-size:11px;font-weight:700;padding:3px 10px;border-radius:2px;letter-spacing:1px;text-transform:uppercase;}
        .rb-hero{background:#00162B;color:#fff;padding:64px 24px 56px;text-align:center;position:relative;overflow:hidden;}
        .rb-hero::before{content:'';position:absolute;top:-60px;right:-60px;width:300px;height:300px;border-radius:50%;background:radial-gradient(circle,rgba(232,17,26,.15) 0%,transparent 70%);}
        .rb-eyebrow{font-size:11px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:#E8111A;margin-bottom:14px;}
        .rb-hero h1{font-family:'Bull VF','Bull Text',sans-serif;font-size:clamp(48px,10vw,88px);font-weight:900;line-height:1;letter-spacing:-2px;color:#fff;margin-bottom:14px;}
        .rb-hero h1 span{color:#E8111A;}
        .rb-hero-sub{font-size:15px;color:rgba(255,255,255,.65);max-width:460px;margin:0 auto 6px;line-height:1.6;}
        .rb-hero-en{font-size:12px;color:rgba(255,255,255,.35);max-width:460px;margin:0 auto;}
        .rb-bulls{font-size:48px;margin-bottom:18px;}
        .rb-wrap{max-width:900px;margin:0 auto;padding:0 24px 80px;}
        .rb-sec{margin-top:56px;}
        .rb-label{font-size:11px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:#E8111A;margin-bottom:8px;}
        .rb-sec h2{font-family:'Bull VF','Bull Text',sans-serif;font-size:26px;font-weight:800;color:#00162B;margin-bottom:20px;letter-spacing:-.5px;}
        .rb-bar{width:36px;height:3px;background:#E8111A;margin-bottom:24px;}
        .rb-t{font-size:15px;line-height:1.75;color:#1a2e45;margin-bottom:10px;}
        .rb-en{font-size:13px;line-height:1.6;color:#6b7e91;margin-bottom:18px;}
        .rb-brand-grid{display:grid;grid-template-columns:170px 1fr;gap:28px;align-items:start;}
        @media(max-width:600px){.rb-brand-grid{grid-template-columns:1fr;}}
        .rb-logo-box{background:#00162B;border-radius:10px;padding:20px;text-align:center;}
        .rb-colors{display:flex;gap:10px;flex-wrap:wrap;margin:14px 0;}
        .rb-chip{display:flex;align-items:center;gap:7px;font-size:12px;font-weight:500;color:#1a2e45;}
        .rb-swatch{width:20px;height:20px;border-radius:3px;border:1px solid rgba(0,0,0,.1);}
        .rb-tl{list-style:none;padding:0;}
        .rb-tl-item{display:grid;grid-template-columns:80px 1fr;gap:0 16px;position:relative;margin-bottom:0;}
        .rb-tl-item::before{content:'';position:absolute;left:68px;top:26px;bottom:-1px;width:1px;background:#e0e7ef;}
        .rb-tl-item:last-child::before{display:none;}
        .rb-tl-year{font-size:12px;font-weight:800;color:#E8111A;padding-top:5px;text-align:right;letter-spacing:.3px;line-height:1.3;}
        .rb-tl-dot{position:absolute;left:62px;top:7px;width:13px;height:13px;border-radius:50%;background:#E8111A;border:2px solid #fff;box-shadow:0 0 0 2px #E8111A;z-index:1;}
        .rb-tl-body{padding:3px 0 28px 18px;}
        .rb-tl-title{font-size:14px;font-weight:700;color:#00162B;margin-bottom:3px;}
        .rb-tl-cz{font-size:13px;line-height:1.7;color:#1a2e45;margin-bottom:3px;}
        .rb-tl-en{font-size:12px;line-height:1.55;color:#8a9aaa;}
        .rb-founders{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:18px;}
        .rb-card{border:1px solid #e0e7ef;border-radius:12px;padding:22px;position:relative;overflow:hidden;}
        .rb-card::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:#E8111A;}
        .rb-avatar{width:50px;height:50px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:17px;color:#fff;margin-bottom:12px;}
        .rb-name{font-size:16px;font-weight:700;color:#00162B;margin-bottom:2px;}
        .rb-years{font-size:12px;color:#8a9aaa;margin-bottom:10px;}
        .rb-sports-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(158px,1fr));gap:10px;}
        .rb-sport{border:1px solid #e0e7ef;border-radius:10px;padding:14px;transition:border-color .15s;}
        .rb-sport:hover{border-color:#E8111A;}
        .rb-sport-icon{font-size:24px;margin-bottom:6px;}
        .rb-sport-name{font-size:13px;font-weight:700;color:#00162B;margin-bottom:2px;}
        .rb-sport-detail{font-size:11px;color:#8a9aaa;line-height:1.5;}
        .rb-facts{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:12px;}
        .rb-fact{background:#f4f7fa;border-radius:10px;padding:14px;}
        .rb-fact-title{font-size:13px;font-weight:700;color:#00162B;margin-bottom:3px;}
        .rb-fact-cz{font-size:13px;line-height:1.6;color:#1a2e45;}
        .rb-fact-en{font-size:11px;color:#8a9aaa;margin-top:3px;}
        .rb-warn{background:#00162B;border-radius:14px;padding:30px 26px;margin-top:56px;}
        .rb-warn-title{font-family:'Bull VF','Bull Text',sans-serif;font-size:20px;font-weight:800;color:#fff;margin-bottom:4px;}
        .rb-warn-sub{font-size:12px;color:rgba(255,255,255,.4);margin-bottom:22px;}
        .rb-warn-cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:22px;}
        .rb-warn-lang{font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#E8111A;margin-bottom:10px;}
        .rb-warn ul{list-style:none;padding:0;}
        .rb-warn li{font-size:13px;line-height:1.8;color:rgba(255,255,255,.75);padding-left:14px;position:relative;}
        .rb-warn li::before{content:'—';position:absolute;left:0;color:#E8111A;font-weight:700;}
        .rb-warn li strong{color:#fff;}
        .rb-quiz{background:#E8111A;border-radius:14px;padding:40px 24px;text-align:center;margin-top:40px;}
        .rb-quiz-title{font-family:'Bull VF','Bull Text',sans-serif;font-size:30px;font-weight:900;color:#fff;letter-spacing:-1px;margin-bottom:8px;}
        .rb-quiz-sub{font-size:15px;color:rgba(255,255,255,.85);margin-bottom:4px;}
        .rb-quiz-en{font-size:12px;color:rgba(255,255,255,.45);margin-bottom:26px;}
        .rb-quiz-btn{display:inline-block;background:#00162B;color:#fff;font-family:'Bull Text',sans-serif;font-size:15px;font-weight:700;padding:13px 34px;border-radius:4px;text-decoration:none;letter-spacing:.5px;}
        .rb-footer{text-align:center;font-size:12px;color:#8a9aaa;margin-top:44px;padding-bottom:24px;}
      `}</style>
      <div className="rb">
        <nav className="rb-nav">
          <div className="rb-nav-logo">
            <svg width="30" height="20" viewBox="0 0 200 160"><circle cx="100" cy="105" r="42" fill="#FFD700"/><ellipse cx="62" cy="88" rx="36" ry="22" fill="#E8111A" transform="rotate(-18 62 88)"/><ellipse cx="138" cy="88" rx="36" ry="22" fill="#E8111A" transform="rotate(18 138 88)"/><circle cx="50" cy="78" r="4" fill="#fff"/><circle cx="150" cy="78" r="4" fill="#fff"/></svg>
            Red Bull
          </div>
          <span className="rb-nav-tag">Kiki &amp; Eli</span>
        </nav>
        <section className="rb-hero">
          <div className="rb-bulls">&#x1F402;&#x1F402;</div>
          <div className="rb-eyebrow">Kiki &amp; Eli presents</div>
          <h1>RED <span>BULL</span></h1>
          <p className="rb-hero-sub">Vše o Red Bullu — historie, značka, sponzoři, rizika a kvíz</p>
          <p className="rb-hero-en">Everything about Red Bull — history, brand, sponsors, risks & quiz</p>
        </section>
        <div className="rb-wrap">
          <section className="rb-sec">
            <div className="rb-label">Znacka / Brand</div>
            <h2>Identita Red Bullu</h2>
            <div className="rb-bar"/>
            <div className="rb-brand-grid">
              <div className="rb-logo-box">
                <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg"><circle cx="100" cy="105" r="42" fill="#FFD700"/><ellipse cx="62" cy="88" rx="36" ry="22" fill="#E8111A" transform="rotate(-18 62 88)"/><ellipse cx="25" cy="68" rx="14" ry="9" fill="#E8111A" transform="rotate(-25 25 68)"/><path d="M18 54 Q8 38 30 34" stroke="#E8111A" strokeWidth="6" fill="none" strokeLinecap="round"/><path d="M34 50 Q28 34 48 32" stroke="#E8111A" strokeWidth="6" fill="none" strokeLinecap="round"/><ellipse cx="138" cy="88" rx="36" ry="22" fill="#E8111A" transform="rotate(18 138 88)"/><ellipse cx="175" cy="68" rx="14" ry="9" fill="#E8111A" transform="rotate(25 175 68)"/><path d="M182 54 Q192 38 170 34" stroke="#E8111A" strokeWidth="6" fill="none" strokeLinecap="round"/><path d="M166 50 Q172 34 152 32" stroke="#E8111A" strokeWidth="6" fill="none" strokeLinecap="round"/><circle cx="50" cy="78" r="4" fill="#fff"/><circle cx="150" cy="78" r="4" fill="#fff"/></svg>
              </div>
              <div>
                <p className="rb-t"><strong>CZ:</strong> Logo Red Bullu zobrazuje dva cervene byky nad zlatym sluncem — symbol sily, energie a odvahy. Slogan <em>Red Bull vam dava kridla</em> je jednim z nejznamejsich reklamnich sloganu sveta.</p>
                <p className="rb-en"><strong>EN:</strong> The logo shows two red bulls facing each other above a golden sun — a symbol of strength, energy and courage. "Red Bull gives you wings" is one of the most recognized taglines in the world.</p>
                <div className="rb-colors">
                  <div className="rb-chip"><div className="rb-swatch" style={{background:'#E8111A'}}/><span>#E8111A — Red Bull Red</span></div>
                  <div className="rb-chip"><div className="rb-swatch" style={{background:'#00162B'}}/><span>#00162B — Red Bull Navy</span></div>
                  <div className="rb-chip"><div className="rb-swatch" style={{background:'#FFD700',border:'1px solid #ccc'}}/><span>#FFD700 — Gold</span></div>
                </div>
              </div>
            </div>
          </section>
          <section className="rb-sec">
            <div className="rb-label">Historie / History</div>
            <h2>Jak Red Bull dobyl svet</h2>
            <div className="rb-bar"/>
            <ol className="rb-tl">
              {[
                {year:'1956',title:'Puvodne inspirace',cz:'Thajsky obchodnik Chaleo Yoovidhya se zabyva farmaceucikou. Studuje energeticke napoje urcene pro delniky a ridice kamionu popularne v jihovychodni Asii.',en:'Thai businessman Chaleo Yoovidhya studies pharmacology of energy drinks popular among workers and truck drivers in Southeast Asia.'},
                {year:'1976',title:'Zrozeni Krating Daeng',cz:'Yoovidhya uvede na trh v Thajsku napoj Krating Daeng (cervenej gaur/buval). Napoj obsahuje taurin, kofein, cukr a vitaminy skupiny B. Rychle se stane oblibenym mezi delniky a ridici nakladnich aut.',en:'Yoovidhya launches Krating Daeng ("Red Gaur") in Thailand. Contains taurine, caffeine, sugar and B vitamins. Quickly becomes popular among workers and truck drivers.'},
                {year:'1984',title:'Dietrich Mateschitz prichazi',cz:'Rakusky marketingovy manazer Mateschitz cestuje do Thajska. Trpi silnym jet lagem — saha po Krating Daengu a jet lag zmizi. Okamzite vidi obchodni potencial v Evrope.',en:'Austrian marketing manager Mateschitz travels to Thailand. Suffering severe jet lag, he tries Krating Daeng — it disappears. He immediately sees business potential in Europe.'},
                {year:'1984–1987',title:'Tri roky priprav',cz:'Mateschitz a Yoovidhya zakladaji Red Bull GmbH (49 % kazdy). Mateschitz investuje vsechny uspory — 500 000 dolaru. Napoj upraven pro evropsky trh: karbonizace, mene sladky. Banky odmitaji pujcit — trh prej neexistuje.',en:'Mateschitz and Yoovidhya establish Red Bull GmbH (49% each). Mateschitz invests all savings — $500K. Drink reformulated for Europe: carbonated, less sweet. Banks refuse loans — they claim the market does not exist.'},
                {year:'1. 4. 1987',title:'Launch v Rakousku',cz:'Napoj uveden v Rakousku presne 1. dubna. Red Bull se stava prvnim energetickym napojem v Evrope. Cena je zamerme 3x vyssi nez Coca-Cola — luxusni positioning.',en:'Red Bull launches in Austria on April 1st — date chosen intentionally. Becomes first energy drink in Europe. Price deliberately set 3× higher than Coca-Cola — luxury positioning.'},
                {year:'1989–1993',title:'Skandaly a zakazy',cz:'Francie, Dansko a Norsko zakazuji Red Bull jako lecebny pripravek. Siri se famy, ze taurin pochazi z varlat byka. Zajem jen roste — zakazane veci pritahuji.',en:'France, Denmark and Norway ban Red Bull as a medicinal product. Rumors spread that taurine comes from bull testicles. Interest only grows — forbidden things attract attention.'},
                {year:'1992',title:'Expanze do stredni Evropy',cz:'Red Bull vstupuje do Madarska a Slovinska. Strategie: cilit na nocni kluby, studentske party a extremni sporty. Marketing jde mimo klasicke kanaly — studentsti ambasadori rozdavaji plechovky na kampusech.',en:'Red Bull enters Hungary and Slovenia. Strategy: target nightclubs, student parties and extreme sports. Marketing avoids traditional channels — student ambassadors hand out cans on campuses.'},
                {year:'1997',title:'Dobiti Ameriky',cz:'Red Bull vstupuje na americky trh. Do roku 2000 proda v USA pres miliardu plechovek rocne. Kategorie energetickych napoju — ktera prakticky neexistovala — se stava trhem hodnoty miliard dolaru.',en:'Red Bull enters the US. By 2000, sells over a billion cans annually. The energy drink category — which barely existed — becomes a multi-billion dollar market.'},
                {year:'1999–2004',title:'Vstup do Formule 1',cz:'Red Bull sponzoruje prvni tymyk F1. V roce 2004 koupi tym Jaguar Racing a prejmenuje ho na Red Bull Racing. Sebastian Vettel je podepsan do juniorskeho programu — svet se smejes.',en:'Red Bull sponsors its first F1 team. In 2004, buys Jaguar Racing and renames it Red Bull Racing. Sebastian Vettel signed to junior program — the world laughs.'},
                {year:'2010–2013',title:'Dominance F1',cz:'Sebastian Vettel s Red Bull Racing vyhrava ctyrikrat po sobe titul mistra sveta ridicem i konstrukterum (2010, 2011, 2012, 2013). Red Bull Racing se stava symbolem motorsportu.',en:'Vettel wins four consecutive drivers’ and constructors’ world championships with Red Bull Racing (2010–2013). Red Bull Racing becomes a motorsport icon.'},
                {year:'14. 10. 2012',title:'Red Bull Stratos — skok z vesmiru',cz:'Felix Baumgartner vyskocy z kapsle ve vysce 39 045 m. Prekonava rychlost zvuku volnym padem — 1 357 km/h. Pres 8 milionu lidi sleduje prenos zive na YouTube — tehdy rekord platformy.',en:'Felix Baumgartner jumps from 39,045 m. Breaks the sound barrier in freefall — 1,357 km/h. Over 8 million people watch live on YouTube — a platform record at the time.'},
                {year:'2021–2023',title:'Era Verstappena',cz:'Max Verstappen vyhrava s Red Bull Racing titul mistra sveta F1 tri roky za sebou (2021, 2022, 2023). V roce 2023 tym dosahne neprekonatelnych 21 vitezstvi z 22 zavodu sezony.',en:'Max Verstappen wins three consecutive F1 world titles with Red Bull Racing. In 2023, the team achieves an unprecedented 21 wins from 22 races in the season.'},
                {year:'2023',title:'Globalni imperium',cz:'Red Bull proda rekordnich 12,1 miliardy plechovek. Trzby presahnou 10 miliard eur. Znacka pusobi ve 175+ zemich. Zamestnava pres 15 000 lidi po celem svete.',en:'Red Bull sells a record 12.1 billion cans. Revenue exceeds €10 billion. The brand operates in 175+ countries, employing over 15,000 people worldwide.'},
              ].map((item,i)=>(
                <li key={i} className="rb-tl-item">
                  <div className="rb-tl-year">{item.year}</div>
                  <div className="rb-tl-dot"/>
                  <div className="rb-tl-body">
                    <div className="rb-tl-title">{item.title}</div>
                    <div className="rb-tl-cz">{item.cz}</div>
                    <div className="rb-tl-en">{item.en}</div>
                  </div>
                </li>
              ))}
            </ol>
          </section>
          <section className="rb-sec">
            <div className="rb-label">Zakladatele / Founders</div>
            <h2>Dva muzi, jeden napad</h2>
            <div className="rb-bar"/>
            <div className="rb-founders">
              <div className="rb-card">
                <div className="rb-avatar" style={{background:'#E8111A'}}>DM</div>
                <div className="rb-name">Dietrich Mateschitz</div>
                <div className="rb-years">20. 5. 1944 — 22. 10. 2022 · Rakousko</div>
                <p className="rb-t">Studoval management ve Vidni, pracoval v Procter & Gamble a Blendax. V Thajsku v roce 1984 objevil Krating Daeng. Stravil 3 roky presvedicovanim bank. Vlozil vsechny uspory — 500 000 dolaru. V dobe smrti byl jednim z nejbohatsi Rakusanu s majetkem pres 27 miliard dolaru.</p>
                <p className="rb-en">Studied management in Vienna, worked at P&G and Blendax. Discovered Krating Daeng in Thailand in 1984. Spent 3 years convincing banks. Invested all savings — $500K. Net worth exceeded $27B at time of death.</p>
              </div>
              <div className="rb-card">
                <div className="rb-avatar" style={{background:'#00162B'}}>CY</div>
                <div className="rb-name">Chaleo Yoovidhya</div>
                <div className="rb-years">17. 3. 1923 — 17. 3. 2012 · Thajsko</div>
                <p className="rb-t">Naroz v chude rodine cinskych pristehovalcu. Zaciinal jako prodavac leku, postupne budoval farmaceutickou firmu TC Pharmaceuticals. V 70. letech formuloval Krating Daeng pro thajske delniky. Forbes odhadoval jeho jmeni na 5 miliard dolaru.</p>
                <p className="rb-en">Born to poor Chinese immigrant family. Built TC Pharmaceuticals from scratch. Formulated Krating Daeng for Thai workers in the 70s. Forbes estimated net worth at $5B at time of death.</p>
              </div>
            </div>
          </section>
          <section className="rb-sec">
            <div className="rb-label">Sponzori a sport / Sponsors & Sport</div>
            <h2>Nereknami reklama</h2>
            <div className="rb-bar"/>
            <p className="rb-t"><strong>CZ:</strong> Red Bull nevyuziva klasickou reklamu — misto toho buduje vlastni sporty, tymy, eventy a medialni obsah. Rocni marketingovy rozpocet je pres 2 miliardy eur — vice nez 30 % trzeb.</p>
            <p className="rb-en"><strong>EN:</strong> Red Bull avoids traditional advertising — it builds its own sports, teams, events and media content. Annual marketing budget exceeds €2 billion — over 30% of revenue.</p>
            <div className="rb-sports-grid">
              {[
                {icon:'&#x1F3CE;&#xFE0F;',name:'Formule 1',detail:'Red Bull Racing (4x konstrukteri), Scuderia AlphaTauri / Visa RB'},
                {icon:'&#x26BD;',name:'Fotbal',detail:'RB Leipzig, FC Red Bull Salzburg, NY Red Bulls, Red Bull Bragantino'},
                {icon:'&#x1F3D2;',name:'Ledni hokej',detail:'EC Red Bull Salzburg, EHC Red Bull Munchen'},
                {icon:'&#x1F3C4;',name:'Extremni sporty',detail:'Surfing, skateboarding, freeski, snowboard, motocross'},
                {icon:'&#x1F3B5;',name:'Hudba & kultura',detail:'Red Bull Music Academy, Red Bull Records, Red Bull Radio'},
                {icon:'&#x2708;&#xFE0F;',name:'Letectvi',detail:'Red Bull Air Race World Championship, Red Bull Flugtag'},
                {icon:'&#x1F9D7;',name:'Cliff Diving',detail:'Red Bull Cliff Diving World Series (od 2009)'},
                {icon:'&#x1F3AE;',name:'Esports',detail:'Red Bull Gaming, Red Bull Wololo (Age of Empires)'},
                {icon:'&#x1F3C3;',name:'Atletika',detail:'Red Bull 400 (nejtezsi sprint sveta), Red Bull X-Alps'},
                {icon:'&#x1F4FA;',name:'Media',detail:'Red Bull Media House — TV, filmy, magazine Red Bulletin'},
              ].map((s,i)=>(
                <div key={i} className="rb-sport">
                  <div className="rb-sport-icon" dangerouslySetInnerHTML={{__html:s.icon}}/>
                  <div className="rb-sport-name">{s.name}</div>
                  <div className="rb-sport-detail">{s.detail}</div>
                </div>
              ))}
            </div>
          </section>
          <section className="rb-sec">
            <div className="rb-label">Zajimavosti / Fun Facts</div>
            <h2>Veci ktere jste nevedeli</h2>
            <div className="rb-bar"/>
            <div className="rb-facts">
              {[
                {title:'Kofein jako kava',cz:'Jedna plechovka 250 ml obsahuje 80 mg kofeinu — stejne jako prumerny salek espressa.',en:'One 250 ml can contains 80 mg of caffeine — same as an average espresso.'},
                {title:'Zamerme mala plechovka',cz:'Mateschitz odmitl standardni 330 ml format. Mensi plechovka pusobi exkluzivneji a zduraznuje koncentraci napoje.',en:'Mateschitz refused the standard 330 ml format. The smaller can feels more exclusive and emphasizes concentration.'},
                {title:'Taurin neni z byka',cz:'Taurin je aminokyselina pojmenovana po latinsky "Taurus" (byk). V Red Bullu je synteticky — nevyrabi se z dobytka.',en:'Taurine is named after Latin "Taurus" (bull). In Red Bull it’s synthetic — not derived from cattle.'},
                {title:'Thajska verze je jina',cz:'Originalni Krating Daeng je sladsi, neni syceny a prodava se v 150 ml lahvickach. Stale dominuje thajskemu trhu.',en:'Original Krating Daeng is sweeter, uncarbonated and sold in 150 ml bottles. Still dominates the Thai market.'},
                {title:'Zakaz ve Francii 12 let',cz:'Francie zakazovala Red Bull 1996–2008 kvuli obavam z taurinu. Studie zadne riziko nenasl.',en:'France banned Red Bull from 1996–2008 over fears about taurine. Studies found no risks.'},
                {title:'2 vlastni letadla',cz:'Red Bull vlastni Boeing 767 a historicky DC-6 natreny v barvach F1 tymu. Letaji na PR akce po celem svete.',en:'Red Bull owns a Boeing 767 and a historic DC-6 painted in F1 team colors, flying to PR events worldwide.'},
                {title:'Recyklovany hlinik',cz:'Plechovka je z 70 % recyklovaneho hliniku. Vyroba tuny recyklovaneho hliniku usetri 95 % energie.',en:'The can is made from 70% recycled aluminium. One tonne of recycled aluminium saves 95% of energy vs. primary production.'},
                {title:'500 milionu dolaru na reklamu rocne',cz:'Red Bull utrati pres 500 milionu dolaru rocne na sponzoring, eventy a obsah — bez jedine klasicke TV reklamy.',en:'Red Bull spends $500M+ annually on sponsorships, events and content — without a single traditional TV ad.'},
              ].map((f,i)=>(
                <div key={i} className="rb-fact">
                  <div className="rb-fact-title">{f.title}</div>
                  <div className="rb-fact-cz">{f.cz}</div>
                  <div className="rb-fact-en">{f.en}</div>
                </div>
              ))}
            </div>
          </section>
          <section className="rb-warn">
            <div className="rb-warn-title">&#x26A0;&#xFE0F; Varovani / Warning</div>
            <div className="rb-warn-sub">Dulezite informace pred konzumaci · Important information before consumption</div>
            <div className="rb-warn-cols">
              <div>
                <div className="rb-warn-lang">&#x1F1E8;&#x1F1FF; Cesky</div>
                <ul>
                  <li>Nevhodne pro deti, tehotne a kojici zeny.</li>
                  <li>Nepijte s alkoholem — maskuje priznaky opilosti.</li>
                  <li>Nadmerna konzumace muze zpusobit palpitace srdce.</li>
                  <li>Max. doporucena davka: <strong>1 plechovka (250 ml) denne.</strong></li>
                  <li>Vysoky obsah cukru — az 27 g na plechovku.</li>
                  <li>Kofein s fyzickou zatezi muze zvysit srdechi frekvenci.</li>
                  <li>Nevhodne pro citlive na kofein nebo s kardiovask. problémy.</li>
                  <li>Nekonzumujte vice nez 2 plechovky denne.</li>
                </ul>
              </div>
              <div>
                <div className="rb-warn-lang">&#x1F1EC;&#x1F1E7; English</div>
                <ul>
                  <li>Not suitable for children, pregnant or breastfeeding women.</li>
                  <li>Do not mix with alcohol — masks signs of intoxication.</li>
                  <li>Excessive consumption may cause heart palpitations.</li>
                  <li>Max. recommended dose: <strong>1 can (250 ml) per day.</strong></li>
                  <li>High sugar content — up to 27 g per can.</li>
                  <li>Caffeine with physical activity may raise heart rate.</li>
                  <li>Not suitable for caffeine-sensitive people or cardiovascular issues.</li>
                  <li>Do not consume more than 2 cans per day.</li>
                </ul>
              </div>
            </div>
          </section>
          <section className="rb-quiz">
            <div className="rb-quiz-title">Kviz o Red Bullu &#x1F3C6;</div>
            <p className="rb-quiz-sub">Otestuj co vis — ohodno Red Bull!</p>
            <p className="rb-quiz-en">Test your knowledge — rate Red Bull!</p>
            <a href="https://forms.gle/wjr8Tgcniu8SmjQW6" target="_blank" rel="noopener noreferrer" className="rb-quiz-btn">
              Spustit kviz / Start Quiz &#x2192;
            </a>
          </section>
          <div className="rb-footer">Stranka vytvorena pro Kiki &amp; Eli · liborplechac.cz</div>
        </div>
      </div>
    </>
  )
}
