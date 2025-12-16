
// const Seller = require("../models/seller.model");
// const Product = require("../models/product.model");
// const Order = require("../models/oder.model");
// const bcrypt = require("bcryptjs");
// const { GenerateTokenAndSetCookieSeller } = require("../utils/generateJwtTokenSetCookies");

// // --------------------
// // REGISTER SELLER
// // --------------------

// exports.registerSeller = async (req, res) => {
//   try {
//     const { name, email, mobile, password, address, gstNumber, bankDetails } =
//       req.body;

//     const exists = await Seller.findOne({ email });
//     if (exists)
//       return res.status(400).json({ message: "Email already registered" });

//     const hashed = await bcrypt.hash(password, 10);

//     const seller = await Seller.create({
//       name,
//       email,
//       mobile,
//       password: hashed,
//       address,
//       gstNumber,
//       bankDetails,
//     });

//     res.status(201).json({
//       success: true,
//       message: "Seller registered successfully",
//       seller,
//     });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// // --------------------
// // LOGIN SELLER
// // --------------------
// exports.loginSeller = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const seller = await Seller.findOne({ email }).select("+password");
//     if (!seller)
//       return res.status(404).json({ message: "Seller not found" });

//     const isMatch = await bcrypt.compare(password, seller.password);
//     if (!isMatch)
//       return res.status(401).json({ message: "Incorrect password" });

//     const token = GenerateTokenAndSetCookieSeller(
//       res,
//       seller._id,
//       seller.role
//     );

//     res.json({
//       success: true,
//       message: "Seller login successful",
//       token,
//       seller: {
//         _id: seller._id,
//         name: seller.name,
//         email: seller.email,
//         role: seller.role,
//       },
//     });
//   } catch (err) {
//     console.error("Seller Login Error:", err);
//     res.status(500).json({ message: err.message });
//   }
// };

// // --------------------
// // GET SELLER PROFILE
// // --------------------
// exports.getSellerProfile = async (req, res) => {
//   res.json(req.seller);
// };

// // --------------------
// // UPDATE SELLER PROFILE
// // --------------------
// exports.updateSeller = async (req, res) => {
//   try {
//     const updated = await Seller.findByIdAndUpdate(
//       req.seller._id,
//       req.body,
//       { new: true }
//     );

//     res.json({
//       message: "Profile updated successfully",
//       updated,
//     });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// // --------------------
// // ADD PRODUCT
// // --------------------
// exports.addProduct = async (req, res) => {
//   try {
//     const product = await Product.create({
//       ...req.body,
//       sellerId: req.seller._id,
//     });

//     res.status(201).json({
//       message: "Product Added Successfully",
//       product,
//     });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// // --------------------
// // GET MY PRODUCTS
// // --------------------
// exports.getMyProducts = async (req, res) => {
//   try {
//     const products = await Product.find({ sellerId: req.seller._id });
//     res.json(products);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// // --------------------
// // GET SELLER ORDERS
// // --------------------
// exports.getSellerOrders = async (req, res) => {
//   try {
//     const orders = await Order.find({ sellerId: req.seller._id });
//     res.json(orders);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// // --------------------
// // ⭐ NEW — DASHBOARD STATS
// // --------------------
// exports.getSellerStats = async (req, res) => {
//   try {
//     const sellerId = req.params.sellerId;

    
//     const totalProducts = await Product.countDocuments({ sellerId });
//     const totalOrders = await Order.countDocuments({ sellerId });

//     const orders = await Order.find({ sellerId });
//     const totalRevenue = orders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);

//     res.json({
//       totalProducts,
//       totalOrders,
//       totalRevenue,
//     });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };


// const Seller = require("../models/seller.model");
// const Product = require("../models/product.model");
// const Order = require("../models/order.model"); // fixed typo from oder.model
// const bcrypt = require("bcryptjs");
// const { GenerateTokenAndSetCookieSeller } = require("../utils/generateJwtTokenSetCookies");

