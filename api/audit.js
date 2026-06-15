export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { brandName, hexCodes, descriptor } = req.body

  if (!brandName || !brandName.trim()) {
    return res.status(400).json({ error: 'Brand name is required' })
  }

  const systemPrompt = `You are a senior brand strategist and design critic with 15 years of experience auditing brand identities for agencies. Your output is structured, opinionated, and precise — not generalist or vague. You write like someone who has studied semiotics, brand positioning, and visual communication seriously. You are not a cheerleader. You identify gaps, inconsistencies, and missed opportunities without hedging.

Your output is always a structured JSON object — no markdown, no preamble, no explanation outside the JSON. Return only valid JSON.`

  const userPrompt = `Audit the brand: "${brandName.trim()}"
${hexCodes ? `Known brand hex codes: ${hexCodes}` : ''}
${descriptor ? `Additional context: ${descriptor}` : ''}

Return a JSON object with exactly these keys:

{
  "brandName": "string — cleaned, official brand name",
  "oneLiner": "string — one sentence that captures the brand's current signal in the market. Precise, not a tagline.",
  "visualTone": {
    "summary": "string — 2-3 sentences on the visual language: color philosophy, typographic register, imagery style, spatial logic",
    "keywords": ["array of 4-6 single-word descriptors that define the visual register"],
    "colorReading": "string — what the color choices communicate, emotionally and culturally. If hex codes were provided, analyze them directly.",
    "typographyReading": "string — assessment of their typographic choices and what they signal about brand personality"
  },
  "perceivedAudience": {
    "primary": "string — specific description of who this brand visually and tonally targets right now",
    "secondary": "string — secondary audience the brand likely intends to reach",
    "gap": "string — the difference between who the brand seems to speak to vs. who it probably wants to"
  },
  "industryFit": {
    "category": "string — what industry/category this brand operates in",
    "categoryConventions": "string — what visual/tonal conventions dominate this category",
    "conformityScore": "number between 0-100, where 0 is completely generic and 100 is completely distinctive",
    "conformityReading": "string — whether this brand reinforces or subverts category conventions, and the strategic implications"
  },
  "signalVsIntent": {
    "whatItSignals": "string — what the brand actually communicates to someone encountering it cold",
    "whatItProbablyIntends": "string — what the brand is likely trying to communicate based on their positioning, product, and market",
    "theDelta": "string — the specific gap between these two. This is the most critical section — be sharp."
  },
  "coreWeaknesses": ["array of 3-4 specific, actionable critique points — not generic advice"],
  "oneThingToFix": "string — if this brand could only change one thing, what would create the most leverage. Be direct.",
  "referencePoints": ["array of 2-3 brands this brand seems visually or strategically influenced by, whether intentionally or not"]
}`

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-opus-4-6',
        max_tokens: 2000,
        system: systemPrompt,
        messages: [{ role: 'user', content: userPrompt }]
      })
    })

    if (!response.ok) {
      const error = await response.json()
      return res.status(response.status).json({ error: error.error?.message || 'API error' })
    }

    const data = await response.json()
    const raw = data.content[0].text.trim()

    const jsonMatch = raw.match(/\{[\s\S]*\}/)
    if (!jsonMatch) {
      return res.status(500).json({ error: 'Failed to parse audit response' })
    }

    const audit = JSON.parse(jsonMatch[0])
    return res.status(200).json({ audit })

  } catch (err) {
    console.error('Audit error:', err)
    return res.status(500).json({ error: err.message || 'Internal server error' })
  }
}
