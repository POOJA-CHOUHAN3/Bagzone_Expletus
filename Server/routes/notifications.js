const express = require("express");
const router = express.Router();
const Notification = require("../models/notification.model");

// GET notifications for seller
router.get("/:sellerId", async (req, res) => {
  try {
    const notifs = await Notification.find({ sellerId: req.params.sellerId })
      .sort({ createdAt: -1 });

    res.json(notifs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Mark as READ
router.put("/read/:notifId", async (req, res) => {
  try {
    const updated = await Notification.findByIdAndUpdate(
      req.params.notifId,
      { read: true },
      { new: true }
    );

    res.json({ message: "Notification marked as read", updated });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE notification
router.delete("/:notifId", async (req, res) => {
  try {
    await Notification.findByIdAndDelete(req.params.notifId);
    res.json({ message: "Notification deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
