const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    type: { type: String, required: true },
    price: { type: Number, required: true },
    description: { type: String, required: true },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Seller",
      required: true,
    },
  },
  { timestamps: true }
);

const Product = mongoose.model("Product", ProductSchema);
module.exports = Product;

// const mongoose = require("mongoose");

// const ProductSchema = new mongoose.Schema(
//   {
//     // Basic product info
//     name: { type: String, required: true, trim: true },
//     type: { type: String, required: true }, // category or type
//     brand: { type: String, required: true },

//     // E-commerce essential fields
//     price: { type: Number, required: true },
//     mrp: { type: Number }, // Original price before discount
//     discount: { type: Number, default: 0 }, // % discount

//     description: { type: String, required: true },
//     shortDescription: { type: String },

//     // Images
//     images: [
//       {
//         url: { type: String, required: true },
//       }
//     ],

//     // Stock management
//     stock: { type: Number, default: 0 },
//     inStock: { type: Boolean, default: true },

//     // Variants (useful for bags, fashion items, accessories)
//     colors: [String],
//     sizes: [String], // XS, S, M, L, XL etc

//     // Category mapping
//     category: { type: String, required: true },
//     subCategory: { type: String },

//     // Rating system
//     rating: { type: Number, default: 0 },
//     numReviews: { type: Number, default: 0 },

    

//     // Product status
//     status: {
//       type: String,
//       enum: ["active", "inactive", "out of stock"],
//       default: "active",
//     },

//     // Technical details / full specifications
//     specifications: {
//       material: String,
//       weight: String,
//       dimensions: String,
//       warranty: String,
//       otherDetails: String,
//     },

//     // Seller reference
//     createdBy: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Seller",
//       required: true
//     },

//   },
//   { timestamps: true }
// );

// module.exports = mongoose.model("Product", ProductSchema);



