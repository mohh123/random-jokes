import Database from 'better-sqlite3';

const db = new Database('jokes.db');

db.exec(`
  CREATE TABLE IF NOT EXISTS jokes (
    id INTEGER PRIMARY KEY,
    type TEXT NOT NULL,
    setup TEXT NOT NULL,
    punchline TEXT NOT NULL
  );
`);

export default db;
