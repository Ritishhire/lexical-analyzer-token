/**
 * FILE: server.js
 * PURPOSE: Express API Server
 * PORT: 5002
 */

const express = require('express');
const cors = require('cors');
const { tokenize } = require('./lexer');

const app = express();
const PORT = 5002;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: '✅ Lexical Analyzer API is running!' });
});

// POST /api/tokenize
app.post('/api/tokenize', (req, res) => {
  const { code } = req.body;
  if (!code || code.trim() === '')
    return res.status(400).json({ error: 'Source code is required' });
  if (code.length > 2000)
    return res.status(400).json({ error: 'Code too long. Max 2000 characters.' });
  try {
    const result = tokenize(code);
    res.json({ success: true, ...result });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// GET /api/examples
app.get('/api/examples', (req, res) => {
  res.json({
    examples: [
      { label: 'Simple Assignment', code: 'int a = 5 + b;' },
      { label: 'If Statement',      code: 'if (x >= 10) {\n  return true;\n}' },
      { label: 'For Loop',          code: 'for (int i = 0; i < 10; i++) {\n  printf("hello");\n}' },
      { label: 'Function',          code: 'int add(int a, int b) {\n  return a + b;\n}' },
      { label: 'With Comment',      code: '// This is a comment\nint x = 42;\nfloat y = 3.14;' },
      { label: 'While Loop',        code: 'while (i < n) {\n  sum += i;\n  i++;\n}' },
    ]
  });
});

app.listen(PORT, () => {
  console.log(`\n🚀 Lexical Analyzer API running at http://localhost:${PORT}`);
  console.log(`   POST http://localhost:${PORT}/api/tokenize`);
  console.log(`   GET  http://localhost:${PORT}/api/examples\n`);
});
