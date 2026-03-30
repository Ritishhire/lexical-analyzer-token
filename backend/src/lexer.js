/**
 * FILE: lexer.js
 * PURPOSE: Tokenize input source code
 * CONCEPT: Lexical Analysis — Unit II Compiler Design
 */

const KEYWORDS = new Set([
  'int', 'float', 'double', 'char', 'string', 'boolean',
  'bool', 'void', 'return', 'if', 'else', 'while', 'for',
  'do', 'switch', 'case', 'break', 'continue', 'class',
  'public', 'private', 'static', 'new', 'true', 'false',
  'null', 'long', 'short', 'unsigned', 'const', 'include',
  'printf', 'scanf', 'main', 'cout', 'cin', 'endl'
]);

const TOKEN_COLORS = {
  KEYWORD:    '#1a56db',
  IDENTIFIER: '#111827',
  NUMBER:     '#057a55',
  STRING:     '#d97706',
  OPERATOR:   '#c81e1e',
  DELIMITER:  '#7c3aed',
  COMMENT:    '#6b7280',
  WHITESPACE: '#ffffff',
  UNKNOWN:    '#ef4444',
};

const TOKEN_BG = {
  KEYWORD:    '#dbeafe',
  IDENTIFIER: '#f3f4f6',
  NUMBER:     '#d1fae5',
  STRING:     '#fef3c7',
  OPERATOR:   '#fee2e2',
  DELIMITER:  '#ede9fe',
  COMMENT:    '#f3f4f6',
  WHITESPACE: 'transparent',
  UNKNOWN:    '#fecaca',
};

function tokenize(code) {
  const tokens = [];
  let i = 0;

  while (i < code.length) {
    // Whitespace
    if (/\s/.test(code[i])) {
      let val = '';
      while (i < code.length && /\s/.test(code[i])) val += code[i++];
      tokens.push({ value: val, type: 'WHITESPACE', color: TOKEN_COLORS.WHITESPACE, bg: TOKEN_BG.WHITESPACE });
      continue;
    }

    // Single line comment
    if (code[i] === '/' && code[i + 1] === '/') {
      let val = '';
      while (i < code.length && code[i] !== '\n') val += code[i++];
      tokens.push({ value: val, type: 'COMMENT', color: TOKEN_COLORS.COMMENT, bg: TOKEN_BG.COMMENT });
      continue;
    }

    // Multi line comment
    if (code[i] === '/' && code[i + 1] === '*') {
      let val = '/*'; i += 2;
      while (i < code.length && !(code[i] === '*' && code[i + 1] === '/')) val += code[i++];
      val += '*/'; i += 2;
      tokens.push({ value: val, type: 'COMMENT', color: TOKEN_COLORS.COMMENT, bg: TOKEN_BG.COMMENT });
      continue;
    }

    // String literal
    if (code[i] === '"' || code[i] === "'") {
      const quote = code[i];
      let val = quote; i++;
      while (i < code.length && code[i] !== quote) {
        if (code[i] === '\\') { val += code[i++]; }
        if (i < code.length) val += code[i++];
      }
      val += quote; i++;
      tokens.push({ value: val, type: 'STRING', color: TOKEN_COLORS.STRING, bg: TOKEN_BG.STRING });
      continue;
    }

    // Number
    if (/[0-9]/.test(code[i])) {
      let val = '';
      while (i < code.length && /[0-9.]/.test(code[i])) val += code[i++];
      tokens.push({ value: val, type: 'NUMBER', color: TOKEN_COLORS.NUMBER, bg: TOKEN_BG.NUMBER });
      continue;
    }

    // Keyword or Identifier
    if (/[a-zA-Z_]/.test(code[i])) {
      let val = '';
      while (i < code.length && /[a-zA-Z0-9_]/.test(code[i])) val += code[i++];
      const type = KEYWORDS.has(val) ? 'KEYWORD' : 'IDENTIFIER';
      tokens.push({ value: val, type, color: TOKEN_COLORS[type], bg: TOKEN_BG[type] });
      continue;
    }

    // Multi-char operators
    const multiOps = ['==','!=','<=','>=','&&','||','++','--','+=','-=','*=','/=','->','<<','>>'];
    let matched = false;
    for (const op of multiOps) {
      if (code.startsWith(op, i)) {
        tokens.push({ value: op, type: 'OPERATOR', color: TOKEN_COLORS.OPERATOR, bg: TOKEN_BG.OPERATOR });
        i += op.length; matched = true; break;
      }
    }
    if (matched) continue;

    // Single operator
    if ('+-*/%=<>!&|^~'.includes(code[i])) {
      tokens.push({ value: code[i], type: 'OPERATOR', color: TOKEN_COLORS.OPERATOR, bg: TOKEN_BG.OPERATOR });
      i++; continue;
    }

    // Delimiter
    if ('(){}[];,'.includes(code[i])) {
      tokens.push({ value: code[i], type: 'DELIMITER', color: TOKEN_COLORS.DELIMITER, bg: TOKEN_BG.DELIMITER });
      i++; continue;
    }

    // Unknown
    tokens.push({ value: code[i], type: 'UNKNOWN', color: TOKEN_COLORS.UNKNOWN, bg: TOKEN_BG.UNKNOWN });
    i++;
  }

  const tableTokens = tokens.filter(t => t.type !== 'WHITESPACE');

  const counts = {};
  tableTokens.forEach(t => {
    counts[t.type] = (counts[t.type] || 0) + 1;
  });

  return {
    allTokens: tokens,
    tableTokens,
    counts,
    totalTokens: tableTokens.length,
    colors: TOKEN_COLORS,
    bgs: TOKEN_BG
  };
}

module.exports = { tokenize, TOKEN_COLORS, TOKEN_BG };
