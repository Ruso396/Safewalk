const pool = require('../config/db');

const createContact = async ({ userId, contactName, contactNumber }) => {
  const [result] = await pool.execute(
    `INSERT INTO contacts (user_id, contact_name, contact_number) VALUES (?, ?, ?)`,
    [userId, contactName, contactNumber]
  );
  return result.insertId;
};

const getContactsByUserId = async (userId) => {
  const [rows] = await pool.execute(
    `SELECT id, user_id, contact_name, contact_number, created_at FROM contacts WHERE user_id = ? ORDER BY created_at DESC`,
    [userId]
  );
  return rows;
};

const findByUserIdAndNumber = async (userId, contactNumber) => {
  const [rows] = await pool.execute(
    `SELECT id FROM contacts WHERE user_id = ? AND contact_number = ?`,
    [userId, contactNumber]
  );
  return rows[0] || null;
};

const deleteContactByIdAndUser = async (contactId, userId) => {
  const [result] = await pool.execute(
    `DELETE FROM contacts WHERE id = ? AND user_id = ?`,
    [contactId, userId]
  );
  return result.affectedRows;
};

module.exports = {
  createContact,
  getContactsByUserId,
  findByUserIdAndNumber,
  deleteContactByIdAndUser
};

