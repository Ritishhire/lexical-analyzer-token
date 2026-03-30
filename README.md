# Lexical Analyzer — Compiler Design Project
## B.Tech CSE 3rd Year | Unit II — Lexical Analysis

---

## 📁 Project Structure

```
lexical-analyzer/
├── backend/
│   ├── package.json
│   └── src/
│       ├── server.js     ← Express API server (port 5002)
│       └── lexer.js      ← Tokenizer logic
│
└── frontend/
    ├── package.json
    ├── public/
    │   └── index.html
    └── src/
        ├── App.jsx
        ├── index.js
        ├── index.css
        └── components/
            ├── CodeInput.jsx        ← Code editor + examples
            ├── CodeHighlighter.jsx  ← Feature 2: Color highlighter
            ├── TokenTable.jsx       ← Feature 1: Token table
            └── SummaryBar.jsx       ← Token count summary
```

---

## 🚀 How to Run

### Terminal 1 — Backend
```bash
cd lexical-analyzer/backend
npm install
npm start
# Runs at http://localhost:5002
```

### Terminal 2 — Frontend
```bash
cd lexical-analyzer/frontend
npx create-react-app . --template minimal
# OR just run:
npm install
npm start
# Opens at http://localhost:3000
```

---

## ✅ Features

### Feature 1 — Token Table
- Breaks code into tokens
- Shows: Token Value, Type, Description
- Filter by token type
- Types: KEYWORD, IDENTIFIER, NUMBER, STRING, OPERATOR, DELIMITER, COMMENT

### Feature 2 — Code Highlighter
- Each token type gets a different color
- Keywords = Blue
- Identifiers = Black
- Numbers = Green
- Strings = Orange
- Operators = Red
- Delimiters = Purple
- Comments = Grey

---

## 🧠 Compiler Design Concepts

| Feature | Concept | Unit |
|---|---|---|
| Tokenizer | Lexical Analysis | Unit II |
| Token Types | Token Recognition | Unit II |
| Keywords | Reserved Words | Unit II |
| Identifiers | Symbol Recognition | Unit II |
| Comments | Source Cleaning | Unit II |

---

## 📡 API Endpoints

```
POST http://localhost:5002/api/tokenize   ← Main endpoint
GET  http://localhost:5002/api/examples   ← Example code
GET  http://localhost:5002/               ← Health check
```

# lexical-analyzer