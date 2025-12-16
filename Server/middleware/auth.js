
// // // middleware/auth.js
// // const jwt = require("jsonwebtoken");
// // const Seller = require("../models/seller.model");

// // // ------------------------------------------------------------
// // // 1) GENERAL TOKEN VERIFIER (for any user: admin, customer, seller)
// // // ------------------------------------------------------------
// // exports.verifyToken = (req, res, next) => {
// //   try {
// //     // Token from cookie or Authorization header
// //     const token =
// //       req.cookies.token ||
// //       req.headers.authorization?.split(" ")[1];

// //     if (!token) {
// //       return res.status(401).json({ message: "Access denied. Token missing." });
// //     }

// //     const verified = jwt.verify(token, process.env.JWT_SECRET);

// //     req.user = verified; // {id, role}
// //     next();
// //   } catch (err) {
// //     return res.status(400).json({ message: "Invalid or expired token" });
// //   }
// // };

// // // ------------------------------------------------------------
// // // 2) ADMIN ROLE CHECK
// // // ------------------------------------------------------------
// // exports.verifyAdmin = (req, res, next) => {
// //   if (!req.user || req.user.role !== "admin") {
// //     return res.status(403).json({ message: "Access denied. Admin only." });
// //   }
// //   next();
// // };

// // // ------------------------------------------------------------
// // // 3) SELLER TOKEN VERIFIER
// // // ------------------------------------------------------------
// // exports.verifySellerToken = async (req, res, next) => {
// //   try {
// //     const token =
// //       req.cookies.sellerToken ||
// //       req.headers.authorization?.split(" ")[1];

// //     if (!token) {
// //       return res.status(401).json({
// //         success: false,
// //         message: "Access denied. No seller token provided.",
// //       });
// //     }

// //     const decoded = jwt.verify(token, process.env.JWT_SECRET);

// //     const seller = await Seller.findById(decoded.id);
// //     if (!seller) {
// //       return res.status(404).json({ message: "Seller not found" });
// //     }

// //     req.seller = seller;
// //     next();
// //   } catch (err) {
// //     return res.status(403).json({
// //       success: false,
// //       message: "Invalid or expired seller token",
// //       error: err.message,
// //     });
// //   }
// // };

// // // ------------------------------------------------------------
// // // 4) CUSTOMER TOKEN VERIFIER (optional)
// // // ------------------------------------------------------------
// // exports.verifyCustomerToken = (req, res, next) => {
// //   try {
// //     const token =
// //       req.cookies.customerToken ||
// //       req.headers.authorization?.split(" ")[1];

// //     if (!token) {
// //       return res.status(401).json({
// //         success: false,
// //         message: "Unauthorized customer. Token missing.",
// //       });
// //     }

// //     const decoded = jwt.verify(token, process.env.JWT_SECRET);

// //     req.customer = { id: decoded.id, role: decoded.role };

// //     next();
// //   } catch (error) {
// //     return res.status(400).json({
// //       success: false,
// //       message: "Invalid or expired customer token.",
// //       error: error.message,
// //     });
// //   }
// // };


// // middleware/auth.js
// const jwt = require("jsonwebtoken");
// const Seller = require("../models/seller.model");
// const Admin = require("../models/admin.model");
// const Customer = require("../models/customer.model"); // only if needed

// // ------------------------------------------------------------
// // 1) GENERAL TOKEN VERIFIER (ANY USER: admin, customer, seller)
// // ------------------------------------------------------------
// exports.verifyToken = (req, res, next) => {
//   try {
//     const token =
//       req.cookies.token ||
//       req.headers.authorization?.split(" ")[1];

//     if (!token) {
//       return res.status(401).json({ message: "Access denied. Token missing." });
//     }

//     const decoded = jwt.verify(token, process.env.JWT_SECRET);

//     req.user = decoded; // contains { id, role }
//     next();
//   } catch (err) {
//     return res.status(400).json({ message: "Invalid or expired token" });
//   }
// };