// // --------------------
// // REGISTER SELLER
// // --------------------
// exports.registerSeller = async (req, res) => {
//   try {
//     const { name, email, mobile, password, storeName, address, gstNumber, bankDetails } = req.body;

//     const exists = await Seller.findOne({ $or: [{ email }, { mobile }] });
//     if (exists)
//       return res.status(400).json({ message: "Email or mobile already registered" });

//     const hashedPassword = await bcrypt.hash(password, 10);

//     const seller = await Seller.create({
//       name,
//       email,
//       mobile,
//       storeName,
//       password: hashedPassword,
//       address,
//       gstNumber,
//       bankDetails,
//     });

//     res.status(201).json({
//       success: true,
//       message: "Seller registered successfully",
//       seller,
//     });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// // --------------------
// // LOGIN SELLER
// // --------------------
// exports.loginSeller = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const seller = await Seller.findOne({ email }).select("+password");
//     if (!seller)
//       return res.status(404).json({ message: "Seller not found" });

//     const isMatch = await bcrypt.compare(password, seller.password);
//     if (!isMatch)
//       return res.status(401).json({ message: "Incorrect password" });

//     const token = GenerateTokenAndSetCookieSeller(
//       res,
//       seller._id,
//       seller.role
//     );

//     res.json({
//       success: true,
//       message: "Seller login successful",
//       token,
//       seller: {
//         _id: seller._id,
//         name: seller.name,
//         email: seller.email,
//         role: seller.role,
//       },
//     });
//   } catch (err) {
//     console.error("Seller Login Error:", err);
//     res.status(500).json({ message: err.message });
//   }
// };
// // --------------------
// // GET SELLER PROFILE
// // --------------------
// exports.getSellerProfile = async (req, res) => {
//   res.json(req.seller);
// };

// // --------------------
// // UPDATE SELLER PROFILE
// // --------------------
// exports.updateSeller = async (req, res) => {
//   try {
//     const updated = await Seller.findByIdAndUpdate(req.seller._id, req.body, { new: true });
//     res.json({ message: "Profile updated successfully", updated });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// // --------------------
// // ADD PRODUCT
// // --------------------
// exports.addProduct = async (req, res) => {
//   try {
//     const productData = {
//       ...req.body,
//       seller: req.seller._id, // link seller
//       approvalStatus: "PENDING", // default pending
//     };

//     // Handle images if using Multer
//     if (req.files) {
//       productData.images = req.files.map(file => `/uploads/${file.filename}`);
//     }

//     const product = await Product.create(productData);

//     // Add product to seller
//     await req.seller.addProduct(product._id);

//     res.status(201).json({ message: "Product added successfully", product });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// // --------------------
// // GET SELLER PRODUCTS
// // --------------------
// exports.getMyProducts = async (req, res) => {
//   try {
//     const products = await Product.find({ seller: req.seller._id })
//       .populate("category brand material createdBy approvedBy rejectedBy");
//     res.json(products);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// // --------------------
// // GET SELLER ORDERS
// // --------------------
// exports.getSellerOrders = async (req, res) => {
//   try {
//     const orders = await Order.find({ seller: req.seller._id })
//       .populate("customer products.product"); // populate as needed
//     res.json(orders);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// // --------------------
// // SELLER DASHBOARD STATS
// // --------------------
// exports.getSellerStats = async (req, res) => {
//   try {
//     const sellerId = req.seller._id;

//     const totalProducts = await Product.countDocuments({ seller: sellerId });
//     const totalOrders = await Order.countDocuments({ seller: sellerId });

//     const orders = await Order.find({ seller: sellerId });
//     const totalRevenue = orders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);

//     res.json({ totalProducts, totalOrders, totalRevenue });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// const Seller = require("../models/seller.model");
// const Product = require("../models/product.model");
// const Order = require("../models/order.model");
// const { GenerateTokenAndSetCookieSeller } = require("../utils/generateJwtTokenSetCookies");

