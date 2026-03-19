const express = require('express');
const Database = require('better-sqlite3');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Create DB and table
const db = new Database('game.db');
db.exec(`
  CREATE TABLE IF NOT EXISTS sessions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    correct_answers INTEGER DEFAULT 0,
    total_attempts INTEGER DEFAULT 0,
    completed INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// POST /sessions - start a new session
app.post('/sessions', (req, res) => {
  const result = db.prepare('INSERT INTO sessions DEFAULT VALUES').run();
  res.json({ id: result.lastInsertRowid });
});

// PUT /sessions/:id - finish a session with results
app.put('/sessions/:id', (req, res) => {
  const { correct_answers, total_attempts } = req.body;
  db.prepare(`
    UPDATE sessions SET correct_answers = ?, total_attempts = ?, completed = 1 WHERE id = ?
  `).run(correct_answers, total_attempts, req.params.id);
  res.json({ success: true });
});

// GET /stats - return aggregated stats
app.get('/stats', (req, res) => {
  const stats = db.prepare(`
    SELECT 
      COUNT(*) as totalGames,
      SUM(correct_answers) as totalCorrectAnswers,
      SUM(total_attempts) as totalAttempts,
      ROUND(AVG(CASE WHEN total_attempts > 0 THEN (correct_answers * 100.0 / total_attempts) ELSE 0 END), 1) as averageScore
    FROM sessions WHERE completed = 1
  `).get();
  res.json(stats);
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));