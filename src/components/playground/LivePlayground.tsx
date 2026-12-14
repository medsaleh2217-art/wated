import React, { useState, useEffect, useRef } from 'react';
import { Play, RotateCcw, Copy, Check, Terminal, Eye, Code, Maximize2, Minimize2, Sparkles } from 'lucide-react';

interface Props {
  initialCode?: {
    html?: string;
    css?: string;
    js?: string;
  };
}

export const LivePlayground: React.FC<Props> = ({ initialCode }) => {
  const [activeTab, setActiveTab] = useState<'html' | 'css' | 'js'>('html');
  const [htmlCode, setHtmlCode] = useState<string>(
    initialCode?.html ||
      `<div class="card">
  <h2>مرحباً في مختبر الأكواد!</h2>
  <p>قم بتعديل كود الـ HTML و CSS و JavaScript وشاهد النتيجة الحية فوراً.</p>
  <button id="magicBtn">اضغط للتجربة</button>
  <div id="output" class="output"></div>
</div>`
  );

  const [cssCode, setCssCode] = useState<string>(
    initialCode?.css ||
      `body {
  font-family: 'Cairo', system-ui, sans-serif;
  background: #0f172a;
  color: #f8fafc;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  margin: 0;
  padding: 20px;
  direction: rtl;
}

.card {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 16px;
  padding: 28px;
  max-width: 420px;
  text-align: center;
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.4);
}

h2 {
  color: #38bdf8;
  margin-top: 0;
  font-size: 22px;
}

p {
  color: #94a3b8;
  font-size: 14px;
  line-height: 1.6;
}

button {
  background: linear-gradient(135deg, #3b82f6, #6366f1);
  color: white;
  border: none;
  padding: 10px 24px;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
}

button:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.4);
}

.output {
  margin-top: 16px;
  font-size: 13px;
  color: #34d399;
  font-weight: bold;
}`
  );

  const [jsCode, setJsCode] = useState<string>(
    initialCode?.js ||
      `const btn = document.getElementById('magicBtn');
const output = document.getElementById('output');

let clicks = 0;

btn.addEventListener('click', () => {
  clicks++;
  console.log('تم النقر على الزر! عدد المرات:', clicks);
  output.textContent = '✨ نقرت على الزر ' + clicks + ' مرة بنجاح!';
});`
  );

  const [consoleLogs, setConsoleLogs] = useState<string[]>([]);
  const [copied, setCopied] = useState<boolean>(false);
  const [srcDoc, setSrcDoc] = useState<string>('');

  // Update source doc whenever codes change
  useEffect(() => {
    const timeout = setTimeout(() => {
      const combinedDoc = `
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&display=swap" rel="stylesheet">
  <style>
    ${cssCode}
  </style>
</head>
<body>
  ${htmlCode}
  <script>
    (function() {
      const originalLog = console.log;
      console.log = function(...args) {
        window.parent.postMessage({ type: 'CONSOLE_LOG', message: args.map(a => typeof a === 'object' ? JSON.stringify(a) : a).join(' ') }, '*');
        originalLog.apply(console, args);
      };
      window.onerror = function(msg, url, line) {
        window.parent.postMessage({ type: 'CONSOLE_ERROR', message: msg + ' (سطر ' + line + ')' }, '*');
      };
    })();

    try {
      ${jsCode}
    } catch(err) {
      console.log('خطأ في التنفيذ:', err.message);
    }
  </script>
</body>
</html>
      `;
      setSrcDoc(combinedDoc);
    }, 250);

    return () => clearTimeout(timeout);
  }, [htmlCode, cssCode, jsCode]);

  // Listen to iframe console messages
  useEffect(() => {
    const handleMsg = (e: MessageEvent) => {
      if (e.data && e.data.type === 'CONSOLE_LOG') {
        setConsoleLogs((prev) => [...prev.slice(-20), `> ${e.data.message}`]);
      } else if (e.data && e.data.type === 'CONSOLE_ERROR') {
        setConsoleLogs((prev) => [...prev.slice(-20), `❌ خطأ: ${e.data.message}`]);
      }
    };
    window.addEventListener('message', handleMsg);
    return () => window.removeEventListener('message', handleMsg);
  }, []);

  const handleCopy = () => {
    const fullSnippet = `<!-- HTML -->\n${htmlCode}\n\n/* CSS */\n${cssCode}\n\n// JavaScript\n${jsCode}`;
    navigator.clipboard.writeText(fullSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    if (initialCode) {
      if (initialCode.html) setHtmlCode(initialCode.html);
      if (initialCode.css) setCssCode(initialCode.css);
      if (initialCode.js) setJsCode(initialCode.js);
    }
    setConsoleLogs([]);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col h-[700px]">
      {/* Top action bar */}
      <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => setActiveTab('html')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition flex items-center gap-1.5 ${
                activeTab === 'html'
                  ? 'bg-orange-500/20 text-orange-400 border border-orange-500/40'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>HTML</span>
            </button>
            <button
              onClick={() => setActiveTab('css')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition flex items-center gap-1.5 ${
                activeTab === 'css'
                  ? 'bg-sky-500/20 text-sky-400 border border-sky-500/40'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>CSS</span>
            </button>
            <button
              onClick={() => setActiveTab('js')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition flex items-center gap-1.5 ${
                activeTab === 'js'
                  ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/40'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>JS</span>
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-lg text-xs border border-slate-800 transition"
            title="نسخ الكود بالكامل"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'تم النسخ' : 'نسخ الكود'}</span>
          </button>
          <button
            onClick={handleReset}
            className="p-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-lg text-xs border border-slate-800 transition"
            title="إعادة التعيين"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Editor & Preview Split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 flex-1 min-h-0">
        {/* Editor Area */}
        <div className="flex flex-col border-b lg:border-b-0 lg:border-l border-slate-800 bg-slate-950 min-h-0">
          <div className="px-4 py-2 border-b border-slate-800 text-[11px] font-mono text-slate-400 flex items-center justify-between">
            <span>محرر الكود الحي ({activeTab.toUpperCase()})</span>
            <span className="text-slate-600">تحديث فوري تلقائي</span>
          </div>

          <div className="flex-1 p-2 min-h-0 overflow-hidden">
            {activeTab === 'html' && (
              <textarea
                value={htmlCode}
                onChange={(e) => setHtmlCode(e.target.value)}
                spellCheck={false}
                className="w-full h-full bg-transparent text-slate-200 font-mono text-xs p-3 resize-none focus:outline-none leading-relaxed text-left dir-ltr"
              />
            )}
            {activeTab === 'css' && (
              <textarea
                value={cssCode}
                onChange={(e) => setCssCode(e.target.value)}
                spellCheck={false}
                className="w-full h-full bg-transparent text-sky-200 font-mono text-xs p-3 resize-none focus:outline-none leading-relaxed text-left dir-ltr"
              />
            )}
            {activeTab === 'js' && (
              <textarea
                value={jsCode}
                onChange={(e) => setJsCode(e.target.value)}
                spellCheck={false}
                className="w-full h-full bg-transparent text-yellow-200 font-mono text-xs p-3 resize-none focus:outline-none leading-relaxed text-left dir-ltr"
              />
            )}
          </div>
        </div>

        {/* Live Preview Area & Console */}
        <div className="flex flex-col min-h-0 bg-slate-900">
          <div className="px-4 py-2 border-b border-slate-800 text-[11px] font-mono text-slate-400 flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <Eye className="w-3.5 h-3.5" />
              <span>المعاينة المباشرة (Live Browser View)</span>
            </span>
            <button
              onClick={() => setConsoleLogs([])}
              className="text-[10px] text-slate-500 hover:text-slate-300"
            >
              مسح الكونسول
            </button>
          </div>

          <div className="flex-1 bg-slate-950 relative min-h-0">
            <iframe
              srcDoc={srcDoc}
              title="live-sandbox"
              sandbox="allow-scripts"
              className="w-full h-full border-none"
            />
          </div>

          {/* Mini Console Output */}
          <div className="h-32 border-t border-slate-800 bg-slate-950/90 p-3 font-mono text-xs flex flex-col">
            <div className="text-[10px] text-slate-500 flex items-center gap-1.5 mb-1">
              <Terminal className="w-3 h-3 text-yellow-400" />
              <span>لوحة الكونسول (JavaScript Console):</span>
            </div>
            <div className="flex-1 overflow-y-auto space-y-1 text-slate-300 dir-ltr text-left">
              {consoleLogs.length === 0 ? (
                <div className="text-slate-600 italic text-[11px]">لا توجد مخرجات كونسول بعد... انقر على الأزرار أو اكتب console.log()</div>
              ) : (
                consoleLogs.map((log, i) => (
                  <div key={i} className="text-emerald-400 text-[11px] font-mono">
                    {log}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
