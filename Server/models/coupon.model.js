import mongoose from "mongoose";

const couponSchema = new mongoose.Schema(
  {
    // 🏷️ Coupon basic info
    code: {
      type: String,
      required: [true, "Coupon code is required"],
      unique: true,
      uppercase: true,
      trim: true,
    },

    description: {
      type: String,
      trim: true,
      maxlength: [200, "Description cannot exceed 200 characters"],
    },

    // 💰 Discount information
    discountType: {
      type: String,
      enum: ["percentage", "fixed"], // % off or flat amount
      required: [true, "Discount type is required"],
    },

    discountValue: {
      type: Number,
      required: [true, "Discount value is required"],
      min: [1, "Discount must be greater than 0"],
    },

    maxDiscountAmount: {
      type: Number,
      default: 0, // Optional for percentage coupons (e.g., 20% off up to ₹500)
    },

    minPurchaseAmount: {
      type: Number,
      default: 0, // Minimum cart value required to apply
    },

    // 📆 Validity
    startDate: {
      type: Date,
      required: [true, "Start date is required"],
    },
    endDate: {
      type: Date,
      required: [true, "End date is required"],
      validate: {
        validator: function (v) {
          return v > this.startDate;
        },
        message: "End date must be after start date",
      },
    },

    // 👥 User usage control
    usageLimit: {
      type: Number,
      default: 1, // Total times this coupon can be used overall
    },
    usedCount: {
      type: Number,
      default: 0, // How many times it has been used
    },
    perUserLimit: {
      type: Number,
      default: 1, // Times a single customer can use this coupon
    },

    // 🧍 Customer and category targeting
    applicableCustomers: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Customer",
      },
    ],

    applicableCategories: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
      },
    ],

    applicableProducts: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
      },
    ],

    // ⚙️ Status and conditions
    isActive: {
      type: Boolean,
      default: true,
    },

    isPublic: {
      type: Boolean,
      default: true, // false → targeted/private coupon
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin",
    },

    // 🧾 Tracking and metadata
    timesUsedByUsers: [
      {
        customerId: { type: mongoose.Schema.Types.ObjectId, ref: "Customer" },
        usedAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

// 🧮 Auto-disable expired coupons
couponSchema.pre("save", function (next) {
  if (this.endDate && new Date() > this.endDate) {
    this.isActive = false;
  }
  next();
});

const Coupon = mongoose.model("Coupon", couponSchema);
export default Coupon;
