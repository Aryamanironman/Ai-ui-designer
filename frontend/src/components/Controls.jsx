const COMPONENT_TYPES = [
  { id: 'card', label: '🃏 Card' },
  { id: 'form', label: '📝 Form' },
  { id: 'table', label: '📊 Table' },
  { id: 'navbar', label: '🧭 Navbar' },
  { id: 'pricing', label: '💎 Pricing' },
  { id: 'dashboard', label: '📈 Dashboard' },
  { id: 'modal', label: '🗔 Modal' },
  { id: 'hero', label: '🚀 Hero' },
]

export function Controls({
  theme,
  onThemeChange,
  componentType,
  onComponentTypeChange,
  onRegenerate,
  canRegenerate,
}) {
  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {/* Theme Toggle */}
        <div>
          <div className="mb-1.5 text-xs font-medium" style={{ color: 'rgba(196,181,253,0.7)' }}>Theme</div>
          <div
            className="inline-flex w-full rounded-xl p-1"
            style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(139,92,246,0.15)' }}
          >
            <button
              type="button"
              onClick={() => onThemeChange('dark')}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-all duration-200"
              style={theme === 'dark'
                ? { background: 'rgba(124,58,237,0.4)', color: '#e2d9ff', boxShadow: '0 0 10px rgba(139,92,246,0.25)' }
                : { color: 'rgba(196,181,253,0.5)' }
              }
            >
              🌙 Dark
            </button>
            <button
              type="button"
              onClick={() => onThemeChange('light')}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-all duration-200"
              style={theme === 'light'
                ? { background: 'rgba(251,191,36,0.2)', color: '#fde68a', boxShadow: '0 0 10px rgba(251,191,36,0.15)' }
                : { color: 'rgba(196,181,253,0.5)' }
              }
            >
              ☀️ Light
            </button>
          </div>
        </div>

        {/* Component Type */}
        <div>
          <div className="mb-1.5 text-xs font-medium" style={{ color: 'rgba(196,181,253,0.7)' }}>Component type</div>
          <select
            value={componentType}
            onChange={(e) => onComponentTypeChange(e.target.value)}
            id="component-type-select"
            style={{
              background: 'rgba(0,0,0,0.3)',
              border: '1px solid rgba(139,92,246,0.2)',
              color: '#e2d9ff',
              outline: 'none',
              transition: 'border-color 0.2s',
              fontFamily: '"Inter", ui-sans-serif, system-ui, sans-serif',
              appearance: 'none',
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23a78bfa' stroke-width='2.5' stroke-linecap='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'right 12px center',
              paddingRight: '2.5rem',
            }}
            className="w-full rounded-xl px-3 py-2 text-sm"
            onFocus={(e) => { e.target.style.borderColor = 'rgba(139,92,246,0.5)' }}
            onBlur={(e) => { e.target.style.borderColor = 'rgba(139,92,246,0.2)' }}
          >
            {COMPONENT_TYPES.map((t) => (
              <option key={t.id} value={t.id} style={{ background: '#0f0a1e' }}>
                {t.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Regenerate */}
      <button
        type="button"
        onClick={onRegenerate}
        disabled={!canRegenerate}
        id="regenerate-btn"
        className="flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition-all duration-200"
        style={{
          background: canRegenerate ? 'rgba(139,92,246,0.15)' : 'rgba(139,92,246,0.05)',
          border: '1px solid rgba(139,92,246,0.25)',
          color: canRegenerate ? '#c4b5fd' : 'rgba(139,92,246,0.3)',
          cursor: canRegenerate ? 'pointer' : 'not-allowed',
        }}
        onMouseEnter={(e) => { if (canRegenerate) e.currentTarget.style.background = 'rgba(139,92,246,0.25)' }}
        onMouseLeave={(e) => { if (canRegenerate) e.currentTarget.style.background = 'rgba(139,92,246,0.15)' }}
      >
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M23 4v6h-6"/>
          <path d="M1 20v-6h6"/>
          <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
        </svg>
        Regenerate
      </button>
    </div>
  )
}
