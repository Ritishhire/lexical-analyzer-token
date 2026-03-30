// 📍 src/components/TokenTable.jsx
// Feature 1: Show all tokens in a table
import React, { useState } from 'react';

const TYPE_COLORS = {
  KEYWORD:    { color: '#1a56db', bg: '#dbeafe' },
  IDENTIFIER: { color: '#111827', bg: '#f3f4f6' },
  NUMBER:     { color: '#057a55', bg: '#d1fae5' },
  STRING:     { color: '#d97706', bg: '#fef3c7' },
  OPERATOR:   { color: '#c81e1e', bg: '#fee2e2' },
  DELIMITER:  { color: '#7c3aed', bg: '#ede9fe' },
  COMMENT:    { color: '#6b7280', bg: '#f3f4f6' },
  UNKNOWN:    { color: '#ef4444', bg: '#fecaca' },
};

export default function TokenTable({ tableTokens, counts, totalTokens }) {
  const [filter, setFilter] = useState('ALL');

  if (!tableTokens || tableTokens.length === 0) return null;

  const types = ['ALL', ...Object.keys(counts)];
  const filtered = filter === 'ALL' ? tableTokens : tableTokens.filter(t => t.type === filter);

  return (
    <div style={{ background: '#fff', border: '1.5px solid #d0d7e3', borderRadius: '8px', overflow: 'hidden' }}>
      {/* Header */}
      <div style={{
        padding: '0.6rem 1rem', borderBottom: '1.5px solid #d0d7e3',
        background: '#f9fafb', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <span style={{ fontFamily: 'Crimson Pro, Georgia, serif', fontWeight: 700, fontSize: '1rem', color: '#111827' }}>
          Token Table
        </span>
        <span style={{ fontFamily: 'Source Code Pro, monospace', fontSize: '0.82rem', color: '#6b7280' }}>
          Total: {totalTokens} tokens
        </span>
      </div>

      {/* Filter buttons */}
      <div style={{ padding: '0.65rem 1rem', borderBottom: '1px solid #e5e7eb', background: '#fafafa', display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}>
        <span style={{ fontSize: '0.82rem', color: '#6b7280', marginRight: '0.3rem' }}>Filter:</span>
        {types.map(type => {
          const c = type === 'ALL' ? { color: '#374151', bg: '#f3f4f6' } : TYPE_COLORS[type];
          const isActive = filter === type;
          return (
            <button key={type}
              onClick={() => setFilter(type)}
              style={{
                background: isActive ? c.color : c.bg,
                color: isActive ? '#fff' : c.color,
                border: `1px solid ${c.color}50`,
                borderRadius: '4px', padding: '2px 10px',
                fontSize: '0.78rem', cursor: 'pointer',
                fontFamily: 'Source Code Pro, monospace',
                fontWeight: 600,
              }}
            >
              {type} {type !== 'ALL' && `(${counts[type]})`}
            </button>
          );
        })}
      </div>

      {/* Table */}
      <div style={{ overflowX: 'auto', maxHeight: '360px', overflowY: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.92rem' }}>
          <thead style={{ position: 'sticky', top: 0, zIndex: 1 }}>
            <tr style={{ background: '#f0f4ff' }}>
              <th style={thStyle}>#</th>
              <th style={thStyle}>Token</th>
              <th style={thStyle}>Token Type</th>
              <th style={thStyle}>Description</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((token, i) => {
              const c = TYPE_COLORS[token.type] || { color: '#111827', bg: '#f3f4f6' };
              return (
                <tr key={i} style={{ background: i % 2 === 0 ? '#fff' : '#f9fafb' }}>
                  <td style={{ ...tdStyle, color: '#9ca3af', textAlign: 'center', fontFamily: 'Source Code Pro, monospace' }}>
                    {i + 1}
                  </td>
                  <td style={{ ...tdStyle, textAlign: 'center' }}>
                    <span style={{
                      background: c.bg, color: c.color,
                      border: `1px solid ${c.color}40`,
                      borderRadius: '4px', padding: '2px 10px',
                      fontFamily: 'Source Code Pro, monospace',
                      fontWeight: 600, fontSize: '0.9rem',
                    }}>{token.value}</span>
                  </td>
                  <td style={{ ...tdStyle, textAlign: 'center' }}>
                    <span style={{
                      color: c.color, fontFamily: 'Source Code Pro, monospace',
                      fontWeight: 600, fontSize: '0.85rem',
                    }}>{token.type}</span>
                  </td>
                  <td style={{ ...tdStyle, color: '#6b7280', fontSize: '0.88rem', fontFamily: 'Crimson Pro, Georgia, serif' }}>
                    {getDescription(token.type, token.value)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function getDescription(type, value) {
  switch (type) {
    case 'KEYWORD':    return `Reserved word in the language`;
    case 'IDENTIFIER': return `User-defined name (variable/function)`;
    case 'NUMBER':     return `Numeric literal (integer or float)`;
    case 'STRING':     return `String literal enclosed in quotes`;
    case 'OPERATOR':   return `Arithmetic/Relational/Logical operator`;
    case 'DELIMITER':  return `Punctuation symbol (bracket/separator)`;
    case 'COMMENT':    return `Comment — ignored by compiler`;
    case 'UNKNOWN':    return `Unrecognized token (possible error)`;
    default:           return '';
  }
}

const thStyle = {
  padding: '0.55rem 1rem',
  textAlign: 'center',
  fontWeight: 700,
  color: '#1e40af',
  borderBottom: '2px solid #c7d7f9',
  borderRight: '1px solid #e5e7eb',
  fontSize: '0.85rem',
  fontFamily: 'Crimson Pro, Georgia, serif',
};

const tdStyle = {
  padding: '0.48rem 1rem',
  borderBottom: '1px solid #e5e7eb',
  borderRight: '1px solid #f3f4f6',
};
