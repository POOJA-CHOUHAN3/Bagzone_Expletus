const express = require("express");
const router = express.Router();

router.get("/contact", (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      message: "📞 Contact us for any support",
      contact: {
        email: "support@example.com",
        phone: "+91-9876543210",
      },
    });
  } catch (err) {
    next(err);
  }
});

// POST contact message
router.post("/contact", (req, res, next) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    res.status(201).json({
      success: true,
      message: `Thanks ${name}, we received your message!`,
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
