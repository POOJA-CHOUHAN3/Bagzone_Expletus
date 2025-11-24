const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
require("dotenv").config();
const Customer = require("../models/customer.model");

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "Strict",
  maxAge: 24 * 60 * 60 * 1000, // 1 day
};

const generateToken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      role: user.role
    },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );
};

// REGISTER CUSTOMER
exports.registerCustomer = async (req, res, next) => {
  try {
    const { fname, lname, mobile, email, password, address } = req.body;

    if (!password || password.length < 8) {
      return res.status(400).json({
        message: "Password must be at least 8 characters long",
      });
    }

    const existingUser = await Customer.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new Customer({
      fname,
      lname,
      mobile,
      email,
      password: hashedPassword,
      address,
      role: "customer",
    });

    await newUser.save();

    // Generate token
    const token = generateToken(newUser);

    // Store token in cookie
    res.cookie("token", token, cookieOptions);

    res.status(201).json({
      message: "User registered successfully",
      token,
      user: {
        id: newUser._id,
        fname: newUser.fname,
        email: newUser.email,
      },
    });

  } catch (error) {
    console.error("Error registering user:", error);
    res.status(500).json({ message: "Error registering user", error });
  }
};

// LOGIN CUSTOMER
exports.loginCustomer = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({ message: "Provide email and password" });

    const user = await Customer.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(401).json({ message: "Invalid password" });

    const token = generateToken(user);

    // Store token in cookies
    res.cookie("token", token, cookieOptions);

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        email: user.email,
        fname: user.fname,
      },
    });

  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Server error", error: err });
  }
};


// // ========================== IMPORTS =======================================
// const jwt = require("jsonwebtoken");
// const bcrypt = require("bcryptjs");
// const Customer = require("../models/customer.model");
// require("dotenv").config();
// const nodemailer = require("nodemailer");

// // ========================== TOKEN FUNCTIONS ================================
// const generateAccessToken = (user) => {
//   return jwt.sign(
//     { id: user._id, role: user.role },
//     process.env.JWT_ACCESS_SECRET,
//     { expiresIn: "15m" }
//   );
// };

// const generateRefreshToken = (user) => {
//   return jwt.sign(
//     { id: user._id },
//     process.env.JWT_REFRESH_SECRET,
//     { expiresIn: "7d" }
//   );
// };

// // Send HTTP-Only Cookies
// const sendTokens = (res, access, refresh) => {
//   res.cookie("accessToken", access, {
//     httpOnly: true,
//     secure: false,
//     sameSite: "strict",
//   });

//   res.cookie("refreshToken", refresh, {
//     httpOnly: true,
//     secure: false,
//     sameSite: "strict",
//   });
// };

// // ========================== OTP GENERATOR =================================
// const generateOTP = () => Math.floor(100000 + Math.random() * 900000);

// // Email Transporter (Gmail)
// const transporter = nodemailer.createTransport({
//   service: "gmail",
//   auth: {
//     user: process.env.EMAIL_USER,
//     pass: process.env.EMAIL_PASS,
//   },
// });

// // Send OTP to Gmail
// const sendEmailOTP = async (email, otp) => {
//   await transporter.sendMail({
//     from: "Verification <no-reply@gmail.com>",
//     to: email,
//     subject: "Your OTP Code",
//     text: `Your OTP is ${otp}. It is valid for 5 minutes.`,
//   });
// };

// // ============================================================================
// // REGISTER CUSTOMER
// // ============================================================================
// exports.registerCustomer = async (req, res) => {
//   try {
//     const { fname, lname, mobile, email, password, address } = req.body;

//     if (!password || password.length < 8)
//       return res.status(400).json({ message: "Password must be at least 8 chars" });

//     const exists = await Customer.findOne({ email });
//     if (exists) return res.status(400).json({ message: "Email already exists" });

//     const hashedPassword = await bcrypt.hash(password, 10);

//     const otp = generateOTP();

