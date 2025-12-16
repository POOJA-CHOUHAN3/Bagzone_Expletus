// models/Sku.js
const mongoose = require("mongoose");

const SkuSchema = new mongoose.Schema(
  {
    skuCode: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
    },

    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },

    // Variant details
    variant: {
      color: { type: String, trim: true },
      size: { type: String, trim: true },
      capacity: { type: String, trim: true },
      material: { type: String, trim: true },
      pattern: { type: String, trim: true },
    },

    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Sku", SkuSchema);
