import mongoose from "mongoose";

const refundSchema = new mongoose.Schema(
  {
    orderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Order",
      required: true,
    },

    paymentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Payment",
    },

    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Customer",
      required: true,
    },

    refundAmount: {
      type: Number,
      required: true,
      min: [1, "Refund amount must be positive"],
    },

    refundReason: {
      type: String,
      required: true,
      trim: true,
    },

    refundMethod: {
      type: String,
      enum: ["original", "wallet", "manual"],
      default: "original",
    },

    refundStatus: {
      type: String,
      enum: ["initiated", "processed", "failed", "completed"],
      default: "initiated",
    },

    processedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin",
    },

    transactionId: String,

    refundDate: {
      type: Date,
      default: Date.now,
    },

    notes: String,
  },
  { timestamps: true }
);

const Refund = mongoose.model("Refund", refundSchema);
export default Refund;
