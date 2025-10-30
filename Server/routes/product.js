const express = require("express");
const fs = require("fs");
const path = require("path");
const router = express.Router();

// 📁 Full path to the data.json file
const DATA_FILE = path.join(__dirname, "../data.json");

// 🔹 Allowed product types (bag materials or categories)
const ALLOWED_TYPES = [
  "leather",
  "cotton",
  "canvas",
  "nylon",
  "polyester",
  "jute",
  "denim",
  "synthetic",
  "suede",
  "rubber",
  "plastic",
  "recycled",
  "hemp",
  "mesh",
  "felt"
];

// 🔹 Helper function to read data
function readData() {
  const fileData = fs.readFileSync(DATA_FILE, "utf8");//utf8 byte to string
  return JSON.parse(fileData);
}

// 🔹 Helper function to write data
function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// ✅ GET all products
router.get("/", (req, res) => {
  try {
    const data = readData();
    res.status(200).json({
      success: true,
      products: data.products,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "Error reading data file" });
  }
});

// ✅ GET product by ID
router.get("/:id", (req, res) => {
  try {
    const data = readData();
    const id = parseInt(req.params.id);
    const product = data.products.find((p) => p.id === id);

    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    res.status(200).json({ success: true, product });
  } catch (err) {
    res.status(500).json({ success: false, message: "Error reading data file" });
  }
});

// ✅ POST - Add a new product
router.post("/", (req, res) => {
  try {
    const { name, type, price, description } = req.body;

    if (!name || !type || !price || !description) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }

    const normalizedType = type.toLowerCase();

    if (!ALLOWED_TYPES.includes(normalizedType)) {
      return res.status(400).json({
        success: false,
        message: `Invalid type. Allowed types: ${ALLOWED_TYPES.join(", ")}`,
      });
    }

    const data = readData();
    const newProduct = {
      id: data.products.length ? data.products[data.products.length - 1].id + 1 : 1,
      name,
      type: normalizedType,
      price,
      description,
    };

    data.products.push(newProduct);
    writeData(data);

    res.status(201).json({
      success: true,
      message: "Product added successfully",
      product: newProduct,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "Error adding product" });
  }
});

// ✅ PUT - Update product by ID
router.put("/:id", (req, res) => {
  try {
    const { name, type, price, description } = req.body;
    const data = readData();
    const id = parseInt(req.params.id);
    const index = data.products.findIndex((p) => p.id === id);

    if (index === -1) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    const normalizedType = type ? type.toLowerCase() : data.products[index].type;

    if (!ALLOWED_TYPES.includes(normalizedType)) {
      return res.status(400).json({
        success: false,
        message: `Invalid type. Allowed types: ${ALLOWED_TYPES.join(", ")}`,
      });
    }

    data.products[index] = {
      id,
      name: name || data.products[index].name,
      type: normalizedType,
      price: price || data.products[index].price,
      description: description || data.products[index].description,
    };

    writeData(data);

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      product: data.products[index],
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "Error updating product" });
  }
});

// ✅ DELETE - Remove product by ID
router.delete("/:id", (req, res) => {
  try {
    const data = readData();
    const id = parseInt(req.params.id);
    const newProducts = data.products.filter((p) => p.id !== id);

    if (newProducts.length === data.products.length) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    data.products = newProducts;
    writeData(data);

    res.status(200).json({
      success: true,
      message: `Product with ID ${id} deleted successfully`,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "Error deleting product" });
  }
});

module.exports = router;
