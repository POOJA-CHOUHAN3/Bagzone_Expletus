const jwt = require("jsonwebtoken");

//veriy jwt token
exports.verifyToken = (req, res, next) => {
  if (!token)
    return res.status(401).json({ message: "Access denied. Token missing." });

  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    req.user = verified; // store user info in request(id,role)
    next();
  } catch (err) {
    return res.status(400).json({ message: "Invalid or expired token" });
  }
};


// allow only admin to perorm action
exports.verifyAdmin = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied. Admin only." });
  }
  next();
};

//const jwt = require("jsonwebtoken");

// //veriy jwt token
// exports.verifyToken = (req, res, next) => {
//   const authHeader = req.headers["authorization"];

//   if (!authHeader)
//     return res.status(401).json({ message: "Access denied. No token provided." });

//   const token = authHeader.split(" ")[1];

//   if (!token)
//     return res.status(401).json({ message: "Access denied. Token missing." });

//   try {
//     const verified = jwt.verify(token, process.env.JWT_SECRET);
//     req.user = verified; // store user info in request(id,role)
//     next();
//   } catch (err) {
//     return res.status(400).json({ message: "Invalid or expired token" });
//   }
// };


// // allow only admin to perorm action
// exports.verifyAdmin = (req, res, next) => {
//   if (req.user.role !== "admin") {
//     return res.status(403).json({ message: "Access denied. Admin only." });
//   }
//   next();
// };


// const jwt = require("jsonwebtoken");
// const Customer = require("../models/customer.model");
// require("dotenv").config();

// // ===================== VERIFY ACCESS TOKEN =====================
// exports.authMiddleware = async (req, res, next) => {
//   try {
//     const token = req.cookies.accessToken;

//     if (!token)
//       return res.status(401).json({ message: "Not authenticated. No token." });

//     const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);

//     const user = await Customer.findById(decoded.id);
//     if (!user)
//       return res.status(404).json({ message: "User not found" });

//     req.user = user; // attach logged user to request
//     next();

//   } catch (err) {
//     return res.status(401).json({ message: "Invalid or expired token" });
//   }
// };

// // ===================== ROLE AUTHORIZATION =====================
// exports.authorizeRoles = (...roles) => {
//   return (req, res, next) => {
//     if (!req.user)
//       return res.status(401).json({ message: "Not authenticated" });

//     if (!roles.includes(req.user.role))
//       return res.status(403).json({
//         message: `Access denied. Only [${roles.join(", ")}] allowed.`,
//       });

//     next();
//   };
// };











// /*const jwt = require("jsonwebtoken");

// //veriy jwt token
// exports.verifyToken = (req, res, next) => {
//   const authHeader = req.headers["authorization"];

//   if (!authHeader)
//     return res.status(401).json({ message: "Access denied. No token provided." });

//   const token = authHeader.split(" ")[1];

//   if (!token)
//     return res.status(401).json({ message: "Access denied. Token missing." });

//   try {
//     const verified = jwt.verify(token, process.env.JWT_SECRET);
//     req.user = verified; // store user info in request(id,role)
//     next();
//   } catch (err) {
//     return res.status(400).json({ message: "Invalid or expired token" });
//   }
// };


// // allow only admin to perorm action
// exports.verifyAdmin = (req, res, next) => {
//   if (req.user.role !== "admin") {
//     return res.status(403).json({ message: "Access denied. Admin only." });
//   }
//   next();
// };*/
// // const jwt = require("jsonwebtoken");

// // exports.verifyToken = (req, res, next) => {
// //   const authHeader = req.headers["authorization"];
// //   if (!authHeader)
// //     return res.status(401).json({ message: "Access denied. No token provided." });

// //   const token = authHeader.split(" ")[1];
// //   if (!token)
// //     return res.status(401).json({ message: "Access denied. Token missing." });

// //   try {
// //     const verified = jwt.verify(token, process.env.JWT_SECRET);
// //     req.user = verified; // store user info in request
// //     next();
// //   } catch (err) {
// //     return res.status(400).json({ message: "Invalid or expired token" });
// //   }
// // };

// // exports.verifyAdmin = (req, res, next) => {
// //   if (req.user.role !== "admin") {
// //     return res.status(403).json({ message: "Access denied. Admin only." });
// //   }
// //   next();
// // };