// // --------------------
// // REGISTER SELLER
// // --------------------
// exports.registerSeller = async (req, res) => {
//   try {
//     let { name, email, mobile, password, storeName, address, gstNumber, bankDetails } = req.body;

//     email = email.toLowerCase();

//     const exists = await Seller.findOne({
//       $or: [{ email }, { mobile }],
//     });

//     if (exists) {
//       return res.status(400).json({ message: "Email or mobile already registered" });
//     }

//     const seller = await Seller.create({
//       name,
//       email,
//       mobile,
//       storeName,
//       password, // 🔥 plain password (model will hash)
//       address,
//       gstNumber,
//       bankDetails,
//     });

//     res.status(201).json({
//       success: true,
//       message: "Seller registered successfully",
//       seller,
//     });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// // --------------------
// // LOGIN SELLER
// // --------------------
// exports.loginSeller = async (req, res) => {
//   try {
//     let { email, password } = req.body;
//     email = email.toLowerCase();

//     const seller = await Seller.findOne({ email }).select("+password");
//     if (!seller) {
//       return res.status(404).json({ message: "Seller not found" });
//     }

//     const isMatch = await seller.comparePassword(password);
//     if (!isMatch) {
//       return res.status(401).json({ message: "Incorrect password" });
//     }

//     const token = GenerateTokenAndSetCookieSeller(
//       res,
//       seller._id,
//       seller.role
//     );

//     res.json({
//       success: true,
//       message: "Seller login successful",
//       token,
//       seller: {
//         _id: seller._id,
//         name: seller.name,
//         email: seller.email,
//         role: seller.role,
//       },
//     });
//   } catch (err) {
//     console.error("Seller Login Error:", err);
//     res.status(500).json({ message: err.message });
//   }
// };

// // --------------------
// // GET SELLER PROFILE
// // --------------------
// exports.getSellerProfile = async (req, res) => {
//   res.json(req.seller);
// };

// // --------------------
// // UPDATE SELLER PROFILE
// // --------------------
// exports.updateSeller = async (req, res) => {
//   try {
//     const updated = await Seller.findByIdAndUpdate(
//       req.seller._id,
//       req.body,
//       { new: true }
//     );
//     res.json({ message: "Profile updated successfully", updated });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// // --------------------
// // ADD PRODUCT
// // --------------------
// exports.addProduct = async (req, res) => {
//   try {
//     const productData = {
//       ...req.body,
//       seller: req.seller._id,
//       approvalStatus: "PENDING",
//     };

//     if (req.files) {
//       productData.images = req.files.map(
//         (file) => `/uploads/${file.filename}`
//       );
//     }

//     const product = await Product.create(productData);

//     await req.seller.addProduct(product._id);

//     res.status(201).json({ message: "Product added successfully", product });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// // --------------------
// // GET SELLER PRODUCTS
// // --------------------
// exports.getMyProducts = async (req, res) => {
//   try {
//     const products = await Product.find({ seller: req.seller._id })
//       .populate("category brand material createdBy approvedBy rejectedBy");
//     res.json(products);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// // --------------------
// // GET SELLER ORDERS
// // --------------------
// exports.getSellerOrders = async (req, res) => {
//   try {
//     const orders = await Order.find({ seller: req.seller._id })
//       .populate("customer products.product");
//     res.json(orders);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// // --------------------
// // SELLER DASHBOARD STATS
// // --------------------
// exports.getSellerStats = async (req, res) => {
//   try {
//     const sellerId = req.seller._id;

//     const totalProducts = await Product.countDocuments({ seller: sellerId });
//     const totalOrders = await Order.countDocuments({ seller: sellerId });

//     const orders = await Order.find({ seller: sellerId });
//     const totalRevenue = orders.reduce(
//       (sum, o) => sum + (o.totalAmount || 0),
//       0
//     );

