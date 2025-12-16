const mongoose = require("mongoose");

const materialSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    description: { type: String, trim: true },
    image: { type: String, default: "" },
    waterResistance: {
      type: String,
      enum: ["none", "low", "medium", "high"],
      default: "none",
    },
    weightCategory: {
      type: String,
      enum: ["light", "medium", "heavy"],
      default: "medium",
    },
    ecoFriendly: {
      type: Boolean,
      default: false,
    },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Material", materialSchema);
