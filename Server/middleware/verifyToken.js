
const jwt = require("jsonwebtoken");
const Seller = require("../models/seller.model");

const verifySellerToken = async (req, res, next) => {
  try {
    const token = req.cookies?.sellerToken; // must match cookie name

    if (!token) {
      return res.status(401).json({ success: false, message: "Access denied. No token provided." });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Fetch seller from DB and attach to req
    const seller = await Seller.findById(decoded.id).select("-password");
    if (!seller) {
      return res.status(404).json({ success: false, message: "Seller not found." });
    }

    req.seller = seller; // now controllers can use req.seller
    next();
  } catch (err) {
    return res.status(403).json({
      success: false,
      message: "Invalid or expired token.",
      error: err.message,
    });
  }
};

module.exports = verifySellerToken;  // Export as **single function**
