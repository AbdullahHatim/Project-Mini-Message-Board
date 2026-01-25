const pool = require('../db/pool');

async function getAllMessages() {
  const { rows } = await pool.query('SELECT id, username AS "user", text, added FROM messages');
  return rows;
}

async function getMessageById(id) {
  const { rows } = await pool.query('SELECT id, username AS "user", text, added FROM messages WHERE id = $1', [id]);
  return rows[0];
}

async function createMessage({ name, message }) {
  await pool.query('INSERT INTO messages (username, text) VALUES ($1, $2)', [name, message]);
}

module.exports = { getAllMessages, getMessageById, createMessage };
