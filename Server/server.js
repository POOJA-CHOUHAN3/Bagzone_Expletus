
// require("dotenv").config();
// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// const cron = require("node-cron");
// const cookieParser = require("cookie-parser");
// const connectDB = require("./config/dbConfig");

// const productRoute = require("./routes/products");
// const customerRoute = require("./routes/customer");
// const authRoute = require("./routes/auth");
// const sellerRoute = require("./routes/seller");
// const orderRoutes = require("./routes/orders");
// const notifRoutes = require("./routes/notifications");

// const Product = require("./models/product.model");
// const Notification = require("./models/notification.model");
// const errorHandler = require("./middleware/errorHandler");

// const app = express();


// app.use(
//   cors({
//     origin: process.env.FRONTEND_URL,  
//     credentials: true,                
//   })
// );
// // Middlewares
// app.use(express.json());
// app.use(cookieParser());

// // app.use(
// //   cors({
// //     origin: process.env.FRONTEND_URL,  
// //     credentials: true,                
// //   })
// // );

// // Connect DB
// connectDB();

// // Routes
// app.use("/products", productRoute);
// app.use("/customers", customerRoute);
// app.use("/auth", authRoute);
// app.use("/seller", sellerRoute);
// app.use("/orders", orderRoutes);
// app.use("/notifications", notifRoutes);

// // Default Route
// app.get("/", (req, res) => {
//   res.send("Express API is running...");
// });

// // Error Handler
// app.use(errorHandler);

// // -----------------------------
// // 🔥 LOW STOCK NOTIFICATION CRON JOB
// // -----------------------------
// cron.schedule("*/5 * * * *", async () => {
//   console.log("⏳ CRON: Checking low stock products...");

//   try {
//     const lowStock = await Product.find({ stock: { $lt: 5 } });

//     for (let item of lowStock) {
//       await Notification.create({
//         sellerId: item.sellerId,
//         message: `Low stock alert for ${item.name}. Only ${item.stock} left.`,
//         type: "stock_alert",
//       });
//     }

//     if (lowStock.length > 0) {
//       console.log(`🔔 Notifications generated: ${lowStock.length}`);
//     }
//   } catch (err) {
//     console.error("Cron job error:", err.message);
//   }
// });

// // Start Server
// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => {
//   console.log(`✅ Server running at http://localhost:${PORT}`);
// });






// require("dotenv").config();
// const express = require("express");
// const mongoose = require("mongoose")
// const cors = require("cors");
// const cron = require("node-cron");
// const cookieParser = require("cookie-parser");
// //const connectDB = require("./config/dbConfig");
// const path = require("path");

// // Routes
// const productRoute = require("./routes/products");
// const authRoute = require("./routes/auth");
// const sellerRoute = require("./routes/seller");
// const adminRoute = require("./routes/adminRoutes");
// const categoryRoute = require("./routes/category");
// const brandRoute = require("./routes/brand");
// const materialRoute = require("./routes/material");
// const orderRoute = require("./routes/orders");
// const customerRoute = require("./routes/customer");
// const notifRoute = require("./routes/notifications");

// // Models
// const Product = require("./models/product.model");
// const Notification = require("./models/notification.model");

// // Middlewares
// const errorHandler = require("./middleware/errorHandler");

// // DB Connection
// const connectDB = require("./config/dbConfig");
// //Connect DB
//  connectDB();

// // -----------------------------
// // App Setup
// // -----------------------------
// const app = express();

// // Enable CORS
// app.use(
//   cors({
//     origin: process.env.FRONTEND_URL || "*",
//     credentials: true,
//   })
// );

// // Parse JSON and cookies
// app.use(express.json());
// app.use(cookieParser());

// // Serve static uploads folder
// app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// // -----------------------------
// // Routes
// // -----------------------------
// app.use("/products", productRoute);
// app.use("/auth", authRoute);
// app.use("/seller", sellerRoute);
// app.use("/admin", adminRoute);
// app.use("/categories", categoryRoute);
// app.use("/brands", brandRoute);
// app.use("/materials", materialRoute);
// app.use("/orders", orderRoute);
// app.use("/customers", customerRoute);
// app.use("/notifications", notifRoute);

// // Default route
// app.get("/", (req, res) => {
//   res.send("✅ Express API is running for users...");
// });

// // Error handler
// app.use(errorHandler);

// // -----------------------------
// // 🔥 LOW STOCK NOTIFICATION CRON JOB
// // -----------------------------
// cron.schedule("*/5 * * * *", async () => {
//   console.log("⏳ CRON: Checking low stock products...");
//   try {
//     const lowStock = await Product.find({ stock: { $lt: 5 } });

//     for (let item of lowStock) {
//       await Notification.create({
//         sellerId: item.seller || null,
//         message: `Low stock alert for ${item.name}. Only ${item.stock} left.`,
//         type: "stock_alert",
//       });
//     }

//     if (lowStock.length > 0) {
//       console.log(`🔔 Notifications generated: ${lowStock.length}`);
//     }
//   } catch (err) {
//     console.error("Cron job error:", err.message);
//   }
// });

// // -----------------------------
// // Start Server and Connect MongoDB
// // -----------------------------

// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => {
//   console.log(`✅ Server running at http://localhost:${PORT}`);
// });



require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cron = require("node-cron");
const cookieParser = require("cookie-parser");
const path = require("path");

// Routes
const productRoute = require("./routes/products");
const authRoute = require("./routes/auth");
const sellerRoute = require("./routes/seller");
const adminRoute = require("./routes/adminRoutes");
const categoryRoute = require("./routes/category");
const brandRoute = require("./routes/brand");
const materialRoute = require("./routes/material");
const orderRoute = require("./routes/orders");
const customerRoute = require("./routes/customer");
const notifRoute = require("./routes/notifications");

// Models
const Product = require("./models/product.model");
const Notification = require("./models/notification.model");

// Middleware
const errorHandler = require("./middleware/errorHandler");

// DB Connection
const connectDB = require("./config/dbConfig");
connectDB();

// -----------------------------
// App Setup
// -----------------------------
const app = express();

// Enable CORS
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "*",
    credentials: true,
  })
);

// Parse JSON and cookies
app.use(express.json());
app.use(cookieParser());

// Serve static uploads folder
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// -----------------------------
// Routes
// -----------------------------
app.use("/products", productRoute);
app.use("/auth", authRoute);
app.use("/seller", sellerRoute);
app.use("/admin", adminRoute);
app.use("/categories", categoryRoute);
app.use("/brands", brandRoute);
app.use("/materials", materialRoute);
app.use("/orders", orderRoute);
app.use("/customers", customerRoute);
app.use("/notifications", notifRoute);

// Default route
app.get("/", (req, res) => {
  res.send("✅ Express API is running...");
});

// Error handler
app.use(errorHandler);

// -----------------------------
// 🔥 LOW STOCK NOTIFICATION CRON JOB
// -----------------------------
cron.schedule("*/5 * * * *", async () => {
  console.log("⏳ CRON: Checking low stock products...");
  try {
    const lowStock = await Product.find({ stock: { $lt: 5 }, isActive: true });

    for (let item of lowStock) {
      await Notification.create({
        sellerId: item.seller || null,
        message: `Low stock alert for ${item.name}. Only ${item.stock} left.`,
        type: "stock_alert",
      });
    }

    if (lowStock.length > 0) {
      console.log(`🔔 Notifications generated: ${lowStock.length}`);
    }
  } catch (err) {
    console.error("Cron job error:", err.message);
  }
});

// -----------------------------
// Start Server
// -----------------------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
