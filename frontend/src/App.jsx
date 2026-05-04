import { useMemo, useState } from 'react'
import { PromptInput } from './components/PromptInput.jsx'
import { Controls } from './components/Controls.jsx'
import { PreviewPanel } from './components/PreviewPanel.jsx'
import { CodePanel } from './components/CodePanel.jsx'
import { generateUi } from './utils/ai.js'

const DEFAULT_PROMPT =
  'A modern login card with email + password inputs, a "Sign in" button, and a "Forgot password?" link. Rounded corners, subtle border, and a small brand header.'

export default function App() {
  const [prompt, setPrompt] = useState(DEFAULT_PROMPT)
  const [componentType, setComponentType] = useState('card')
  const [theme, setTheme] = useState('dark')

  const [code, setCode] = useState('')
  const [notes, setNotes] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [activeTab, setActiveTab] = useState('preview') // 'preview' | 'code'

  const canGenerate = prompt.trim().length > 0 && !loading

  const request = useMemo(
    () => ({
      prompt,
      componentType,
      theme,
    }),
    [prompt, componentType, theme],
  )

  async function onGenerate() {
    setLoading(true)
    setError('')
    try {
      const res = await generateUi(request)
      setCode(res.component ?? '')
      setNotes(res.notes ?? '')
      setActiveTab('preview')
    } catch (e) {
      setError(e?.message || 'Failed to generate UI.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative min-h-full overflow-hidden" style={{ background: '#06030f', color: '#f1f0ff' }}>
      {/* Ambient orbs */}
      <div
        className="orb animate-pulse-glow"
        style={{ width: 600, height: 600, background: 'radial-gradient(circle, rgba(109,40,217,0.35), transparent 70%)', top: -200, left: -200 }}
      />
      <div
        className="orb animate-pulse-glow"
        style={{ width: 500, height: 500, background: 'radial-gradient(circle, rgba(236,72,153,0.2), transparent 70%)', bottom: -150, right: -150, animationDelay: '1.2s' }}
      />
      <div
        className="orb"
        style={{ width: 300, height: 300, background: 'radial-gradient(circle, rgba(34,211,238,0.1), transparent 70%)', top: '40%', right: '20%' }}
      />

      {/* Subtle grid overlay */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage: 'linear-gradient(rgba(139,92,246,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.04) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col gap-5 px-4 py-6">
        {/* Header */}
        <header className="animate-fade-up flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {/* Logo mark */}
            <div className="relative flex items-center justify-center" style={{ width: 40, height: 40 }}>
              <div className="animate-spin-slow absolute inset-0 rounded-full" style={{ background: 'conic-gradient(from 0deg, #7c3aed, #ec4899, #06b6d4, #7c3aed)' }} />
              <div className="relative flex items-center justify-center rounded-full" style={{ width: 32, height: 32, background: '#06030f' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="url(#g1)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <defs>
                    <linearGradient id="g1" x1="0" y1="0" x2="24" y2="24">
                      <stop offset="0%" stopColor="#a78bfa" />
                      <stop offset="100%" stopColor="#f472b6" />
                    </linearGradient>
                  </defs>
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </div>
            </div>
            <div>
              <div className="gradient-text text-xl font-bold tracking-tight">AI UI Designer</div>
              <div className="text-xs" style={{ color: 'rgba(167,139,250,0.7)' }}>Prompt → React + Tailwind in seconds</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="badge rounded-full px-3 py-1 text-xs font-medium">
              ✨ Sandboxed Preview
            </span>
            <span className="badge rounded-full px-3 py-1 text-xs font-medium">
              🤖 NVIDIA LLM
            </span>
          </div>
        </header>

        {/* Main grid */}
        <div className="grid flex-1 animate-fade-up grid-cols-1 gap-5 md:grid-cols-2" style={{ animationDelay: '0.1s' }}>
          {/* ── Left: Input Panel ── */}
          <div className="flex flex-col gap-4">
            <div className="glass-card flex flex-col gap-4 rounded-2xl p-5">
              {/* Prompt label */}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold" style={{ color: '#e2d9ff' }}>Describe your component</span>
                    <span className="rounded-full px-2 py-0.5 text-[10px] font-medium" style={{ background: 'rgba(139,92,246,0.15)', color: '#c4b5fd' }}>
                      GPT-powered
                    </span>
                  </div>
                  <div className="mt-0.5 text-xs" style={{ color: 'rgba(167,139,250,0.6)' }}>
                    Start simple — a card, form, table, or navbar.
                  </div>
                </div>

                <button
                  type="button"
                  id="generate-btn"
                  onClick={onGenerate}
                  disabled={!canGenerate}
                  className="btn-generate flex shrink-0 items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold text-white"
                >
                  {loading ? (
                    <>
                      <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" strokeLinecap="round" />
                      </svg>
                      Generating…
                    </>
                  ) : (
                    <>
                      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                      </svg>
                      Generate
                    </>
                  )}
                </button>
              </div>

              <PromptInput value={prompt} onChange={setPrompt} />

              <Controls
                theme={theme}
                onThemeChange={setTheme}
                componentType={componentType}
                onComponentTypeChange={setComponentType}
                onRegenerate={onGenerate}
                canRegenerate={!!code && !loading}
              />

              {error && (
                <div
                  className="animate-fade-up rounded-xl p-3 text-sm"
                  style={{ background: 'rgba(220,38,38,0.12)', border: '1px solid rgba(220,38,38,0.3)', color: '#fca5a5' }}
                >
                  ⚠️ {error}
                </div>
              )}

              {notes && (
                <div
                  className="animate-fade-up rounded-xl p-3 text-xs"
                  style={{ background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.2)', color: '#c4b5fd' }}
                >
                  💡 {notes}
                </div>
              )}
            </div>

            {/* Tips card */}
            <div
              className="rounded-2xl p-4 text-xs"
              style={{ background: 'rgba(139,92,246,0.06)', border: '1px solid rgba(139,92,246,0.12)', color: 'rgba(196,181,253,0.7)' }}
            >
              <div className="mb-2 font-semibold" style={{ color: '#c4b5fd' }}>💡 Pro tips</div>
              <ul className="flex flex-col gap-1 pl-2">
                <li>• Keep prompts component-scoped (no routing, no data fetching)</li>
                <li>• Specify colors, sizes, or layout details for better results</li>
                <li>• Edit the generated code directly in the Code tab</li>
              </ul>
            </div>
          </div>

          {/* ── Right: Preview + Code ── */}
          <div className="flex flex-col gap-4">
            <div className="glass-card flex flex-col rounded-2xl p-5">
              {/* Tab bar */}
              <div className="mb-4 flex items-center gap-1 rounded-xl p-1" style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(139,92,246,0.12)' }}>
                <button
                  type="button"
                  id="preview-tab"
                  onClick={() => setActiveTab('preview')}
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-all duration-200"
                  style={activeTab === 'preview'
                    ? { background: 'linear-gradient(135deg, rgba(124,58,237,0.5), rgba(168,85,247,0.4))', color: '#e2d9ff', boxShadow: '0 0 12px rgba(139,92,246,0.3)' }
                    : { color: 'rgba(196,181,253,0.5)' }
                  }
                >
                  <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="3" width="20" height="14" rx="2" />
                    <path d="M8 21h8M12 17v4" />
                  </svg>
                  Live Preview
                </button>
                <button
                  type="button"
                  id="code-tab"
                  onClick={() => setActiveTab('code')}
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-all duration-200"
                  style={activeTab === 'code'
                    ? { background: 'linear-gradient(135deg, rgba(124,58,237,0.5), rgba(168,85,247,0.4))', color: '#e2d9ff', boxShadow: '0 0 12px rgba(139,92,246,0.3)' }
                    : { color: 'rgba(196,181,253,0.5)' }
                  }
                >
                  <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="16 18 22 12 16 6" />
                    <polyline points="8 6 2 12 8 18" />
                  </svg>
                  Code
                  {code && <span className="rounded-full px-1.5 py-0.5 text-[9px]" style={{ background: 'rgba(139,92,246,0.25)', color: '#a78bfa' }}>JSX</span>}
                </button>
              </div>

              {/* Panel body */}
              <div className="flex-1">
                {activeTab === 'preview' && (
                  <div className="animate-fade-up">
                    <div className="mb-2 flex items-center justify-between">
                      <div className="text-xs" style={{ color: 'rgba(167,139,250,0.6)' }}>
                        {code ? '✅ Rendered in sandboxed iframe' : 'Waiting for generation…'}
                      </div>
                    </div>
                    <PreviewPanel theme={theme} code={code} />
                  </div>
                )}
                {activeTab === 'code' && (
                  <div className="animate-fade-up">
                    <CodePanel code={code} onChange={setCode} />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer
          className="animate-fade-up text-center text-xs"
          style={{ animationDelay: '0.2s', color: 'rgba(139,92,246,0.5)' }}
        >
          AI UI Designer · Preview is sandboxed · Code is yours to keep
        </footer>
      </div>
    </div>
  )
}
