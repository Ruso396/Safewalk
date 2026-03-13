const express = require('express');
const { register, login } = require('../controllers/authController');
const { upload } = require('../middleware/uploadMiddleware');

const router = express.Router();

// Register with optional profile photo upload
router.post('/register', upload.single('profile_photo'), register);

// Login
router.post('/login', login);

module.exports = router;