//     const user = await Customer.create({
//       fname,
//       lname,
//       mobile,
//       email,
//       password: hashedPassword,
//       address,
//       isVerified: false,
//       otp,
//       otpExpiry: Date.now() + 5 * 60 * 1000, // 5 min
//     });

//     await sendEmailOTP(email, otp);

//     res.status(201).json({
//       success: true,
//       message: "Registered successfully. OTP sent.",
//       userId: user._id,
//     });

//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// // ============================================================================
// // VERIFY CUSTOMER (OTP)
// // ============================================================================
// exports.verifyCustomer = async (req, res) => {
//   try {
//     const { email, otp } = req.body;

//     const user = await Customer.findOne({ email });
//     if (!user) return res.status(404).json({ message: "User not found" });

//     if (user.otp !== otp) return res.status(400).json({ message: "Invalid OTP" });
//     if (user.otpExpiry < Date.now()) return res.status(400).json({ message: "OTP expired" });

//     user.isVerified = true;
//     user.otp = null;
//     user.otpExpiry = null;

//     await user.save();

//     res.json({ success: true, message: "Account verified successfully" });

//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// // ============================================================================
// // LOGIN CUSTOMER
// // ============================================================================
// exports.loginCustomer = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     if (!email || !password)
//       return res.status(400).json({ message: "Enter email & password" });

//     const user = await Customer.findOne({ email });
//     if (!user) return res.status(404).json({ message: "User not found" });

//     if (!user.isVerified)
//       return res.status(403).json({ message: "Please verify your account first" });

//     const ok = await bcrypt.compare(password, user.password);
//     if (!ok) return res.status(401).json({ message: "Invalid password" });

//     const accessToken = generateAccessToken(user);
//     const refreshToken = generateRefreshToken(user);

//     sendTokens(res, accessToken, refreshToken);

//     res.json({
//       message: "Login successful",
//       user: {
//         id: user._id,
//         fname: user.fname,
//         email: user.email,
//       },
//     });

//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// // ============================================================================
// // REFRESH TOKEN
// // ============================================================================
// exports.refreshToken = async (req, res) => {
//   try {
//     const token = req.cookies.refreshToken;
//     if (!token) return res.status(401).json({ message: "No refresh token" });

//     const decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET);

//     const user = await Customer.findById(decoded.id);
//     if (!user) return res.status(404).json({ message: "User not found" });

//     const accessToken = generateAccessToken(user);

//     res.cookie("accessToken", accessToken, {
//       httpOnly: true,
//       sameSite: "strict",
//     });

//     res.json({ success: true, accessToken });

//   } catch (err) {
//     res.status(401).json({ message: "Invalid refresh token" });
//   }
// };

// // ============================================================================
// // LOGOUT CUSTOMER
// // ============================================================================
// exports.logoutCustomer = async (req, res) => {
//   res.clearCookie("accessToken");
//   res.clearCookie("refreshToken");

//   res.json({ success: true, message: "Logged out successfully" });
// };

// // ============================================================================
// // FORGOT PASSWORD (Send OTP)
// // ============================================================================
// exports.forgotPassword = async (req, res) => {
//   try {
//     const { email } = req.body;

//     const user = await Customer.findOne({ email });
//     if (!user) return res.status(404).json({ message: "User not found" });

//     const otp = generateOTP();

//     user.otp = otp;
//     user.otpExpiry = Date.now() + 5 * 60 * 1000;
//     await user.save();

//     await sendEmailOTP(email, otp);

//     res.json({ success: true, message: "OTP sent to email" });

//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// // ============================================================================
// // VERIFY FORGOT PASSWORD OTP
// // ============================================================================
// exports.verifyForgotPassword = async (req, res) => {
//   try {
//     const { email, otp } = req.body;

//     const user = await Customer.findOne({ email });
//     if (!user) return res.status(404).json({ message: "User not found" });

//     if (user.otp !== otp) return res.status(400).json({ message: "Invalid OTP" });
//     if (user.otpExpiry < Date.now()) return res.status(400).json({ message: "OTP expired" });

//     res.json({ success: true, message: "OTP verified" });

