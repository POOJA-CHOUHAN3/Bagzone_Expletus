require("dotenv").config();
const express = require("express");
const cors=require("cors");
const cookieParser = require("cookie-parser");
const connectDB = require("./config/dbConfig");

const productRoute = require("./routes/products");
const customerRoute = require("./routes/customer");
const authRoute = require("./routes/auth");
const sellerRoute = require("./routes/seller");

const errorHandler = require("./middleware/errorHandler");

const app = express();

// Middlewares
app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: process.env.FRONTEND_URL,  //  modern way
    credentials: true,                 // allow cookies
  })
);

// Connect DB
connectDB();

// Routes
app.use("/products", productRoute);
app.use("/customers", customerRoute);
app.use("/auth", authRoute);
app.use("/seller", sellerRoute);

// Default Route
app.get("/", (req, res) => {
  res.send("Express API is running...");
});

// Error Handler (must be last)
app.use(errorHandler);

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});



// require('dotenv').config();
// const express = require('express');

// const cookieParser = require("cookie-parser");
// const productsRouter = require("./routes/products");


// const app = express();
// app.use(express.json());
// app.use(cookieParser());


// // Import DB config
// const connectDB = require('./config/dbConfig');

// // Connect to DB before starting the server
// connectDB();

// const PORT = process.env.PORT || 3000;


// app.use(express.json()); // to parse JSON body


// //middleware imports
// const errorHandler = require('./middleware/errorHandler');

// //import routes
// const productRoute = require('./routes/products');
// const customerRoute = require('./routes/customer');
// const authRoute = require('./routes/auth');
// const sellerRoute =require('./routes/seller');

// //use routes
// app.use('/products', productRoute); // product routes
// app.use('/customers',customerRoute); // customer route
// app.use('/auth',authRoute);  //Auth route
// app.use('/seller',sellerRoute); //seller route

// //deault route
// app.get('/',(req,res)=>{
//     res.send("Express API is running  or users......");
// })

// // Error handling middleware(Always last)
// app.use(errorHandler);

// // Start the server
// app.listen( PORT, () => {
//     console.log(`Server is running at http://localhost:${PORT}`);
// });


// // require("dotenv").config();
// // const express = require("express");
// // const app = express();
// // //const mongoose = require("mongoose");

// // const connectDB = require('./config/dbConfig');
// // connectDB();

// // const PORT = process.env.PORT || 3000;

// // app.use(express.json());

// // const errorHandler = require('./middleware/errorHandler');

// // const productRoute = require("./routes/products");
// // const customerRoute = require('./routes/customer');
// // const authRoute = require("./routes/auth");


// // // Routes
// // app.use("/products", productRoute);
// // app.use('/customers',customerRoute);
// // app.use("/auth", authRoute);

// // //default routes
// // app.get('/',(req,res)=>{
// //   res.send("Express API is Running or user.........");
// // });

// // app.use(errorHandler);

// // app.listen(PORT, () => {
// //   console.log(`✅ Server running at http://localhost:${PORT}`);
// // });




// /*require('dotenv').config();
// const express = require('express');
// const app = express();

// // Import DB config
// const connectDB = require('./config/dbConfig');

// // Connect to DB before starting the server
// connectDB();

// const PORT = process.env.PORT || 3000;


// app.use(express.json()); // to parse JSON body


// //middleware imports
// const errorHandler = require('./middleware/errorHandler');

// //import routes
// const productRoute = require('./routes/product');
// const customerRoute = require('./routes/customer');
// const authRoute = require('./routes/auth');

// //use routes
// app.use('/products', productRoute); // product routes
// app.use('/customers',customerRoute); // customer route
// app.use('/auth',authRoute);  //Auth route

// //deault route
// app.get('/',(req,res)=>{
//     res.send("Express API is running  or users......");
// })

// // Error handling middleware(Always last)
// app.use(errorHandler);

// // Start the server
// app.listen( PORT, () => {
//     console.log(`Server is running at http://localhost:${PORT}`);
// });
// */


// /*require("dotenv").config();
// const express = require("express");
// const mongoose = require("mongoose");
// const connectDB = require("./config/dbConfig");
// const errorHandler = require("./middleware/errorHandler");
// const productsRoute = require("./routes/products");

// const app = express();
// app.use(express.json());

// // Connect MongoDB
// const startServer = async () => {
//   try {
//     await connectDB();
//     app.listen(process.env.PORT || 4000, () => {
//       console.log(`Server running at http://localhost:${process.env.PORT}`);
//     });
//   } catch (err) {
//     console.error("MongoDB connection failed:", err.message);
//     process.exit(1);
//   }
// };

// startServer();

// // Routes
// app.use("/products", productsRoute);

// // Default route
// app.get("/", (req, res) => {
//   res.send("Express API is running...");
// });

// // Error middleware
// app.use(errorHandler);

// // Generate a test JWT token for products (one-time)
// const jwt = require("jsonwebtoken");
// const testToken = jwt.sign(
//   { id: "TEST_SELLER_ID", name: "Test Seller" },
//   process.env.JWT_SECRET,
//   { expiresIn: process.env.JWT_EXPIRES_IN }
// );
// console.log("Test JWT token for products routes:");
// console.log(testToken);
// */