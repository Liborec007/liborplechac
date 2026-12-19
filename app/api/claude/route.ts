import { createHash, timingSafeEqual } from 'node:crypto'
import { NextRequest, NextResponse } from 'next/server'

// Interní endpoint pro /eatsmart. Bez správného hesla (EATSMART_PASSWORD ve Vercelu)
// se ke Claude nic neodešle. Model a limity určuje server, ne prohlížeč.
const MODEL = 'claude-sonnet-5-5'
const MAX_TOKENS = 4000
const MAX_PROMPT_CHARS = 4000

const hash = (s: string) => createHash('sha256').update(s).digest()

export async function POST(req: NextRequest) {
  const password = process.env.EATSMART_PASSWORD
  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!password || !apiKey) {
    return NextResponse.json({ error: 'Nástroj je vypnutý.' }, { status: 503 })
  }

  const given = req.headers.get('x-eatsmart-password') ?? ''
  if (!timingSafeEqual(hash(given), hash(password))) {
    return NextResponse.json({ error: 'Nesprávné heslo.' }, { status: 401 })
  }

  const body = await req.json().catch(() => null)
  const prompt = body?.prompt
  if (typeof prompt !== 'string' || !prompt.trim() || prompt.length > MAX_PROMPT_CHARS) {
    return NextResponse.json({ error: 'Neplatný dotaz.' }, { status: 400 })
  }

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: MAX_TOKENS,
      messages: [{ role: 'user', content: prompt }],
    }),
  })

  if (!response.ok) {
    console.error('Claude API', response.status, await response.text())
    return NextResponse.json({ error: 'Claude teď neodpovídá.' }, { status: 502 })
  }
  return NextResponse.json(await response.json())
}