//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// // ============================================================================
// // RESET PASSWORD
// // ============================================================================
// exports.resetPassword = async (req, res) => {
//   try {
//     const { email, newPassword } = req.body;

//     const user = await Customer.findOne({ email });
//     if (!user) return res.status(404).json({ message: "User not found" });

//     const hashed = await bcrypt.hash(newPassword, 10);

//     user.password = hashed;
//     user.otp = null;
//     user.otpExpiry = null;

//     await user.save();

//     res.json({ success: true, message: "Password reset successfully" });

//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };







// /*const jwt = require("jsonwebtoken");
// const bcrypt = require("bcrypt");
// require("dotenv").config();
// const Customer = require("../models/customer.model");

// const generateToken = (user)=>{
//   return jwt.sign(
//   {
//     id: user._id,
//     role:user.role
//   },
//   process.env.JWT_SECRET,
//   { expiresIn: "1d" });
// }

// // REGISTER CUSTOMER
// exports.registerCustomer = async (req, res) => {
//   try {
//     const { fname, lname, mobile, email, password, address } = req.body;

//     // Validate password length
//     if (!password || password.length < 8) {
//       return res.status(400).json({
//         message: "Password must be at least 8 characters long",
//       });
//     }

//     // Check for existing user
//     const existingUser = await Customer.findOne({ email });
//     if (existingUser) {
//       return res.status(400).json({ message: "User already exists" });
//     }

//     // Hash password
//     const hashedPassword = await bcrypt.hash(password, 10);

//     // Create new user (never take role from frontend)
//     const newUser = new Customer({
//       fname,
//       lname,
//       mobile,
//       email,
//       password: hashedPassword,
//       address,
//       role: "customer", // secure role
//     });

//     await newUser.save();

//     // Generate token
//     const token = generateToken(newUser);

//     res.status(201).json({
//       message: "User registered successfully",
//       token,
//       user: {
//         id: newUser._id,
//         fname: newUser.fname,
//         email: newUser.email,
//       },
//     });

//   } catch (error) {
//     console.error("Error registering user:", error);
//     res.status(500).json({ message: "Error registering user", error });
//   }
// };

// // LOGIN CUSTOMER
// exports.loginCustomer = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     if (!email || !password)
//       return res.status(400).json({ message: "Provide email and password" });

//     const user = await Customer.findOne({ email });
//     if (!user) return res.status(404).json({ message: "User not found" });

//     const ok = await bcrypt.compare(password, user.password);
//     if (!ok) return res.status(401).json({ message: "Invalid password" });

//     const token = generateToken(user);

//     res.json({
//       message: "Login successful",
//       token,
//       user: {
//         id: user._id,
//         email: user.email,
//         fname: user.fname,
//       },
//     });

//   } catch (err) {
//     console.error("Login error:", err);
//     res.status(500).json({ message: "Server error", error: err });
//   }
// };*/
// // const jwt = require("jsonwebtoken");
// // const bcrypt = require("bcrypt");
// // const dotenv = require("dotenv");
// // const Customer = require("../models/customer.model");

// // dotenv.config();

// // // 🔹 REGISTER CUSTOMER
// // const registerCustomer = async (req, res) => {
// //   try {
// //     const { fname, lname, mobile,email, password, address
// //      } = req.body;

// //     // Check if customer already exists
// //     const existingUser = await Customer.findOne({ email });
// //     if (existingUser) {
// //       return res.status(400).json({ message: "User already exists" });
// //     }

// //     // Hash password
// //     const hashedPassword = await bcrypt.hash(password, 10);

// //     // Create new customer
// //     const newUser = new Customer({
// //       fname,
// //       lname,
// //       mobile,
// //       email,
// //       password: hashedPassword,
// //       address,
// //       role,
// //     });

// //     await newUser.save();

// //     // Generate JWT token
// //     const token = jwt.sign(
// //       { id: newUser._id, fname: newUser.fname, role: newUser.role },
// //       process.env.JWT_SECRET,
// //       { expiresIn: "1h" }
// //     );