// // ------------------------------------------------------------
// // 2) ADMIN ROLE CHECK (supports superadmin, admin, manager, editor)
// // ------------------------------------------------------------
// exports.verifyAdmin = (req, res, next) => {
//   try {
//     const allowedRoles = ["superadmin", "admin", "manager", "editor"];

//     if (!req.user || !allowedRoles.includes(req.user.role)) {
//       return res.status(403).json({
//         message: "Access denied. Admin privileges required.",
//       });
//     }

//     next();
//   } catch (error) {
//     res.status(500).json({ message: "Server error in verifyAdmin" });
//   }
// };

// // ------------------------------------------------------------
// // 3) VERIFY ADMIN by TOKEN (loads admin from DB)
// // (Optional: use when you need full Admin document, not just role)
// // ------------------------------------------------------------
// exports.verifyAdminToken = async (req, res, next) => {
//   try {
//     const token =
//       req.cookies.adminToken ||
//       req.headers.authorization?.split(" ")[1];

//     if (!token) {
//       return res.status(401).json({ message: "Admin token missing" });
//     }

//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     const admin = await Admin.findById(decoded.id);

//     if (!admin) {
//       return res.status(404).json({ message: "Admin user not found" });
//     }

//     req.admin = admin;
//     next();
//   } catch (error) {
//     res.status(400).json({ message: "Invalid Admin token", error: error.message });
//   }
// };

// // ------------------------------------------------------------
// // 4) SELLER TOKEN VERIFIER
// // ------------------------------------------------------------
// exports.verifySellerToken = async (req, res, next) => {
//   try {
//     const token =
//       req.cookies.sellerToken ||
//       req.headers.authorization?.split(" ")[1];

//     if (!token) {
//       return res.status(401).json({
//         success: false,
//         message: "Access denied. No seller token provided.",
//       });
//     }

//     const decoded = jwt.verify(token, process.env.JWT_SECRET);

//     const seller = await Seller.findById(decoded.id);
//     if (!seller) {
//       return res.status(404).json({ message: "Seller not found" });
//     }

//     req.seller = seller;
//     next();
//   } catch (err) {
//     return res.status(403).json({
//       success: false,
//       message: "Invalid or expired seller token",
//       error: err.message,
//     });
//   }
// };

// // ------------------------------------------------------------
// // 5) CUSTOMER TOKEN VERIFIER (if your project uses customers)
// // ------------------------------------------------------------
// exports.verifyCustomerToken = async (req, res, next) => {
//   try {
//     const token =
//       req.cookies.customerToken ||
//       req.headers.authorization?.split(" ")[1];

//     if (!token) {
//       return res.status(401).json({
//         success: false,
//         message: "Unauthorized customer. Token missing.",
//       });
//     }

//     const decoded = jwt.verify(token, process.env.JWT_SECRET);

//     const customer = await Customer.findById(decoded.id);
//     if (!customer) {
//       return res.status(404).json({ message: "Customer not found" });
//     }

//     req.customer = customer;
//     next();
//   } catch (error) {
//     return res.status(400).json({
//       success: false,
//       message: "Invalid or expired customer token.",
//       error: error.message,
//     });
//   }
// };


// const jwt = require("jsonwebtoken");
// const Admin = require("../models/admin.model");
// const Seller = require("../models/seller.model");
// const Customer = require("../models/customer.model"); // optional

// // ------------------------------------------------------------
// // 1) PROTECT ROUTE (general token verification for any user)
// // ------------------------------------------------------------
// exports.protect = async (req, res, next) => {
//   try {
//     const token =
//       req.cookies.Admintoken ||
//       req.headers.authorization?.split(" ")[1];

//     if (!token) {
//       return res.status(401).json({ message: "Access denied. Token missing." });
//     }

//     const decoded = jwt.verify(token, process.env.JWT_SECRET);

//     // Load admin if token belongs to an admin
//     if (decoded.role === "admin") {
//       const admin = await Admin.findById(decoded.id);
//       if (!admin) return res.status(404).json({ message: "Admin not found" });
//       req.user = admin; // attach full admin object
//     }

