const jwt = require("jsonwebtoken");

// Seller authentication middleware
const verifySellerToken = (req, res, next) => {
  try {
    const token = req.cookies.sellerToken; // must match cookie name

    if (!token) {
      return res.status(401).json({ success: false, message: "Access denied. No token provided." });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Store seller id and role in request
    req.id = decoded.id;     
    req.role = decoded.role; 

    next();
  } catch (err) {
    return res.status(403).json({ success: false, message: "Invalid or expired token", error: err });
  }
};


// (Optional) Verify Customer Token
const verifyCustomerToken = (req, res, next) => {
  try {
    const token = req.cookies.customerToken;
    if (!token) return res.status(401).json({ success: false, message: "Unauthorized customer." });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.id = decoded.id;
    req.role = decoded.role;
    next();
  } catch (error) {
    return res.status(400).json({ success: false, message: "Invalid or expired token.", error });
  }
};

module.exports = {
  verifySellerToken,
  verifyCustomerToken,
};