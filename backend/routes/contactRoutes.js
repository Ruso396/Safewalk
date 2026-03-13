const express = require('express');
const { addContact, getContacts, deleteContact } = require('../controllers/contactController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// Add contact (protected)
router.post('/add', protect, addContact);

// Get contacts for logged-in user (protected)
router.get('/', protect, getContacts);

// Delete contact by id (protected)
router.delete('/:id', protect, deleteContact);

module.exports = router;

