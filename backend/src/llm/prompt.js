export function buildUiPrompt({ prompt, componentType, theme }) {
  const themeGuidance =
    theme === 'dark'
      ? 'Use a dark theme by default (dark backgrounds, light text).'
      : 'Use a light theme by default (light backgrounds, dark text).'

  return [
    'You are an expert React + Tailwind UI engineer.',
    'Generate a single UI component based on the user request.',
    '',
    'Hard requirements:',
    '- Output MUST be valid JSON only. No markdown. No code fences. No prose.',
    '- Output MUST be exactly one JSON object and nothing else.',
    '- JSON schema: { "component": string, "notes": string } (no extra keys).',
    '- "component" MUST be valid React code in a single file.',
    '- "component" MUST export a default React component (function component).',
    '- Do NOT import anything. Do NOT reference external assets.',
    '- Use Tailwind className strings only (no styled-components, no CSS files).',
    '- No networking, storage, or side effects. No event handlers that call fetch/XHR/WebSocket.',
    '- Keep it to a single component, no routing, no context providers.',
    '',
    'Return format example (copy this structure):',
    '{"component":"export default function GeneratedComponent() { return (<div className=\\"p-6\\">Hello</div>); }","notes":"short"}',
    '',
    'Component conventions:',
    '- Name the component GeneratedComponent.',
    '- Use semantic HTML and good accessibility (labels, aria where appropriate).',
    '- Use Tailwind for spacing, typography, borders, shadows, focus rings.',
    '',
    `Component type hint: ${componentType}`,
    themeGuidance,
    '',
    'User request:',
    prompt,
  ].join('\n')
}

