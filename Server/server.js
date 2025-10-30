const express = require("express");
const app = express();

// Middleware to parse JSON
app.use(express.json());
const errorHandler = require("./middleware/errorHandler");
// Import your product route
const productRoute = require("./routes/product");

// Use the product route
app.use("/products", productRoute);

// Default route
app.get("/", (req, res) => {
  res.send("🚀 Express API is running — Try /api/products");
});

// Start the server
const PORT = 5030;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
