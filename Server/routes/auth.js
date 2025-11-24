const express = require('express');
const router = express.Router();

// Correct import of controller functions
const { registerCustomer, loginCustomer } = require('../controllers/authController');

// Register route
router.post('/register', registerCustomer);

// Login route
router.post('/login', loginCustomer);

module.exports = router;


// const express = require('express');
// const router = express.Router();

// // ✅ Correct import of controller functions
// const { registerCustomer, loginCustomer } = require('../controllers/authController');

// // ✅ Register route
// router.post('/register', registerCustomer);

// // ✅ Login route
// router.post('/login', loginCustomer);

// module.exports = router;


/*const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

// Routes
router.post("/signup", authController.signup);
router.post("/login", authController.login);

module.exports = router;
*/

/*const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

// Routes
router.post("/signup", authController.signup);
router.post("/login", authController.login);

module.exports = router;
*/