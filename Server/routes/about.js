const express = require("express");
const router = express.Router();

router.get("/about", (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      message: "ℹ️ About Page - Learn more about our Express API",
      info: {
        developer: "Your Name",
        version: "1.0.0",
        tools: ["Node.js", "Express.js", "JSON file storage"],
      },
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
