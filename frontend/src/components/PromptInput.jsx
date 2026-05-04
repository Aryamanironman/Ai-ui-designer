export function PromptInput({ value, onChange }) {
  return (
    <div className="relative">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={7}
        placeholder="e.g. A pricing card with 3 tiers, highlight the Pro tier with a glowing border…"
        id="prompt-input"
        style={{
          background: 'rgba(0,0,0,0.35)',
          border: '1px solid rgba(139,92,246,0.2)',
          color: '#e2d9ff',
          fontFamily: '"Inter", ui-sans-serif, system-ui, sans-serif',
          resize: 'none',
          outline: 'none',
          transition: 'border-color 0.2s, box-shadow 0.2s',
        }}
        className="w-full rounded-2xl px-4 py-3 text-sm placeholder:text-purple-900/60 focus:border-violet-500/50"
        onFocus={(e) => {
          e.target.style.borderColor = 'rgba(139,92,246,0.5)'
          e.target.style.boxShadow = '0 0 0 3px rgba(139,92,246,0.1), 0 0 20px rgba(139,92,246,0.08)'
        }}
        onBlur={(e) => {
          e.target.style.borderColor = 'rgba(139,92,246,0.2)'
          e.target.style.boxShadow = 'none'
        }}
      />
      <div
        className="absolute bottom-3 right-3 text-[10px] tabular-nums"
        style={{ color: value.length > 3500 ? '#f87171' : 'rgba(139,92,246,0.4)' }}
      >
        {value.length}/4000
      </div>
    </div>
  )
}
