// 📍 src/components/SummaryBar.jsx
import React from 'react';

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

export default function SummaryBar({ counts, totalTokens }) {
  if (!counts) return null;

  return (
    <div style={{
      background: '#fff',
      border: '1.5px solid #d0d7e3',
      borderRadius: '8px',
      overflow: 'hidden',
    }}>
      <div style={{
        padding: '0.6rem 1rem', borderBottom: '1.5px solid #d0d7e3',
        background: '#f9fafb', display: 'flex', justifyContent: 'space-between',
      }}>
        <span style={{ fontFamily: 'Crimson Pro, Georgia, serif', fontWeight: 700, fontSize: '1rem', color: '#111827' }}>
          Token Summary
        </span>
        <span style={{ fontFamily: 'Source Code Pro, monospace', fontSize: '0.82rem', color: '#6b7280' }}>
          Total: {totalTokens} tokens
        </span>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
        gap: '1px', background: '#d0d7e3',
      }}>
        {Object.entries(counts).map(([type, count]) => {
          const c = TYPE_COLORS[type] || { color: '#374151', bg: '#f3f4f6' };
          return (
            <div key={type} style={{ background: '#fff', padding: '0.75rem 1rem' }}>
              <div style={{
                fontSize: '0.7rem', color: c.color, marginBottom: '0.3rem',
                fontFamily: 'Source Code Pro, monospace',
                fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em',
              }}>{type}</div>
              <div style={{
                fontSize: '1.5rem', fontWeight: 700, color: '#111827',
                fontFamily: 'Crimson Pro, Georgia, serif',
              }}>{count}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