// //     // Send response
// //     res.status(201).json({
// //       message: "User registered successfully",
// //       token,
// //     });
// //   } catch (error) {
// //     console.error("Error registering user:", error);
// //     res.status(500).json({ message: "Error registering user", error });
// //   }
// // };

// // // 🔹 LOGIN CUSTOMER

// // const loginCustomer = async (req, res) => {
// //   try {
// //     const { email, password } = req.body;

// //     const user = await Customer.findOne({ email });
// //     if (!user) return res.status(404).json({ message: "User not found" });

// //     const validPassword = await bcrypt.compare(password, user.password);
// //     if (!validPassword)
// //       return res.status(401).json({ message: "Invalid password" });

// //     const token = jwt.sign(
// //       { id: user._id, fname: user.fname, role: user.role },
// //       process.env.JWT_SECRET,
// //       { expiresIn: "1h" }
// //     );

// //     res.json({ message: "Login successful", token });
// //   } catch (error) {
// //     res.status(500).json({ message: "Error logging in", error });
// //   }
// // };

// // module.exports = { registerCustomer, loginCustomer };

// // // const fs = require("fs");
// // // const path = require("path");

// // // // File to store users
// // // const DATA_FILE = path.join(__dirname, "../usersData.json");

// // // // Helper function to read users
// // // function readUsers() {
// // //   if (!fs.existsSync(DATA_FILE)) {
// // //     fs.writeFileSync(DATA_FILE, JSON.stringify({ users: [] }, null, 2));
// // //   }
// // //   const fileData = fs.readFileSync(DATA_FILE, "utf8");
// // //   return JSON.parse(fileData);
// // // }

// // // // Helper function to write users
// // // function writeUsers(userData) {
// // //   fs.writeFileSync(DATA_FILE, JSON.stringify(userData, null, 2));
// // // }


// // // // ✅ SIGNUP
// // // exports.signup = (req, res) => {
// // //   try {
// // //     const { username, email, password } = req.body;

// // //     // Check if all fields are provided
// // //     if (!username || !email || !password) {
// // //       return res.status(400).json({ success: false, message: "All fields are required" });
// // //     }

// // //     const usersData = readUsers();

// // //     // Check if user already exists
// // //     const existingUser = usersData.users.find((u) => u.email === email);
// // //     if (existingUser) {
// // //       return res.status(400).json({ success: false, message: "Email already exists" });
// // //     }

// // //     // Create new user
// // //     const newUser = {
// // //       id: usersData.users.length ? usersData.users[usersData.users.length - 1].id + 1 : 1,
// // //       username,
// // //       email,
// // //       password // ⚠️ Stored as plain text (not secure)
// // //     };

// // //     usersData.users.push(newUser);
// // //     writeUsers(usersData);

// // //     res.status(201).json({
// // //       success: true,
// // //       message: "User registered successfully",
// // //       user: { id: newUser.id, username, email }
// // //     });
// // //   } catch (error) {
// // //     console.error(error);
// // //     res.status(500).json({ success: false, message: "Error during signup" });
// // //   }
// // // };

// // // // ✅ LOGIN
// // // exports.login = (req, res) => {
// // //   try {
// // //     const { email, password } = req.body;

// // //     // Check if fields are filled
// // //     if (!email || !password) {
// // //       return res.status(400).json({ success: false, message: "Email and password are required" });
// // //     }

// // //     const usersData = readUsers();

// // //     // Find user by email
// // //     const user = usersData.users.find((u) => u.email === email);

// // //     if (!user) {
// // //       return res.status(404).json({ success: false, message: "User not found" });
// // //     }

// // //     // Check password match
    
// // //     if (user.password !== password) {
// // //       return res.status(401).json({ success: false, message: "Incorrect password" });
// // //     }

// // //     res.status(200).json({
// // //       success: true,
// // //       message: "Login successful",
// // //       user: { id: user.id, username: user.username, email: user.email }
// // //     });
// // //   } catch (error) {
// // //     console.error(error);
// // //     res.status(500).json({ success: false, message: "Error during login" });
// // //   }
// // // };