import { useState } from 'react'
import Editor from '@monaco-editor/react'

export function CodePanel({ code, onChange }) {
  const [copied, setCopied] = useState(false)

  async function onCopy() {
    if (!code) return
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="flex flex-col gap-3" style={{ minHeight: 380 }}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div
            className="rounded-full px-2 py-1 text-[10px] font-medium"
            style={{ background: 'rgba(139,92,246,0.15)', border: '1px solid rgba(139,92,246,0.25)', color: '#a78bfa' }}
          >
            JSX · Editable
          </div>
          {code && (
            <div className="text-[10px]" style={{ color: 'rgba(139,92,246,0.5)' }}>
              {code.split('\n').length} lines
            </div>
          )}
        </div>

        <button
          type="button"
          id="copy-code-btn"
          onClick={onCopy}
          disabled={!code}
          className="flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all duration-200"
          style={{
            background: copied ? 'rgba(34,197,94,0.15)' : 'rgba(139,92,246,0.12)',
            border: copied ? '1px solid rgba(34,197,94,0.3)' : '1px solid rgba(139,92,246,0.2)',
            color: copied ? '#86efac' : '#c4b5fd',
            cursor: code ? 'pointer' : 'not-allowed',
            opacity: code ? 1 : 0.4,
          }}
        >
          {copied ? (
            <>
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Copied!
            </>
          ) : (
            <>
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
              Copy
            </>
          )}
        </button>
      </div>

      <div
        className="flex-1 overflow-hidden rounded-2xl"
        style={{
          border: '1px solid rgba(139,92,246,0.18)',
          background: '#0d0917',
          minHeight: 320,
        }}
      >
        {code ? (
          <Editor
            value={code}
            onChange={(v) => onChange(v ?? '')}
            language="javascript"
            theme="vs-dark"
            options={{
              fontSize: 13,
              fontFamily: '"JetBrains Mono", "Fira Code", ui-monospace, Consolas, monospace',
              minimap: { enabled: false },
              wordWrap: 'on',
              scrollBeyondLastLine: false,
              automaticLayout: true,
              lineNumbers: 'on',
              renderLineHighlight: 'all',
              tabSize: 2,
              padding: { top: 12, bottom: 12 },
            }}
          />
        ) : (
          <div
            className="flex h-full min-h-[300px] flex-col items-center justify-center gap-3"
            style={{ color: 'rgba(139,92,246,0.35)' }}
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="16 18 22 12 16 6" />
              <polyline points="8 6 2 12 8 18" />
            </svg>
            <div className="text-xs" style={{ color: 'rgba(139,92,246,0.4)' }}>Code will appear here after generation</div>
          </div>
        )}
      </div>
    </div>
  )
}
