// Patterns validated ONLY against user-generated code
const FORBIDDEN_PATTERNS = [
  /\beval\s*\(/i,
  /\bfetch\s*\(/i,
  /\bXMLHttpRequest\b/i,
  /\bWebSocket\b/i,
  /\bnavigator\.sendBeacon\b/i,
  /\blocalStorage\b/i,
  /\bsessionStorage\b/i,
  /\bindexedDB\b/i,
]

export function validateGeneratedCode(code) {
  if (typeof code !== 'string' || code.trim().length === 0) {
    return { ok: false, reason: 'No code to render.' }
  }
  for (const re of FORBIDDEN_PATTERNS) {
    if (re.test(code)) {
      return { ok: false, reason: 'Preview blocked: unsafe pattern detected.' }
    }
  }
  if (!/export\s+default\s+function\s+\w+/m.test(code) && !/export\s+default\s+\w+/m.test(code)) {
    return { ok: false, reason: 'Preview blocked: expected `export default` React component.' }
  }
  return { ok: true }
}

function escapeForTemplateLiteral(str) {
  // Escape so the string can be safely placed inside a JS template literal
  return str
    .replace(/\\/g, '\\\\')
    .replace(/`/g, '\\`')
    .replace(/\$\{/g, '\\${')
}

// Pre-process code on the HOST (Node/browser JS engine) so we don't have to
// worry about double-escaping regex special chars inside an HTML template.
function normalizeCode(code) {
  // 1. Strip ESM import lines
  let src = code.replace(/^\s*import\s[^\n]*\n?/gm, '')

  // 2. Handle: export default function ComponentName(...) { ... }
  const fnMatch = src.match(/export\s+default\s+function\s+(\w+)/)
  if (fnMatch) {
    const componentName = fnMatch[1]
    src = src.replace(/export\s+default\s+function\s+(\w+)/, 'function $1')
    return { src: src.trim(), componentName }
  }

  // 3. Handle: export default ComponentName; (or without semicolon)
  const identMatch = src.match(/export\s+default\s+(\w+)\s*;?\s*$/)
  if (identMatch) {
    const componentName = identMatch[1]
    src = src.replace(/export\s+default\s+\w+\s*;?\s*$/, '')
    return { src: src.trim(), componentName }
  }

  // 4. Fallback: assume function is called GeneratedComponent
  return { src: src.trim(), componentName: 'GeneratedComponent' }
}

export function buildPreviewSrcDoc({ code, theme }) {
  const bg = theme === 'dark' ? '#09090b' : '#ffffff'
  const fg = theme === 'dark' ? '#e4e4e7' : '#09090b'

  // Pre-process on the host side (no double-escaping regex issues)
  const { src: normalizedCode, componentName } = normalizeCode(code)

  // Now escape for embedding in an HTML template literal
  const safeCode = escapeForTemplateLiteral(normalizedCode)

  return `<!doctype html>
<html>
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta http-equiv="Content-Security-Policy"
      content="default-src 'none'; img-src data: https:; style-src 'unsafe-inline'; connect-src 'none'; font-src https: data:; script-src 'unsafe-inline' 'unsafe-eval' https://cdn.jsdelivr.net https://cdn.tailwindcss.com; base-uri 'none'; form-action 'none'; frame-ancestors 'none';" />
    <style>
      html, body { height: 100%; margin: 0; background: ${bg}; color: ${fg}; font-family: ui-sans-serif, system-ui, sans-serif; }
      #root { min-height: 100%; display: grid; place-items: center; padding: 16px; box-sizing: border-box; }
    </style>
  </head>
  <body>
    <div id="root"></div>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://cdn.jsdelivr.net/npm/react@18/umd/react.production.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/react-dom@18/umd/react-dom.production.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/@babel/standalone/babel.min.js"></script>
    <script>
      (function () {
        var rootEl = document.getElementById('root');
        var React = window.React;
        var ReactDOM = window.ReactDOM;
        var componentName = ${JSON.stringify(componentName)};
        var code = \`${safeCode}\`;

        try {
          // Babel transpiles JSX to createElement calls (sourceType: script - no ESM)
          var transpiled = window.Babel.transform(code, {
            presets: [['react', { runtime: 'classic' }]],
            sourceType: 'script',
          }).code;

          // Append "return ComponentName" and execute via new Function
          var fnBody = transpiled + '\\n\\nreturn ' + componentName + ';';
          var Component = new Function('React', 'ReactDOM', fnBody)(React, ReactDOM);

          if (typeof Component !== 'function') {
            throw new Error('Component "' + componentName + '" was not a function. Got: ' + typeof Component);
          }

          var root = ReactDOM.createRoot(rootEl);
          root.render(React.createElement(Component));
        } catch (err) {
          rootEl.innerHTML =
            '<pre style="white-space:pre-wrap;font-family:ui-monospace,Consolas,monospace;font-size:12px;padding:12px;border:1px solid rgba(255,255,255,0.12);border-radius:12px;max-width:100%;overflow:auto;background:rgba(0,0,0,0.25)">' +
            String(err && err.stack || err) +
            '</pre>';
        }
      })();
    </script>
  </body>
</html>`
}