//     // Optionally handle sellers or customers if needed
//     // else if (decoded.role === "seller") { ... }
//     // else if (decoded.role === "customer") { ... }

//     next();
//   } catch (err) {
//     return res.status(401).json({ message: "Invalid or expired token", error: err.message });
//   }
// };

// // ------------------------------------------------------------
// // 2) ADMIN ROLE CHECK (only admin role allowed)
// // ------------------------------------------------------------
// exports.verifyAdmin = (req, res, next) => {
//   if (!req.user || req.user.role !== "admin") {
//     return res.status(403).json({ message: "Access denied. Admin only." });
//   }
//   next();
// };

// // ------------------------------------------------------------
// // 3) SELLER TOKEN VERIFIER (optional, if you have sellers)
// // ------------------------------------------------------------
// exports.verifySellerToken = async (req, res, next) => {
//   try {
//     const token =
//       req.cookies.sellerToken ||
//       req.headers.authorization?.split(" ")[1];

//     if (!token) {
//       return res.status(401).json({
//         success: false,
//         message: "Access denied. No seller token provided.",
//       });
//     }

//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     const seller = await Seller.findById(decoded.id);

//     if (!seller) return res.status(404).json({ message: "Seller not found" });
//     req.seller = seller;
//     next();
//   } catch (err) {
//     return res.status(403).json({
//       success: false,
//       message: "Invalid or expired seller token",
//       error: err.message,
//     });
//   }
// };

// // ------------------------------------------------------------
// // 4) CUSTOMER TOKEN VERIFIER (optional)
// // ------------------------------------------------------------
// exports.verifyCustomerToken = async (req, res, next) => {
//   try {
//     const token =
//       req.cookies.customerToken ||
//       req.headers.authorization?.split(" ")[1];

//     if (!token) {
//       return res.status(401).json({
//         success: false,
//         message: "Unauthorized customer. Token missing.",
//       });
//     }

//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     const customer = await Customer.findById(decoded.id);

//     if (!customer) return res.status(404).json({ message: "Customer not found" });
//     req.customer = customer;
//     next();
//   } catch (error) {
//     return res.status(400).json({
//       success: false,
//       message: "Invalid or expired customer token.",
//       error: error.message,
//     });
//   }
// };

// const jwt = require("jsonwebtoken");
// const Admin = require("../models/admin.model");
// const Seller = require("../models/seller.model");
// const Customer = require("../models/customer.model"); // optional

// // ------------------------------------------------------------
// // 1) PROTECT ROUTE (general token verification for any user)
// // ------------------------------------------------------------
// exports.protect = async (req, res, next) => {
//   try {
//     // Admin token cookie renamed to 'AdminToken'
//     const token =
//       req.cookies.AdminToken ||
//       req.headers.authorization?.split(" ")[1];

//     if (!token) {
//       return res.status(401).json({ message: "Access denied. Token missing." });
//     }

//     const decoded = jwt.verify(token, process.env.JWT_SECRET);

//     // Load admin if token belongs to an admin
//     if (decoded.role === "admin") {
//       const admin = await Admin.findById(decoded.id);
//       if (!admin) return res.status(404).json({ message: "Admin not found" });
//       req.user = admin; // attach full admin object
//     }

//     // Optionally handle sellers or customers if needed
//     // else if (decoded.role === "seller") { ... }
//     // else if (decoded.role === "customer") { ... }

//     next();
//   } catch (err) {
//     return res.status(401).json({ message: "Invalid or expired token", error: err.message });
//   }
// };

// // ------------------------------------------------------------
// // 2) ADMIN ROLE CHECK (only admin role allowed)
// // ------------------------------------------------------------
// exports.verifyAdmin = (req, res, next) => {
//   if (!req.user || req.user.role !== "admin") {
//     return res.status(403).json({ message: "Access denied. Admin only." });
//   }
//   next();
// };

