const express = require("express");
const router = express.Router();

router.get("/home", (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      message: "🏠 Welcome to the Home Page",
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
