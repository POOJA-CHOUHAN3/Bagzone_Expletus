

const jwt = require("jsonwebtoken");

// Cookie options FIXED for localhost / Postman
const cookieOptions = {
  httpOnly: true,
  secure: false,            // must be false in localhost
  sameSite: "Lax",          // NOT Strict — strict blocks Postman cookies
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
};

// CUSTOMER TOKEN
const GenerateTokenAndSetCookieCustomer = (res, customer) => {
  const token = jwt.sign(
    { id: customer._id, role: customer.role },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  res.cookie("customerToken", token, cookieOptions);
  return token;
};

// SELLER TOKEN

const GenerateTokenAndSetCookieSeller = (res, seller) => {
  const token = jwt.sign(
    { id: seller._id, role: seller.role },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

res.cookie("sellerToken", token, cookieOptions);
  return token;
};


// const GenerateTokenAndSetCookieSeller = (res, id, role) => {
//   const token = jwt.sign({ id, role }, process.env.JWT_SECRET, {
//     expiresIn: "7d",
//   });


module.exports = {
  GenerateTokenAndSetCookieCustomer,
  GenerateTokenAndSetCookieSeller,
};

// const jwt = require("jsonwebtoken");

// // Generate Seller Token
// exports.generateSellerToken = (res, seller) => {
//   const token = jwt.sign(
//     {
//       Sid: seller._id,
//       role: seller.role,
//     },
//     process.env.JWT_SECRET,
    
//     { expiresIn: "7d" }
//   );

//   res.cookie("Stoken", token, {
//     httpOnly: true,
//     secure: process.env.NODE_ENV === "production",
//     sameSite: "Strict",
//     maxAge: 7 * 24 * 60 * 60 * 1000,
//   });

//   return token;
// };
