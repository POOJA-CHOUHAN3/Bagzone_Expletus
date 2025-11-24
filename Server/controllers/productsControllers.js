const Product = require("../models/product.model");

// CREATE PRODUCT (Only Seller can create product)
exports.createProduct = async (req, res) => {
  try {
    //const sellerId = req.id; // ✅ get seller ID from middleware

    const { name, type, price, description } = req.body;

    // Validation
    if (!name || !type || !price || !description) {
      return res.status(400).json({ message: "Required fields: name, type, price, description" });
    }

    // Create product with createdBy = sellerId
    const product = await Product.create({
      name,
      type,
      price,
      description,
      createdBy: req.id
    });

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Product creation failed",
      error
    });
  }
};


// GET ALL PRODUCTS
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().populate("createdBy", "name email");
    res.status(200).json({ success: true, totalProducts: products.length, products });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch products", error });
  }
};

// GET SINGLE PRODUCT BY ID
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate("createdBy", "name email");
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });

    res.status(200).json({ success: true, product });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch product", error });
  }
};

// UPDATE PRODUCT (Only creator seller)
exports.updateProduct = async (req, res) => {
  try {
    const sellerId = req.id;
    const product = await Product.findById(req.params.id);

    if (!product) return res.status(404).json({ success: false, message: "Product not found" });
    if (product.createdBy.toString() !== sellerId) return res.status(403).json({ success: false, message: "Unauthorized seller" });

    const updatedProduct = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });

    res.status(200).json({ success: true, message: "Product updated successfully", updatedProduct });
  } catch (error) {
    res.status(500).json({ success: false, message: "Product update failed", error });
  }
};

// DELETE PRODUCT (Only creator seller)
exports.deleteProduct = async (req, res) => {
  try {
    const sellerId = req.id;
    const product = await Product.findById(req.params.id);

    if (!product) return res.status(404).json({ success: false, message: "Product not found" });
    if (product.createdBy.toString() !== sellerId) return res.status(403).json({ success: false, message: "Unauthorized seller" });

    await product.deleteOne();
    res.status(200).json({ success: true, message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Product deletion failed", error });
  }
};







// const Product = require("../models/product.model");

// // Add Product (Seller Only)
// exports.addProduct = async (req, res) => {
//   try {
//     const {
//       name,
//       type,
//       brand,
//       price,
//       mrp,
//       discount,
//       description,
//       shortDescription,
//       images,
//       stock,
//       colors,
//       sizes,
//       category,
//       subCategory,
//       specifications
//     } = req.body;

//     // Basic validation
//     if (!name || !type || !brand || !price || !description || !category) {
//       return res.status(400).json({
//         message: "Required fields: name, type, brand, price, description, category"
//       });
//     }

//     // Create Product
//     const product = await Product.create({
//       name,
//       type,
//       brand,
//       price,
//       mrp,
//       discount,
//       description,
//       shortDescription,
//       images,
//       stock,
//       colors,
//       sizes,
//       category,
//       subCategory,
//       specifications,
//       seller: req.seller._id, // IMPORTANT
//     });

//     res.status(201).json({
//       message: "Product added successfully",
//       product,
//     });

//   } catch (err) {
//     res.status(500).json({ message: "Server error", error: err });
//   }
// };

// // Get all products created by this seller
// exports.getAllProducts = async (req, res) => {
//   try {
//     const products = await Product.find({ seller: req.seller._id });

//     res.status(200).json({
//       message: "Products fetched successfully",
//       count: products.length,
//       products,
//     });

//   } catch (err) {
//     res.status(500).json({ message: "Server error", error: err });
//   }
// };

// // Get single product by ID
// exports.getProductById = async (req, res) => {
//   try {
//     const product = await Product.findOne({
//       _id: req.params.id,
//       seller: req.seller._id,
//     });

//     if (!product) {
//       return res.status(404).json({ message: "Product not found" });
//     }

//     res.status(200).json(product);

//   } catch (err) {
//     res.status(500).json({ message: "Server error", error: err });
//   }
// };

// // Update Product
// exports.updateProduct = async (req, res) => {
//   try {
//     const updatedProduct = await Product.findOneAndUpdate(
//       { _id: req.params.id, seller: req.seller._id },
//       req.body,
//       { new: true }
//     );

//     if (!updatedProduct) {
//       return res.status(404).json({
//         message: "Product not found or unauthorized"
//       });
//     }

//     res.status(200).json({
//       message: "Product updated successfully",
//       product: updatedProduct,
//     });

//   } catch (err) {
//     res.status(500).json({ message: "Server error", error: err });
//   }
// };

// // Delete Product
// exports.deleteProduct = async (req, res) => {
//   try {
//     const deletedProduct = await Product.findOneAndDelete({
//       _id: req.params.id,
//       seller: req.seller._id,
//     });

//     if (!deletedProduct) {
//       return res.status(404).json({
//         message: "Product not found or unauthorized"
//       });
//     }

//     res.status(200).json({
//       message: "Product deleted successfully",
//       product: deletedProduct,
//     });

//   } catch (err) {
//     res.status(500).json({ message: "Server error", error: err });
//   }
// };


