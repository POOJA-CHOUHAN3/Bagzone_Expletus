const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
require("dotenv").config();
const Seller = require("../models/seller.model");
const {GenerateTokenAndSetCookieSeller} = require("../utils/generateJwtTokenSetCookies");

// Cookie Options  this code and generate jwt tiken we need to store in util/generateTokenAndSetIntoCookies
// const cookieOptions = {
//   httpOnly: true,
//   secure: process.env.NODE_ENV === "production",
//   sameSite: "Strict",
//   maxAge: 24 * 60 * 60 * 1000, // 1 day
// };

// // Generate JWT Token
// const generateToken = (seller) => {
//   return jwt.sign(
//     {
//       id: seller._id,
//       role: seller.role,
//     },
//     process.env.JWT_SECRET,
//     { expiresIn: "1d" }
//   );
// };

//     REGISTER SELLER
exports.registerSeller = async (req, res) => {
  try {
    const { name, email, mobile, password, address, gstNumber, bankDetails } = req.body;

    // Password validation
    if (!password || password.length > 8) {
      return res.status(400).json({
        message: "Password must be at least 8 characters long",
      });
    }
    
    if(!name|| !email|| !mobile|| !password|| !address|| !gstNumber|| !bankDetails)
    {
      return res.status(400).json({message:"All fields are required"});
    }
    // Email already exist?
    const existingSeller = await Seller.findOne({ email });
    if (existingSeller) {
      return res.status(400).json({ message: "Seller already exists" });
    }

    // Encrypt Password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create Seller
    const newSeller = new Seller({
      name,
      email,
      mobile,
      password: hashedPassword,
      address,
      gstNumber,
      bankDetails,
    });

    await newSeller.save();

    // Generate token
    const token = GenerateTokenAndSetCookieSeller(res,newSeller._id,newSeller.role);

    // Store token in cookies
    //res.cookie("sellerToken", token, cookieOptions);

    res.status(201).json({
      message: "Seller registered successfully",
      token,
      seller: {
        id: newSeller._id,
        name: newSeller.name,
        email: newSeller.email,
        role: newSeller.role,
      },
    });
  } catch (err) {
    console.error("Seller Register Error:", err);
    res.status(500).json({ message: "Server error", error: err });
  }
};

//        LOGIN SELLER
exports.loginSeller = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Required fields
    if (!email || !password) {
      return res.status(400).json({ message: "Provide email and password" });
    }

    // Find seller
    const seller = await Seller.findOne({ email }).select("+password");
    if (!seller) {
      return res.status(404).json({ message: "Seller not found" });
    }

    // Compare password
    const ok = await bcrypt.compare(password, seller.password);
    if (!ok) {
      return res.status(401).json({ message: "Incorrect password" });
    }

    // Generate token
    const token = GenerateTokenAndSetCookieSeller(res,seller._id,seller.role);

    // Set cookie
    //res.cookie("sellerToken", token, cookieOptions);

    res.json({
      message: "Seller login successful",
      token,
      seller: {
        id: seller._id,
        email: seller.email,
        name: seller.name,
        role: seller.role,
      },
    });
  } catch (err) {
    console.error("Seller Login Error:", err);
    res.status(500).json({ message: "Server error", error: err });
  }
};