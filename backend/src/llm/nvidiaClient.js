function assertEnv(name) {
  const v = process.env[name]
  if (!v) throw new Error(`Missing required env var: ${name}`)
  return v
}

export async function callNvidiaChatCompletion(prompt) {
  const apiKey = assertEnv('NVIDIA_API_KEY')
  const baseUrl = (process.env.NVIDIA_BASE_URL || 'https://integrate.api.nvidia.com/v1').replace(/\/+$/, '')
  const model = process.env.NVIDIA_MODEL || 'meta/llama-3.1-8b-instruct'

  const url = `${baseUrl}/chat/completions`

  const resp = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      // NVIDIA is reporting missing `authorization`, so we use the Bearer scheme.
      Authorization: `Bearer ${apiKey}`,
      // Keep x-api-key as well for compatibility with other gateways.
      'x-api-key': apiKey,
    },
    body: JSON.stringify({
      model,
      messages: [
        {
          role: 'system',
          content:
            'Return only valid JSON. No markdown, no code fences, no extra text. Output must be exactly one JSON object.',
        },
        { role: 'user', content: prompt },
      ],
      temperature: 0.4,
      max_tokens: 2048,
    }),
  })

  const text = await resp.text()
  if (!resp.ok) {
    throw new Error(`NVIDIA error (${resp.status}): ${text}`)
  }

  let data
  try {
    data = JSON.parse(text)
  } catch {
    // Some gateways may return plain text; pass through to validator
    return text
  }

  const content = data?.choices?.[0]?.message?.content
  if (typeof content === 'string' && content.trim()) return content

  // Fallback: return whole JSON as string for extraction.
  return JSON.stringify(data)
}

