const { Pool } = require('pg');

const { getLogger } = require('./logger.service');

let pool;

const init = async () => {
  if (pool) {
    return;
  }
  pool = new Pool();
  pool.on('error', (err, /* client */) => {
    getLogger().error('Unexpected error on idle client', err);
    process.exit(1);
  });
  getLogger().info('postgresql service initialized');
};

const tx = async (cb) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    await cb(client);
    await client.query('COMMIT');
  } catch (e) {
    await client.query('ROLLBACK');
    throw e;
  } finally {
    client.release();
  }
};

const tx2 = async (cb) => {
  const client = await pool.connect();
  let results;
  try {
    await client.query('BEGIN');
    results = await cb(client);
    await client.query('COMMIT');
  } catch (e) {
    await client.query('ROLLBACK');
    throw e;
  } finally {
    client.release();
  }
  return results;
};

const db = {
  tx,
  tx2,
  init,
};

module.exports = db;
