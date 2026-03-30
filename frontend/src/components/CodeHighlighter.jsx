// 📍 src/components/CodeHighlighter.jsx
// Feature 2: Color each token type differently
import React from 'react';

const TYPE_LABEL = {
  KEYWORD:    'Keyword',
  IDENTIFIER: 'Identifier',
  NUMBER:     'Number',
  STRING:     'String',
  OPERATOR:   'Operator',
  DELIMITER:  'Delimiter',
  COMMENT:    'Comment',
  UNKNOWN:    'Unknown',
};

export default function CodeHighlighter({ allTokens }) {
  if (!allTokens || allTokens.length === 0) return null;

  return (
    <div style={{ background: '#fff', border: '1.5px solid #d0d7e3', borderRadius: '8px', overflow: 'hidden' }}>
      {/* Header */}
      <div style={{
        padding: '0.6rem 1rem', borderBottom: '1.5px solid #d0d7e3',
        background: '#f9fafb', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <span style={{ fontFamily: 'Crimson Pro, Georgia, serif', fontWeight: 700, fontSize: '1rem', color: '#111827' }}>
          Code Highlighter
        </span>
        <span style={{ fontSize: '0.8rem', color: '#6b7280' }}>Each token type has a different color</span>
      </div>

      {/* Highlighted Code */}
      <div style={{
        padding: '1.25rem 1.5rem',
        background: '#fafafa',
        fontFamily: 'Source Code Pro, monospace',
        fontSize: '1rem',
        lineHeight: 1.9,
        whiteSpace: 'pre-wrap',
        wordBreak: 'break-word',
        borderBottom: '1.5px solid #d0d7e3',
        minHeight: '80px',
      }}>
        {allTokens.map((token, i) => {
          if (token.type === 'WHITESPACE') {
            return <span key={i}>{token.value}</span>;
          }
          return (
            <span
              key={i}
              title={TYPE_LABEL[token.type] || token.type}
              style={{
                color: token.color,
                background: token.bg,
                borderRadius: '3px',
                padding: '1px 3px',
                cursor: 'default',
              }}
            >
              {token.value}
            </span>
          );
        })}
      </div>

      {/* Color Legend */}
      <div style={{ padding: '0.75rem 1.25rem', background: '#f9fafb' }}>
        <div style={{ fontSize: '0.82rem', color: '#6b7280', marginBottom: '0.5rem', fontFamily: 'Crimson Pro, Georgia, serif' }}>
          Color Legend:
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {Object.entries(TYPE_LABEL).map(([type, label]) => {
            const colorMap = {
              KEYWORD:    { color: '#1a56db', bg: '#dbeafe' },
              IDENTIFIER: { color: '#111827', bg: '#f3f4f6' },
              NUMBER:     { color: '#057a55', bg: '#d1fae5' },
              STRING:     { color: '#d97706', bg: '#fef3c7' },
              OPERATOR:   { color: '#c81e1e', bg: '#fee2e2' },
              DELIMITER:  { color: '#7c3aed', bg: '#ede9fe' },
              COMMENT:    { color: '#6b7280', bg: '#f3f4f6' },
              UNKNOWN:    { color: '#ef4444', bg: '#fecaca' },
            };
            const c = colorMap[type];
            return (
              <span key={type} style={{
                background: c.bg, color: c.color,
                border: `1px solid ${c.color}30`,
                borderRadius: '4px', padding: '2px 10px',
                fontSize: '0.82rem', fontFamily: 'Source Code Pro, monospace',
                fontWeight: 600,
              }}>{label}</span>
            );
          })}
        </div>
      </div>
    </div>
  );
}
