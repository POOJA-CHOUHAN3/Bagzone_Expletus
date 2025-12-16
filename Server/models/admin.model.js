// const mongoose = require('mongoose');
// const bcrypt = require('bcryptjs');

// const AdminSchema = new mongoose.Schema({

//   // ----------------------------
//   // Basic Information
//   // ----------------------------
//   name: {
//     type: String,
//     required: true,
//     trim: true,
//     minlength: 2,
//     maxlength: 150
//   },

//   email: {
//     type: String,
//     required: true,
//     unique: true,
//     lowercase: true,
//     trim: true,
//     match: [/^\S+@\S+\.\S+$/, "Invalid email format"]
//   },

//   password: {
//     type: String,
//     required: true,
//     minlength: 6,
//     select: false
//   },

//   phone: {
//     type: String,
//     match: [/^[0-9]{10,15}$/, "Phone must be 10–15 digits"]
//   },

//   profileImage: {
//     type: String,
//     default: null
//   },

//   // ----------------------------
//   // Roles & Permissions
//   // ----------------------------
//   role: {
//     type: String,
//     enum: ['superadmin', 'admin', 'manager', 'editor'],
//     default: 'admin'
//   },

//   permissions: {
//     type: [String],         // example: ["manage_products", "approve_products"]
//     default: []
//   },

//   // ----------------------------
//   // MFA (Multi-factor Authentication)
//   // ----------------------------
//   mfaEnabled: { type: Boolean, default: false },
//   mfaSecret: { type: String, select: false },  

//   // ----------------------------
//   // Security & Account Lock
//   // ----------------------------
//   failedLoginAttempts: { type: Number, default: 0 },
//   accountLockedUntil: { type: Date, default: null },
//   lastPasswordChange: { type: Date, default: Date.now },

//   // ----------------------------
//   // Login Activity
//   // ----------------------------
//   lastLogin: { type: Date, default: null },
//   lastLoginIP: { type: String, default: null },
//   lastLoginUserAgent: { type: String, default: null },

//   loginHistory: [{
//     ip: String,
//     userAgent: String,
//     date: { type: Date, default: Date.now }
//   }],

//   // ----------------------------
//   // Product Approval System
//   // ----------------------------
//   approvedProducts: [
//     { type: mongoose.Schema.Types.ObjectId, ref: 'Product' }
//   ],

//   rejectedProducts: [
//     { type: mongoose.Schema.Types.ObjectId, ref: 'Product' }
//   ],

//   // ----------------------------
//   // Responsibilities (Management)
//   // ----------------------------
//   productsAdded: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }],
//   managedCategories: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Category' }],
//   managedBrands: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Brand' }],
//   managedMaterials: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Material' }],

//     // ----------------------------
//   // Audit Fields
//   // ----------------------------
//   createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "Admin", default: null },
//   updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Admin", default: null },

//   // ----------------------------
//   // Account Status
//   // ----------------------------
//   isActive: { type: Boolean, default: true },
//   isSuspended: { type: Boolean, default: false },
//   suspensionReason: { type: String, default: null },
//   suspensionExpiresAt: { type: Date, default: null }

// }, { timestamps: true });


// // -----------------------------------------------------
// // Password Hashing Middleware
// // -----------------------------------------------------
// AdminSchema.pre('save', async function (next) {
//   if (!this.isModified('password')) return next();

//   const salt = await bcrypt.genSalt(10);
//   this.password = await bcrypt.hash(this.password, salt);

//   this.lastPasswordChange = new Date();
//   next();
// });

// // -----------------------------------------------------
// // Compare Password
// // -----------------------------------------------------
// AdminSchema.methods.comparePassword = function (candidatePassword) {
//   return bcrypt.compare(candidatePassword, this.password);
// };

// // -----------------------------------------------------
// // Record Login Activity
// // -----------------------------------------------------
// AdminSchema.methods.recordLogin = function (ip, userAgent) {
//   this.lastLogin = new Date();
//   this.lastLoginIP = ip;
//   this.lastLoginUserAgent = userAgent;

//   this.loginHistory.push({ ip, userAgent });
//   return this.save();
// };

// module.exports = mongoose.model("Admin", AdminSchema);



const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const AdminSchema = new mongoose.Schema({

  // ============================
  // BASIC INFO
  // ============================
  name: {
    type: String,
    required: true,
    trim: true,
    minlength: 2,
    maxlength: 150,
  },

  email: {
    type: String,
    required: true,
    unique: true, // 🔥 single admin enforced by controller
    lowercase: true,
    trim: true,
  },

  password: {
    type: String,
    required: true,
    minlength: 6,
    select: false,
  },

  phone: String,
  profileImage: { type: String, default: null },

  // ============================
  // ROLE (SINGLE ADMIN SYSTEM)
  // ============================
  role: {
    type: String,
    enum: ["admin"],   // 🔥 only admin
    default: "admin",
    immutable: true,
  },

  // ============================
  // SECURITY
  // ============================
  failedLoginAttempts: { type: Number, default: 0 },
  accountLockedUntil: { type: Date, default: null },
  lastPasswordChange: { type: Date, default: Date.now },

  // ============================
  // LOGIN TRACKING
  // ============================
  lastLogin: Date,
  lastLoginIP: String,
  lastLoginUserAgent: String,

  loginHistory: [{
    ip: String,
    userAgent: String,
    date: { type: Date, default: Date.now },
  }],

  // ============================
  // PRODUCT CONTROL (AUDIT)
  // ============================
  productsAdded: [
    { type: mongoose.Schema.Types.ObjectId, ref: "Product" }
  ],

  approvedProducts: [
    { type: mongoose.Schema.Types.ObjectId, ref: "Product" }
  ],

  rejectedProducts: [
    { type: mongoose.Schema.Types.ObjectId, ref: "Product" }
  ],

  // ============================
  // CATEGORY / BRAND / MATERIAL
  // ============================
  managedCategories: [
    { type: mongoose.Schema.Types.ObjectId, ref: "Category" }
  ],

  managedBrands: [
    { type: mongoose.Schema.Types.ObjectId, ref: "Brand" }
  ],

  managedMaterials: [
    { type: mongoose.Schema.Types.ObjectId, ref: "Material" }
  ],

  // ============================
  // ACCOUNT STATUS
  // ============================
  isActive: { type: Boolean, default: true },

}, { timestamps: true });


// ============================
// PASSWORD HASH
// ============================
AdminSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  this.lastPasswordChange = new Date();
  next();
});

// ============================
// COMPARE PASSWORD
// ============================
AdminSchema.methods.comparePassword = function (password) {
  return bcrypt.compare(password, this.password);
};

// ============================
// RECORD LOGIN
// ============================
AdminSchema.methods.recordLogin = function (ip, userAgent) {
  this.lastLogin = new Date();
  this.lastLoginIP = ip;
  this.lastLoginUserAgent = userAgent;
  this.loginHistory.push({ ip, userAgent });
  return this.save();
};

module.exports = mongoose.model("Admin", AdminSchema);
