const jwt = require("jsonwebtoken");

// Cookie options for localhost / Postman
const cookieOptions = {
  httpOnly: true,
  secure: false,            // false for localhost
  sameSite: "Lax",          // prevents strict cookie blocking in Postman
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

  // ✅ Cookie name must match middleware
  res.cookie("sellerToken", token, cookieOptions);
  return token;
};

module.exports = {
  GenerateTokenAndSetCookieCustomer,
  GenerateTokenAndSetCookieSeller,
};
