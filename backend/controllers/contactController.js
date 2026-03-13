const {
  createContact,
  getContactsByUserId,
  findByUserIdAndNumber,
  deleteContactByIdAndUser
} = require('../models/contactModel');

// POST /api/contacts/add
const addContact = async (req, res, next) => {
  try {
    const userId = req.user && req.user.id;
    const { contact_name, contact_number } = req.body;

    if (!contact_name || !contact_number) {
      return res.status(400).json({
        success: false,
        message: 'contact_name and contact_number are required'
      });
    }

    const normalizedNumber = String(contact_number).trim();
    const existing = await findByUserIdAndNumber(userId, normalizedNumber);
    if (existing) {
      return res.status(400).json({
        success: false,
        message: 'This contact number is already added.'
      });
    }

    const contactId = await createContact({
      userId,
      contactName: (contact_name || '').trim(),
      contactNumber: normalizedNumber
    });

    return res.status(201).json({
      success: true,
      message: 'Contact added successfully',
      data: {
        id: contactId,
        user_id: userId,
        contact_name: (contact_name || '').trim(),
        contact_number: normalizedNumber
      }
    });
  } catch (err) {
    return next(err);
  }
};

// GET /api/contacts
const getContacts = async (req, res, next) => {
  try {
    const userId = req.user && req.user.id;

    const contacts = await getContactsByUserId(userId);

    return res.status(200).json({
      success: true,
      message: 'Contacts fetched successfully',
      data: contacts
    });
  } catch (err) {
    return next(err);
  }
};

// DELETE /api/contacts/:id
const deleteContact = async (req, res, next) => {
  try {
    const userId = req.user && req.user.id;
    const contactId = parseInt(req.params.id, 10);

    if (isNaN(contactId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid contact id'
      });
    }

    const deleted = await deleteContactByIdAndUser(contactId, userId);
    if (deleted === 0) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Contact deleted successfully'
    });
  } catch (err) {
    return next(err);
  }
};

module.exports = {
  addContact,
  getContacts,
  deleteContact
};

