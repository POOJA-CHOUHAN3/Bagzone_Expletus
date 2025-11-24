const jwt = require("jsonwebtoken");
const Seller = require("../models/seller.model");

exports.sellerAuth = async (req, res, next) => {
  try {
    const token = req.cookies.Stoken;

    if (!token)
      return res.status(401).json({ message: "No seller token provided" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const seller = await Seller.findById(decoded.Sid);

    if (!seller)
      return res.status(404).json({ message: "Seller not found" });

    req.seller = seller;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

exports.isSeller = (req, res, next) => {
  if (req.seller.role !== "seller")
    return res.status(403).json({ message: "Seller access only" });

  next();
};



// const jwt = require("jsonwebtoken");
// const Seller = require("../models/seller.model");
// require("dotenv").config();

// exports.sellerAuth = async (req, res, next) => {
//   try {
//     // Read token from cookies
//     const token = req.cookies.sellerToken;

//     if (!token) {
//       return res.status(401).json({
//         message: "Access denied. No seller token provided.",
//       });
//     }

//  // Verify token
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);

//     // Find seller by decoded token id
//     const seller = await Seller.findById(decoded.id);

//     if (!seller) {
//       return res.status(404).json({ message: "Seller not found" });
//     }

//     // Attach seller to request
//     req.seller = seller;

//     next(); // Proceed to the next middleware or controller
//   } catch (err) {
//     console.error("Seller Auth Error:", err);
//     return res.status(401).json({ message: "Invalid or expired token" });
//   }
// };

// //  OPTIONAL ROLE CHECK
// exports.isSeller = (req, res, next) => {
//   if (req.seller.role !== "seller") {
//     return res.status(403).json({ message: "Access denied. Seller only route." });
//   }
//   next();
// }; 0
