// 📍 src/App.jsx
import React, { useState } from 'react';
import CodeInput from './components/CodeInput';
import CodeHighlighter from './components/CodeHighlighter';
import TokenTable from './components/TokenTable';
import SummaryBar from './components/SummaryBar';

function SectionLabel({ children }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.65rem' }}>
      <span style={{ fontFamily: 'Crimson Pro, Georgia, serif', fontSize: '1.1rem', fontWeight: 700, color: '#374151' }}>
        {children}
      </span>
      <div style={{ flex: 1, height: '1px', background: '#d0d7e3' }} />
    </div>
  );
}

export default function App() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  return (
    <div style={{ minHeight: '100vh', background: '#f5f7fa' }}>

      {/* Input */}
      <CodeInput onResult={setResult} onLoading={setLoading} />

      {/* Main */}
      <main style={{ maxWidth: '1100px', margin: '0 auto', padding: '1.75rem 1.5rem 4rem' }}>

        {/* Loading */}
        {loading && (
          <div style={{ height: '3px', background: '#dbeafe', borderRadius: '2px', marginBottom: '1.5rem', overflow: 'hidden' }}>
            <div style={{
              height: '100%', width: '40%', background: '#1a56db',
              borderRadius: '2px', animation: 'slideLoad 1s ease-in-out infinite',
            }} />
          </div>
        )}

        {/* Empty state */}
        {!result && !loading && (
          <div style={{ textAlign: 'center', padding: '4rem 2rem', color: '#9ca3af' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{ }</div>
            <p style={{ fontFamily: 'Crimson Pro, Georgia, serif', fontSize: '1.1rem', color: '#6b7280' }}>
              Enter source code above and click Analyze
            </p>
          </div>
        )}

        {result && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

            {/* Summary */}
            <section>
              <SectionLabel>Token Summary</SectionLabel>
              <SummaryBar counts={result.counts} totalTokens={result.totalTokens} />
            </section>

            {/* Highlighter */}
            <section>
              <SectionLabel>Feature 2 — Code Highlighter</SectionLabel>
              <CodeHighlighter allTokens={result.allTokens} />
            </section>

            {/* Token Table */}
            <section>
              <SectionLabel>Feature 1 — Token Table</SectionLabel>
              <TokenTable
                tableTokens={result.tableTokens}
                counts={result.counts}
                totalTokens={result.totalTokens}
              />
            </section>

          </div>
        )}
      </main>

      <footer style={{
        borderTop: '1px solid #d0d7e3', padding: '1rem', textAlign: 'center',
        fontSize: '0.85rem', color: '#9ca3af',
        fontFamily: 'Crimson Pro, Georgia, serif', background: '#fff',
      }}>
        Lexical Analyzer &nbsp;·&nbsp; Compiler Design Project &nbsp;·&nbsp; B.Tech CSE 3rd Year
      </footer>

      <style>{`
        @keyframes slideLoad {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(300%); }
        }
      `}</style>
    </div>
  );
}
