const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema(
  {
    // 🔗 Order & Customer linkage
    order: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Order",
      required: true,
    },
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Customer",
      required: true,
    },

    // 💰 Payment Info
    paymentMethod: {
      type: String,
      enum: [
        "credit_card",
        "debit_card",
        "upi",
        "net_banking",
        "wallet",
        "cod",
        "gift_card",
        "crypto",
      ],
      required: true,
    },
    provider: {
      type: String,
      enum: ["razorpay", "stripe", "paypal", "cashfree", "manual", "none"],
      default: "razorpay",
    },
    transactionId: {
      type: String,
      unique: true,
      sparse: true,
      trim: true,
    },
    referenceId: {
      type: String, // gateway order ID (optional)
      trim: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
    taxAmount: {
      type: Number,
      default: 0,
    },
    platformFee: {
      type: Number,
      default: 0,
    },
    currency: {
      type: String,
      default: "INR",
    },

    // 💵 Partial or Split Payments
    partialPayments: [
      {
        amount: Number,
        date: Date,
        method: String,
        status: {
          type: String,
          enum: ["pending", "completed", "failed"],
          default: "pending",
        },
      },
    ],

    // 🧾 Invoice Info
    invoiceNumber: {
      type: String,
      unique: true,
      sparse: true,
      trim: true,
    },
    invoiceUrl: {
      type: String,
      trim: true,
    },
    invoiceDate: {
      type: Date,
    },

    // 📊 Status Tracking
    paymentStatus: {
      type: String,
      enum: ["pending", "completed", "failed", "refunded", "partially_refunded"],
      default: "pending",
    },
    paymentDate: {
      type: Date,
    },

    // 💸 Refund Info
    refundAmount: {
      type: Number,
      default: 0,
    },
    refundDate: {
      type: Date,
    },
    refundReason: {
      type: String,
      trim: true,
    },
    refundBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin",
    },

    // 📦 Settlement Info
    settlementStatus: {
      type: String,
      enum: ["pending", "processed", "failed"],
      default: "pending",
    },
    settlementDate: {
      type: Date,
    },
    settlementReference: {
      type: String,
      trim: true,
    },

    // 🗒️ Extra Notes
    notes: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true }
);

// 🧮 Automatically set paymentDate & invoiceDate
paymentSchema.pre("save", function (next) {
  if (this.paymentStatus === "completed" && !this.paymentDate) {
    this.paymentDate = new Date();
  }
  if (this.paymentStatus === "completed" && !this.invoiceDate) {
    this.invoiceDate = new Date();
  }
  next();
});

module.exports = mongoose.model("Payment", paymentSchema);
