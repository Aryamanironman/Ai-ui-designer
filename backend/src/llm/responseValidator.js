import { z } from 'zod'

const ModelResponse = z.object({
  component: z.string().min(1),
  notes: z.string().optional().default(''),
})

function extractFirstJsonObject(text) {
  // Find the first balanced {...} block.
  const start = text.indexOf('{')
  if (start === -1) return null

  let depth = 0
  for (let i = start; i < text.length; i++) {
    const ch = text[i]
    if (ch === '{') depth++
    else if (ch === '}') depth--
    if (depth === 0) return text.slice(start, i + 1)
  }
  return null
}

function extractCodeBlock(text) {
  // Prefer fenced blocks if present.
  const fence = text.match(/```(?:jsx|javascript|js|tsx|ts)?\s*([\s\S]*?)```/i)
  if (fence?.[1]) return fence[1].trim()
  return null
}

function looksLikeReactComponent(text) {
  return (
    /export\s+default\s+/m.test(text) ||
    /function\s+GeneratedComponent\s*\(/m.test(text) ||
    /return\s*\(\s*<[\s\S]+>\s*\)/m.test(text) ||
    /className\s*=/m.test(text) ||
    /<\w+[\s>]/m.test(text)
  )
}

function tryParseJsonLenient(text) {
  const candidates = []
  candidates.push(text)
  const firstObj = extractFirstJsonObject(text)
  if (firstObj) candidates.push(firstObj)

  for (const cand of candidates) {
    try {
      return JSON.parse(cand)
    } catch {
      // Try common “smart quote” fixes
      const fixed = cand
        .replace(/[\u201C\u201D]/g, '"')
        .replace(/[\u2018\u2019]/g, "'")
        .replace(/,\s*}/g, '}')
        .replace(/,\s*]/g, ']')
      try {
        return JSON.parse(fixed)
      } catch {
        // continue
      }
    }
  }
  return null
}

export function extractAndValidateModelJson(rawText) {
  const parsed = tryParseJsonLenient(rawText)
  if (!parsed) {
    // Fallback: accept raw code/text and try to recover a component.
    const fenced = extractCodeBlock(rawText)
    const candidate = (fenced ?? rawText).trim()
    if (looksLikeReactComponent(candidate)) {
      return { component: normalizeComponent(candidate), notes: 'Recovered from non-JSON model output.' }
    }
    throw new Error('Model did not return valid JSON.')
  }

  const validated = ModelResponse.safeParse(parsed)
  if (!validated.success) {
    // If the model returned a raw component under a different key, attempt recovery.
    if (typeof parsed?.component === 'string' && looksLikeReactComponent(parsed.component)) {
      return { component: normalizeComponent(parsed.component), notes: 'Recovered component from partial JSON.' }
    }
    throw new Error('Model JSON did not match expected schema.')
  }

  // Normalize to a single default-export component (helps renderer + Monaco).
  const component = normalizeComponent(validated.data.component)
  return { component, notes: validated.data.notes ?? '' }
}

function normalizeComponent(src) {
  const s = String(src).trim()
  // Strip common leading noise if present.
  const withoutImports = s.replace(/^\s*import[^\n]*\n/gm, '').trim()
  const cleaned = withoutImports
    .replace(/^\s*```(?:jsx|javascript|js|tsx|ts)?\s*/i, '')
    .replace(/\s*```$/m, '')
    .trim()

  if (cleaned.includes('export default')) return cleaned

  // If model returned just a function, wrap it.
  if (/function\s+GeneratedComponent\s*\(/.test(cleaned)) {
    return `${cleaned}\n\nexport default GeneratedComponent\n`
  }

  // Fallback: treat as body and create a component.
  return `export default function GeneratedComponent() {\n  return (\n    <div className=\"p-6 rounded-2xl border border-zinc-800 bg-zinc-900/40 text-zinc-100\">\n      <div className=\"text-sm\">Generated output was not a component. Please regenerate.</div>\n    </div>\n  )\n}\n`
}

