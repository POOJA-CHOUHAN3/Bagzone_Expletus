// models/Inventory.js
const mongoose = require("mongoose");

const InventorySchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
      index: true,
    },

    skuId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Sku",
      required: true,
    },

    sellerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Seller",
      required: true,
      index: true,
    },

    brand: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Brand",
      required: true,
    },

    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },

    // STOCK DETAILS
    totalStock: { type: Number, required: true, min: 0 },
    reservedStock: { type: Number, default: 0 },
    availableStock: { type: Number, default: 0 },
    lowStockThreshold: { type: Number, default: 5 },
    warehouseLocation: { type: String, trim: true },

    // PRICE
    pricing: {
      mrp: { type: Number, required: true },
      sellingPrice: { type: Number, required: true },
      costPrice: { type: Number, default: 0 },
      discountPercent: { type: Number },
    },

    // LOGISTICS
    weight: { type: Number, default: 0 },
    dimensions: {
      length: Number,
      width: Number,
      height: Number,
    },

    // BATCH TRACKING
    batchNumber: { type: String },

    // STATUS FLAGS
    isActive: { type: Boolean, default: true },
    isReturnable: { type: Boolean, default: true },
    isReplaceable: { type: Boolean, default: true },

    lastUpdated: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

/* -----------------------------
   BEST HOOK 1: pre('save')
-------------------------------- */
InventorySchema.pre("save", function (next) {
  // Auto-calc discount
  if (this.pricing.mrp && this.pricing.sellingPrice) {
    this.pricing.discountPercent = Math.round(
      ((this.pricing.mrp - this.pricing.sellingPrice) / this.pricing.mrp) * 100
    );
  }

  // Prevent negative stock
  if (this.totalStock < 0) this.totalStock = 0;
  if (this.reservedStock < 0) this.reservedStock = 0;

  // Auto-calc available stock
  this.availableStock = this.totalStock - this.reservedStock;
  if (this.availableStock < 0) this.availableStock = 0;

  this.lastUpdated = Date.now();
  next();
});

/* -------------------------------------------
   BEST HOOK 2: pre('findOneAndUpdate')
-------------------------------------------- */
InventorySchema.pre("findOneAndUpdate", function (next) {
  const update = this.getUpdate();

  // Auto discount calculation
  if (update.pricing?.mrp || update.pricing?.sellingPrice) {
    const mrp = update.pricing?.mrp ?? 0;
    const selling = update.pricing?.sellingPrice ?? 0;
    if (mrp && selling) {
      update["pricing.discountPercent"] = Math.round(((mrp - selling) / mrp) * 100);
    }
  }

  // Prevent negative stock
  if (update.totalStock < 0) update.totalStock = 0;
  if (update.reservedStock < 0) update.reservedStock = 0;

  // Auto-calc available stock
  if (update.totalStock !== undefined || update.reservedStock !== undefined) {
    const total = update.totalStock ?? 0;
    const reserved = update.reservedStock ?? 0;
    update.availableStock = total - reserved;
    if (update.availableStock < 0) update.availableStock = 0;
  }

  update.lastUpdated = Date.now();
  next();
});

module.exports = mongoose.model("Inventory", InventorySchema);
