'use client'

import { useState } from 'react'

type Score = 'high' | 'mid'

interface Company {
  name: string
  sector: string
  employees: string
  location: string
  why: string
  score: Score
  contact_hint: string
}

type TabType = 'why' | 'email' | 'linkedin' | 'phone'

const AVATAR_COLORS = [
  { bg: '#E1F5EE', color: '#0F6E56' },
  { bg: '#E6F1FB', color: '#185FA5' },
  { bg: '#FAEEDA', color: '#854F0B' },
  { bg: '#EEEDFE', color: '#534AB7' },
  { bg: '#FAECE7', color: '#993C1D' },
]

async function callClaude(prompt: string, password: string): Promise<string> {
  const res = await fetch('/api/claude', {
    method: 'POST',
    // Hlavička smí obsahovat jen ASCII, heslo proto bez diakritiky
    headers: { 'Content-Type': 'application/json', 'x-eatsmart-password': password },
    body: JSON.stringify({ prompt }),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error)
  return data.content?.map((b: { text?: string }) => b.text ?? '').join('') ?? ''
}

export default function EatSmartPage() {
  const [password, setPassword] = useState('')
  const [city, setCity] = useState('')
  const [size, setSize] = useState('')
  const [sector, setSector] = useState('')
  const [companies, setCompanies] = useState<Company[]>([])
  const [loading, setLoading] = useState(false)
  const [openCard, setOpenCard] = useState<number | null>(null)
  const [activeTab, setActiveTab] = useState<Record<number, TabType>>({})
  const [generated, setGenerated] = useState<Record<string, string>>({})
  const [generating, setGenerating] = useState<Record<string, boolean>>({})

  async function searchCompanies() {
    if (!city.trim()) return
    setLoading(true)
    setCompanies([])
    setOpenCard(null)

    const sizeStr = size ? `, velikost ${size} zaměstnanců` : ''
    const sectorStr = sector ? `, sektor: ${sector}` : ''

    const prompt = `Jsi B2B obchodní analytik pro EatSmart – smart řešení firemního stravování (automatizované kantýny, inteligentní výdej jídla, IoT management). Provozujeme 80 lokací v ČR.

Úkol: Navrhni 8 konkrétních firem v oblasti "${city}"${sizeStr}${sectorStr}, které jsou ideálními kandidáty pro EatSmart. Firmy by měly mít 50+ zaměstnanců a potenciál pro modernizaci firemního stravování.

Odpověz POUZE ve formátu JSON (žádný text před nebo za):
{
  "companies": [
    {
      "name": "Název firmy",
      "sector": "Sektor podnikání",
      "employees": "odhad počtu zaměstnanců jako string",
      "location": "přesné místo v rámci ${city}",
      "why": "1-2 věty proč je pro EatSmart zajímavá",
      "score": "high nebo mid",
      "contact_hint": "tip na kontaktní osobu"
    }
  ]
}`

    try {
      const text = await callClaude(prompt, password)
      const clean = text.replace(/```json|```/g, '').trim()
      const parsed = JSON.parse(clean)
      setCompanies(parsed.companies ?? [])
    } catch (e) {
      alert(`Hledání se nepovedlo. ${e instanceof Error ? e.message : ''}`)
    }
    setLoading(false)
  }

  async function generate(i: number, type: 'email' | 'linkedin' | 'phone') {
    const key = `${i}-${type}`
    const c = companies[i]
    setGenerating(prev => ({ ...prev, [key]: true }))

    const prompts: Record<string, string> = {
      email: `Napiš krátký B2B oslovovací e-mail (max 150 slov) pro firmu "${c.name}" (${c.sector}, ${c.location}).
Produkt: EatSmart – smart firemní stravování, automatizované kantýny s IoT managementem. 80 lokací v ČR.
Kontakt: pravděpodobně ${c.contact_hint}.
Důvod relevance: ${c.why}
Tón: profesionální, konkrétní, bez marketingového balastu. Bez předmětu. Podpis: Libor Plecháč, COO, EatSmart.`,
      linkedin: `Napiš krátkou LinkedIn zprávu (max 60 slov) pro kontaktování osoby na pozici ${c.contact_hint} ve firmě "${c.name}".
Produkt: EatSmart – smart firemní stravování.
Tón: přátelský, přímý, ne prodejní.`,
      phone: `Napiš strukturovaný telefonní skript (3 části: otevření, hodnota, CTA) pro cold call do firmy "${c.name}" (${c.sector}).
Kontakt: ${c.contact_hint}.
Produkt: EatSmart – smart firemní stravování, IoT kantýny.
Důvod: ${c.why}
Max 120 slov. Přirozený mluvený jazyk.`,
    }

    try {
      const text = await callClaude(prompts[type], password)
      setGenerated(prev => ({ ...prev, [key]: text.trim() }))
    } catch (e) {
      alert(`Generování se nepovedlo. ${e instanceof Error ? e.message : ''}`)
    }
    setGenerating(prev => ({ ...prev, [key]: false }))
  }

  const tabs: { id: TabType; label: string }[] = [
    { id: 'why', label: 'Proč EatSmart' },
    { id: 'email', label: 'E-mail' },
    { id: 'linkedin', label: 'LinkedIn' },
    { id: 'phone', label: 'Telefonní skript' },
  ]

  return (
    <main style={{ maxWidth: 860, margin: '0 auto', padding: '2rem 1rem', fontFamily: 'system-ui, sans-serif' }}>
      <h1 style={{ fontSize: 22, fontWeight: 500, marginBottom: 4 }}>EatSmart — B2B prospector</h1>
      <p style={{ fontSize: 14, color: '#666', marginBottom: 24 }}>
        Zadej město nebo region a AI najde potenciální klienty pro smart firemní stravování.
      </p>

      <div style={{ background: '#fff', border: '0.5px solid #e0e0e0', borderRadius: 12, padding: 20, marginBottom: 24 }}>
        <input
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder="Heslo"
          aria-label="Heslo"
          autoComplete="current-password"
          style={{ width: '100%', marginBottom: 8, padding: '8px 12px', borderRadius: 8, border: '0.5px solid #ccc', fontSize: 14 }}
        />
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <input
            value={city}
            onChange={e => setCity(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && searchCompanies()}
            placeholder="Město nebo region (např. Ostrava, Praha 9)"
            style={{ flex: 1, minWidth: 180, padding: '8px 12px', borderRadius: 8, border: '0.5px solid #ccc', fontSize: 14 }}
          />
          <select
            value={size}
            onChange={e => setSize(e.target.value)}
            style={{ padding: '8px 12px', borderRadius: 8, border: '0.5px solid #ccc', fontSize: 14, background: '#fff', color: '#111' }}
          >
            <option value="">Velikost firmy</option>
            <option value="50–200">50–200 zaměstnanců</option>
            <option value="200–500">200–500 zaměstnanců</option>
            <option value="500+">500+ zaměstnanců</option>
          </select>
          <select
            value={sector}
            onChange={e => setSector(e.target.value)}
            style={{ padding: '8px 12px', borderRadius: 8, border: '0.5px solid #ccc', fontSize: 14, background: '#fff', color: '#111' }}
          >
            <option value="">Sektor</option>
            <option value="výroba">Výroba / průmysl</option>
            <option value="logistika">Logistika / distribuce</option>
            <option value="technologie">Technologie / IT</option>
            <option value="finance">Finance / pojišťovny</option>
            <option value="zdravotnictví">Zdravotnictví</option>
          </select>
          <button
            onClick={searchCompanies}
            disabled={loading || !city.trim()}
            style={{
              padding: '8px 20px', borderRadius: 8, border: 'none',
              background: loading || !city.trim() ? '#ccc' : '#111',
              color: '#fff', fontSize: 14, fontWeight: 500, cursor: loading ? 'not-allowed' : 'pointer'
            }}
          >
            {loading ? 'Hledám…' : 'Hledat klienty'}
          </button>
        </div>
        <p style={{ fontSize: 12, color: '#999', marginTop: 8 }}>
          Claude AI navrhne top firmy s potenciálem pro EatSmart.
        </p>
      </div>

      {companies.length > 0 && (
        <>
          <p style={{ fontSize: 13, color: '#666', marginBottom: 12 }}>
            {companies.length} potenciálních klientů — {city}
          </p>
          {companies.map((c, i) => {
            const av = AVATAR_COLORS[i % AVATAR_COLORS.length]
            const initials = c.name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase().slice(0, 2)
            const isOpen = openCard === i
            const tab = activeTab[i] ?? 'why'

            return (
              <div key={i} style={{ background: '#fff', border: '0.5px solid #e0e0e0', borderRadius: 12, marginBottom: 12, overflow: 'hidden' }}>
                <div
                  onClick={() => setOpenCard(isOpen ? null : i)}
                  style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 20px', cursor: 'pointer' }}
                >
                  <div style={{ width: 40, height: 40, borderRadius: '50%', background: av.bg, color: av.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 500, flexShrink: 0 }}>
                    {initials}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 15, fontWeight: 500, display: 'flex', alignItems: 'center', gap: 8 }}>
                      {c.name}
                      <span style={{ fontSize: 11, padding: '2px 8px', borderRadius: 20, background: c.score === 'high' ? '#EAF3DE' : '#FAEEDA', color: c.score === 'high' ? '#3B6D11' : '#854F0B' }}>
                        {c.score === 'high' ? 'Vysoký potenciál' : 'Střední potenciál'}
                      </span>
                    </div>
                    <div style={{ fontSize: 12, color: '#888', marginTop: 2 }}>
                      {c.sector} · {c.employees} zaměstnanců · {c.location}
                    </div>
                  </div>
                  <span style={{ color: '#aaa', fontSize: 18, transform: isOpen ? 'rotate(90deg)' : 'none', transition: 'transform 0.2s' }}>›</span>
                </div>

                {isOpen && (
                  <div style={{ borderTop: '0.5px solid #e0e0e0' }}>
                    <div style={{ display: 'flex', borderBottom: '0.5px solid #e0e0e0' }}>
                      {tabs.map(t => (
                        <button
                          key={t.id}
                          onClick={() => setActiveTab(prev => ({ ...prev, [i]: t.id }))}
                          style={{
                            padding: '10px 16px', fontSize: 13, fontWeight: 500, cursor: 'pointer',
                            background: 'none', border: 'none',
                            borderBottom: tab === t.id ? '2px solid #111' : '2px solid transparent',
                            color: tab === t.id ? '#111' : '#888'
                          }}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>

                    <div style={{ padding: '16px 20px' }}>
                      {tab === 'why' && (
                        <div style={{ fontSize: 13, lineHeight: 1.7, background: '#f7f7f7', borderRadius: 8, padding: 14 }}>
                          {c.why}
                          <br /><br />
                          <span style={{ color: '#888' }}>Kontaktní tip: {c.contact_hint}</span>
                        </div>
                      )}

                      {(tab === 'email' || tab === 'linkedin' || tab === 'phone') && (
                        <>
                          {generated[`${i}-${tab}`] ? (
                            <div style={{ position: 'relative' }}>
                              <pre style={{ fontSize: 13, lineHeight: 1.7, whiteSpace: 'pre-wrap', background: '#f7f7f7', borderRadius: 8, padding: 14, fontFamily: 'inherit' }}>
                                {generated[`${i}-${tab}`]}
                              </pre>
                              <button
                                onClick={() => navigator.clipboard.writeText(generated[`${i}-${tab}`])}
                                style={{ position: 'absolute', top: 8, right: 8, fontSize: 11, padding: '3px 10px', borderRadius: 6, border: '0.5px solid #ccc', background: '#fff', cursor: 'pointer', color: '#555' }}
                              >
                                Kopírovat
                              </button>
                            </div>
                          ) : (
                            <p style={{ fontSize: 13, color: '#aaa', textAlign: 'center', padding: '12px 0' }}>
                              Klikni níže pro vygenerování
                            </p>
                          )}
                          <button
                            onClick={() => generate(i, tab as 'email' | 'linkedin' | 'phone')}
                            disabled={generating[`${i}-${tab}`]}
                            style={{ marginTop: 10, fontSize: 13, padding: '6px 14px', borderRadius: 8, border: '0.5px solid #ccc', background: '#f7f7f7', cursor: 'pointer', color: '#444' }}
                          >
                            {generating[`${i}-${tab}`] ? 'Generuji…' : generated[`${i}-${tab}`] ? 'Přegenerovat ↗' : `Generovat ${tab === 'email' ? 'e-mail' : tab === 'linkedin' ? 'LinkedIn zprávu' : 'telefonní skript'} ↗`}
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </>
      )}
    </main>
  )
}
// force redeploy Thu Mar 19 14:36:33 CET 2026
