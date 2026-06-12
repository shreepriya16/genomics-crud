const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// ✅ Serve frontend folder as static files
app.use(express.static(path.join(__dirname, '../frontend')));

// Connect to SQLite
const db = new sqlite3.Database('./gene.db');

// GET route: fetch all genes
app.get('/genes', (req, res) => {
  const sql = `SELECT gene_name, sequence FROM genes`;
  db.all(sql, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
