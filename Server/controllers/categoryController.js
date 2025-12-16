const Category = require("../models/category.model");

// Add Category
exports.addCategory = async (req, res) => {
  try {
    let { name, type, parentCategory, image } = req.body;

    // Parent category exist karti hai ya nahi
    if (parentCategory) {
      // Agar parent category hai, uska type inherit kar lo agar type empty hai
      const parent = await Category.findById(parentCategory);
      if (!parent) {
        return res.status(400).json({ success: false, error: "Parent category not found" });
      }
      if (!type) {
        type = parent.type; // inherit parent type
      }
    } else {
      // Main category ke liye type required
      if (!type) {
        return res.status(400).json({ success: false, error: "Type is required for main category" });
      }
    }

    const category = new Category({ name, type, parentCategory, image });
    await category.save();
    res.status(201).json({ success: true, category });
  } catch (error) {
    console.error("Add category error:", error);
    res.status(400).json({ success: false, error: error.message });
  }
};

// Get all categories
exports.getCategories = async (req, res) => {
  try {
    const categories = await Category.find().populate("parentCategory", "name");
    res.status(200).json({ success: true, categories });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get single category by ID
exports.getCategoryById = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id).populate("parentCategory", "name");
    if (!category) return res.status(404).json({ success: false, message: "Category not found" });
    res.status(200).json({ success: true, category });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Update category
exports.updateCategory = async (req, res) => {
  try {
    const { name, type, parentCategory, image, isActive } = req.body;
    const updatedCategory = await Category.findByIdAndUpdate(
      req.params.id,
      { name, type, parentCategory, image, isActive },
      { new: true, runValidators: true }
    );
    if (!updatedCategory) return res.status(404).json({ success: false, message: "Category not found" });
    res.status(200).json({ success: true, category: updatedCategory });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// Delete category
exports.deleteCategory = async (req, res) => {
  try {
    const deletedCategory = await Category.findByIdAndDelete(req.params.id);
    if (!deletedCategory) return res.status(404).json({ success: false, message: "Category not found" });
    res.status(200).json({ success: true, message: "Category deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
