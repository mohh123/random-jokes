import db from './db.js';
import fetch from 'node-fetch';

const SOURCE =
  'https://raw.githubusercontent.com/15Dkatz/official_joke_api/master/jokes/index.json';

async function seed() {
  console.log('Fetching jokes from GitHub...');
  const res = await fetch(SOURCE);
  if (!res.ok) throw new Error('Failed to fetch jokes JSON');
  const jokes = await res.json();

  console.log(`Fetched ${jokes.length} jokes. Inserting into SQLite...`);

  const insert = db.prepare(`
    INSERT OR REPLACE INTO jokes (id, type, setup, punchline)
    VALUES (@id, @type, @setup, @punchline)
  `);

  const insertMany = db.transaction((rows) => {
    let counter = 1;
    for (const j of rows) {
      // ✅ Assign a numeric ID if missing
      const row = {
        id: j.id ?? counter++,
        type: j.type || 'general',
        setup: j.setup || '',
        punchline: j.punchline || ''
      };
      insert.run(row);
    }
  });

  insertMany(jokes);

  const count = db.prepare('SELECT COUNT(*) as c FROM jokes').get().c;
  console.log(`✅ Seed complete. ${count} jokes saved.`);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