//     res.json({ totalProducts, totalOrders, totalRevenue });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };


const Seller = require("../models/seller.model");
const Product = require("../models/product.model");
const Order = require("../models/order.model");
const jwt = require("jsonwebtoken");

// --------------------
// HELPER: Generate Token & Set Cookie
// --------------------
const generateSellerToken = (res, seller) => {
  const token = jwt.sign(
    { id: seller._id, role: seller.role },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  // Set cookie
  res.cookie("sellerToken", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  });

  return token;
};

// --------------------
// REGISTER SELLER
// --------------------
exports.registerSeller = async (req, res) => {
  try {
    let { name, email, mobile, password, storeName, address, gstNumber, bankDetails } = req.body;
    email = email.toLowerCase();

    const exists = await Seller.findOne({ $or: [{ email }, { mobile }] });
    if (exists) {
      return res.status(400).json({ message: "Email or mobile already registered" });
    }

    const seller = await Seller.create({
      name,
      email,
      mobile,
      storeName,
      password, // will be hashed in model
      address,
      gstNumber,
      bankDetails,
      role: "seller", // ensure role is seller
    });

    res.status(201).json({
      success: true,
      message: "Seller registered successfully",
      seller,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// --------------------
// LOGIN SELLER
// --------------------
exports.loginSeller = async (req, res) => {
  try {
    let { email, password } = req.body;
    email = email.toLowerCase();

    const seller = await Seller.findOne({ email }).select("+password");
    if (!seller) return res.status(404).json({ message: "Seller not found" });

    const isMatch = await seller.comparePassword(password);
    if (!isMatch) return res.status(401).json({ message: "Incorrect password" });

    const token = generateSellerToken(res, seller);

    res.json({
      success: true,
      message: "Seller login successful",
      token,
      seller: {
        _id: seller._id,
        name: seller.name,
        email: seller.email,
        role: seller.role,
      },
    });
  } catch (err) {
    console.error("Seller Login Error:", err);
    res.status(500).json({ message: err.message });
  }
};

// --------------------
// GET SELLER PROFILE
// --------------------
exports.getSellerProfile = async (req, res) => {
  res.json(req.seller);
};

// --------------------
// UPDATE SELLER PROFILE
// --------------------
exports.updateSeller = async (req, res) => {
  try {
    const updated = await Seller.findByIdAndUpdate(req.seller._id, req.body, { new: true });
    res.json({ message: "Profile updated successfully", updated });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// --------------------
// ADD PRODUCT (SELLER) - PENDING APPROVAL
// --------------------
exports.addProduct = async (req, res) => {
  try {
    const productData = {
      ...req.body,
      seller: req.seller._id,
      createdByRole: "SELLER",
      approvalStatus: "PENDING",
    };

    if (req.files) {
      productData.images = req.files.map((file) => `/uploads/${file.filename}`);
    }

    const product = await Product.create(productData);
    await req.seller.addProduct?.(product._id);

    res.status(201).json({ message: "Product sent for admin approval", product });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// --------------------
// GET SELLER PRODUCTS
// --------------------
exports.getMyProducts = async (req, res) => {
  try {
    const products = await Product.find({ seller: req.seller._id })
      .populate("category brand material createdBy approvedBy rejectedBy");
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// --------------------
// GET SELLER ORDERS
// --------------------
exports.getSellerOrders = async (req, res) => {
  try {
    const orders = await Order.find({ seller: req.seller._id })
      .populate("customer products.product");
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// --------------------
// SELLER DASHBOARD STATS
// --------------------
exports.getSellerStats = async (req, res) => {
  try {
    const sellerId = req.seller._id;
    const totalProducts = await Product.countDocuments({ seller: sellerId });
    const totalOrders = await Order.countDocuments({ seller: sellerId });

    const orders = await Order.find({ seller: sellerId });
    const totalRevenue = orders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);

    res.json({ totalProducts, totalOrders, totalRevenue });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
