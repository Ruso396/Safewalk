const pool = require('../config/db');

const createUser = async ({ name, email, mobile, passwordHash, profilePhotoPath }) => {
  const [result] = await pool.execute(
    `INSERT INTO users (name, email, mobile, password, profile_photo) VALUES (?, ?, ?, ?, ?)`,
    [name, email, mobile, passwordHash, profilePhotoPath]
  );
  return result.insertId;
};

const findUserByEmail = async (email) => {
  const [rows] = await pool.execute(
    `SELECT id, name, email, mobile, password, profile_photo, created_at FROM users WHERE email = ? LIMIT 1`,
    [email]
  );
  return rows[0] || null;
};

const findUserById = async (id) => {
  const [rows] = await pool.execute(
    `SELECT id, name, email, mobile, password, profile_photo, created_at FROM users WHERE id = ? LIMIT 1`,
    [id]
  );
  return rows[0] || null;
};

module.exports = {
  createUser,
  findUserByEmail,
  findUserById
};

