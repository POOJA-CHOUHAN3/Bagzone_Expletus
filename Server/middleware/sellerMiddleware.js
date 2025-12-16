// middleware/verifySeller.js
const jwt = require("jsonwebtoken");
const Seller = require("../models/seller.model");

module.exports = async (req, res, next) => {
  try {
    const token =
      req.cookies?.sellerToken ||
      req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({ message: "Seller login required" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const seller = await Seller.findById(decoded.id);
    if (!seller) {
      return res.status(404).json({ message: "Seller not found" });
    }

    if (seller.role.toLowerCase() !== "seller") {
      return res.status(403).json({ message: "Access denied. Seller only." });
    }

    req.seller = seller;
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid or expired token" });
  }
};
