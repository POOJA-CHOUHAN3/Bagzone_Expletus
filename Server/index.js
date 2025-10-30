const express = require("express");
const app = express();


app.use(express.json());

// Middleware imports

const errorHandler = require("./middleware/errorHandler");

// Use middleware


// Import routes
const homeRoute = require("./routes/home");
const aboutRoute = require("./routes/about");
const contactRoute = require("./routes/contact");
const productRoute = require("./routes/product");

// Use routes
app.use("/api", homeRoute);
app.use("/api", aboutRoute);
app.use("/api", contactRoute);
app.use("/api/products", productRoute);

// Default route
app.get("/", (req, res) => {
  res.send("🚀 Express API is running! Try /api/home or /api/products");
});

// Error handler (always last)
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
