const { Client } = require('pg');

const databaseTest = process.env.PGHOST ? test : test.skip;

databaseTest('PostgreSQL accepts queries in the configured database', async () => {
  const client = new Client({ connectionTimeoutMillis: 3000 });
  await client.connect();
  try {
    const result = await client.query('SELECT current_database() AS name');
    expect(result.rows[0].name).toBe(process.env.PGDATABASE);
  } finally {
    await client.end();
  }
});
