import { useMemo } from 'react'
import { buildPreviewSrcDoc, validateGeneratedCode } from '../utils/renderer.js'

export function PreviewPanel({ code, theme }) {
  const { srcDoc, error } = useMemo(() => {
    if (!code) return { srcDoc: '', error: '' }
    const v = validateGeneratedCode(code)
    if (!v.ok) return { srcDoc: '', error: v.reason }
    return { srcDoc: buildPreviewSrcDoc({ code, theme }), error: '' }
  }, [code, theme])

  if (!code) {
    return (
      <div
        className="flex min-h-[340px] flex-col items-center justify-center gap-3 rounded-2xl text-sm"
        style={{
          border: '2px dashed rgba(139,92,246,0.2)',
          background: 'rgba(139,92,246,0.04)',
          color: 'rgba(167,139,250,0.5)',
        }}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full" style={{ background: 'rgba(139,92,246,0.1)' }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="rgba(167,139,250,0.6)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="3" width="20" height="14" rx="2" />
            <path d="M8 21h8M12 17v4" />
          </svg>
        </div>
        <div className="text-center">
          <div style={{ color: 'rgba(196,181,253,0.6)' }}>No preview yet</div>
          <div className="mt-1 text-xs" style={{ color: 'rgba(139,92,246,0.4)' }}>Hit Generate to see your component live</div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div
        className="min-h-[340px] rounded-2xl p-4 text-sm"
        style={{ background: 'rgba(220,38,38,0.08)', border: '1px solid rgba(220,38,38,0.3)', color: '#fca5a5' }}
      >
        <div className="mb-2 font-semibold">Preview Error</div>
        <pre className="text-xs whitespace-pre-wrap" style={{ fontFamily: '"JetBrains Mono", ui-monospace, monospace' }}>{error}</pre>
      </div>
    )
  }

  return (
    <iframe
      title="Preview"
      id="preview-iframe"
      className="w-full rounded-2xl"
      style={{
        height: 380,
        border: '1px solid rgba(139,92,246,0.2)',
        background: theme === 'dark' ? '#09090b' : '#ffffff',
        display: 'block',
      }}
      sandbox="allow-scripts"
      referrerPolicy="no-referrer"
      srcDoc={srcDoc}
    />
  )
}
