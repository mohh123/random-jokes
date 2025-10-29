import express from 'express';
import db from './db.js';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Serve static files (frontend)
app.use(express.static(path.join(__dirname, 'public')));

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

// Get random joke
app.get('/api/jokes/random', (req, res) => {
  const joke = db.prepare('SELECT * FROM jokes ORDER BY RANDOM() LIMIT 1').get();
  if (!joke) return res.status(404).json({ error: 'No jokes found. Please seed the database.' });
  res.json(joke);
});

// Fallback to frontend
app.get('*', (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => console.log(`✅ Server running on port ${PORT}`));
