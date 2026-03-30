// 📍 src/components/CodeInput.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const EXAMPLES = [
  { label: 'Simple Assignment', code: 'int a = 5 + b;' },
  { label: 'If Statement',      code: 'if (x >= 10) {\n  return true;\n}' },
  { label: 'For Loop',          code: 'for (int i = 0; i < 10; i++) {\n  printf("hello");\n}' },
  { label: 'Function',          code: 'int add(int a, int b) {\n  return a + b;\n}' },
  { label: 'With Comment',      code: '// This is a comment\nint x = 42;\nfloat y = 3.14;' },
  { label: 'While Loop',        code: 'while (i < n) {\n  sum += i;\n  i++;\n}' },
];

export default function CodeInput({ onResult, onLoading }) {
  const [code, setCode] = useState('int a = 5 + b;');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async (sourceCode = code) => {
    if (!sourceCode.trim()) { setError('Please enter some code'); return; }
    setLoading(true); setError(''); onLoading(true);
    try {
      const res = await axios.post('http://localhost:5002/api/tokenize', { code: sourceCode });
      onResult(res.data);
    } catch (err) {
      setError(err.response?.data?.error || '⚠ Cannot connect — make sure backend is running on port 5002');
    } finally {
      setLoading(false); onLoading(false);
    }
  };

  useEffect(() => { handleAnalyze(code); }, []);

  return (
    <div style={{ background: '#fff', borderBottom: '2px solid #d0d7e3', padding: '1.5rem 2rem' }}>
      {/* Title */}
      <div style={{ marginBottom: '1.2rem' }}>
        <h1 style={{ fontFamily: 'Crimson Pro, Georgia, serif', fontSize: '1.9rem', fontWeight: 700, color: '#111827', marginBottom: '0.2rem' }}>
          Lexical Analyzer
        </h1>
        <p style={{ fontSize: '0.95rem', color: '#6b7280' }}>
          Compiler Design — Unit II &nbsp;|&nbsp; Tokenizer + Code Highlighter
        </p>
      </div>

      {/* Code textarea */}
      <div style={{ marginBottom: '0.9rem' }}>
        <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, color: '#374151', marginBottom: '0.4rem' }}>
          Enter Source Code:
        </label>
        <textarea
          value={code}
          onChange={e => setCode(e.target.value)}
          rows={5}
          spellCheck={false}
          style={{
            width: '100%',
            border: '1.5px solid #d0d7e3',
            borderRadius: '6px',
            padding: '0.75rem 1rem',
            fontSize: '0.95rem',
            fontFamily: 'Source Code Pro, monospace',
            color: '#111827',
            outline: 'none',
            background: '#f9fafb',
            resize: 'vertical',
            lineHeight: 1.6,
          }}
          onFocus={e => e.target.style.borderColor = '#1a56db'}
          onBlur={e => e.target.style.borderColor = '#d0d7e3'}
          placeholder="Type your code here..."
        />
      </div>

      {/* Buttons row */}
      <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap', marginBottom: '0.9rem' }}>
        <button
          onClick={() => handleAnalyze()}
          disabled={loading}
          style={{
            background: loading ? '#9ca3af' : '#1a56db',
            color: '#fff', border: 'none', borderRadius: '6px',
            padding: '0.55rem 1.6rem', fontSize: '0.95rem',
            fontWeight: 600, cursor: loading ? 'not-allowed' : 'pointer',
            fontFamily: 'Crimson Pro, Georgia, serif',
          }}
        >
          {loading ? 'Analyzing...' : '▶ Analyze'}
        </button>
        <button
          onClick={() => { setCode(''); onResult(null); }}
          style={{
            background: '#f3f4f6', color: '#374151',
            border: '1.5px solid #d0d7e3', borderRadius: '6px',
            padding: '0.55rem 1.2rem', fontSize: '0.95rem',
            cursor: 'pointer', fontFamily: 'Crimson Pro, Georgia, serif',
          }}
        >Clear</button>
      </div>

      {/* Examples */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}>
        <span style={{ fontSize: '0.85rem', color: '#6b7280', marginRight: '0.3rem' }}>Examples:</span>
        {EXAMPLES.map(ex => (
          <button key={ex.label}
            onClick={() => { setCode(ex.code); handleAnalyze(ex.code); }}
            style={{
              background: '#f0f4ff', border: '1px solid #c7d7f9',
              borderRadius: '4px', padding: '3px 10px',
              fontSize: '0.82rem', color: '#1a56db', cursor: 'pointer',
              fontFamily: 'Crimson Pro, Georgia, serif',
            }}
            onMouseEnter={e => e.target.style.background = '#dbeafe'}
            onMouseLeave={e => e.target.style.background = '#f0f4ff'}
          >{ex.label}</button>
        ))}
      </div>

      {error && (
        <div style={{
          marginTop: '0.75rem', padding: '0.6rem 1rem',
          background: '#fef2f2', border: '1px solid #fca5a5',
          borderRadius: '5px', color: '#c81e1e', fontSize: '0.9rem',
        }}>⚠ {error}</div>
      )}
    </div>
  );
}