// // ------------------------------------------------------------
// // 3) SELLER TOKEN VERIFIER (optional, if you have sellers)
// // ------------------------------------------------------------
// exports.verifySellerToken = async (req, res, next) => {
//   try {
//     const token =
//       req.cookies.sellerToken ||
//       req.headers.authorization?.split(" ")[1];

//     if (!token) {
//       return res.status(401).json({
//         success: false,
//         message: "Access denied. No seller token provided.",
//       });
//     }

//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     const seller = await Seller.findById(decoded.id);

//     if (!seller) return res.status(404).json({ message: "Seller not found" });
//     req.seller = seller;
//     next();
//   } catch (err) {
//     return res.status(403).json({
//       success: false,
//       message: "Invalid or expired seller token",
//       error: err.message,
//     });
//   }
// };

// // ------------------------------------------------------------
// // 4) CUSTOMER TOKEN VERIFIER (optional)
// // ------------------------------------------------------------
// exports.verifyCustomerToken = async (req, res, next) => {
//   try {
//     const token =
//       req.cookies.customerToken ||
//       req.headers.authorization?.split(" ")[1];

//     if (!token) {
//       return res.status(401).json({
//         success: false,
//         message: "Unauthorized customer. Token missing.",
//       });
//     }

//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     const customer = await Customer.findById(decoded.id);

//     if (!customer) return res.status(404).json({ message: "Customer not found" });
//     req.customer = customer;
//     next();
//   } catch (error) {
//     return res.status(400).json({
//       success: false,
//       message: "Invalid or expired customer token.",
//       error: error.message,
//     });
//   }
// };

const jwt = require("jsonwebtoken");
const Admin = require("../models/admin.model");
const Seller = require("../models/seller.model");
const Customer = require("../models/customer.model");

// ------------------------------------------------------------
// 1) PROTECT ROUTE (handles admin / seller / customer)
// ------------------------------------------------------------
exports.protect = async (req, res, next) => {
  try {
    const token =
      req.cookies?.AdminToken ||
      req.cookies?.sellerToken ||
      req.cookies?.customerToken ||
      req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({ message: "Access denied. Token missing." });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // ---------------- ADMIN ----------------
    if (decoded.role === "admin") {
      const admin = await Admin.findById(decoded.id);
      if (!admin) {
        return res.status(404).json({ message: "Admin not found" });
      }
      req.user = admin;
      req.user.role = "admin";
    }

    // ---------------- SELLER ----------------
    else if (decoded.role === "seller") {
      const seller = await Seller.findById(decoded.id);
      if (!seller) {
        return res.status(404).json({ message: "Seller not found" });
      }
      req.user = seller;
      req.user.role = "seller";
    }

    // ---------------- CUSTOMER ----------------
    else if (decoded.role === "customer") {
      const customer = await Customer.findById(decoded.id);
      if (!customer) {
        return res.status(404).json({ message: "Customer not found" });
      }
      req.user = customer;
      req.user.role = "customer";
    }

    else {
      return res.status(403).json({ message: "Invalid user role" });
    }

    next();
  } catch (err) {
    return res.status(401).json({
      message: "Invalid or expired token",
      error: err.message,
    });
  }
};

// ------------------------------------------------------------
// 2) ADMIN ROLE CHECK
// ------------------------------------------------------------
exports.verifyAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied. Admin only." });
  }
  next();
};

// ------------------------------------------------------------
// 3) SELLER ROLE CHECK
// ------------------------------------------------------------
exports.verifySeller = (req, res, next) => {
  if (!req.user || req.user.role !== "seller") {
    return res.status(403).json({ message: "Access denied. Seller only." });
  }
  next();
};

// ------------------------------------------------------------
// 4) CUSTOMER ROLE CHECK
// ------------------------------------------------------------
exports.verifyCustomer = (req, res, next) => {
  if (!req.user || req.user.role !== "customer") {
    return res.status(403).json({ message: "Access denied. Customer only." });
  }
  next();
};
