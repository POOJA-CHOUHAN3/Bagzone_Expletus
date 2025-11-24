const express = require('express');
const router = express.Router();

// Correct import of controller functions
const { registerSeller, loginSeller } = require('../controllers/sellerAuthController');

// Register route
router.post('/register', registerSeller);

// Login route
router.post('/login', loginSeller);

module.exports = router;
