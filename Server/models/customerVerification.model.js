const mongoose = require("mongoose");

const customerVerificationSchema = new mongoose.Schema(
  {
    customerId: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "Customer", 
      required: true 
    },
    otp: { 
      type: String, 
      required: true 
    },
    purpose: { 
      type: String, 
      enum: ["signup", "resetPassword"], 
      required: true 
    },
    verified: { 
      type: Boolean, 
      default: false 
    },
    expiresAt: { 
      type: Date, 
      required: true 
    },
    attempts: { 
      type: Number, 
      default: 0 
    },
    resendCount: {
      type: Number,
      default: 0
    },
    blocked: {
      type: Boolean,
      default: false
    },
    sentVia: { 
      type: String, 
      enum: ["email", "sms"], 
      default: "email" 
    },
    countryCode: {
      type: String,
      default: "+91"
    },
    ipAddress: { 
      type: String 
    },
    device: { 
      type: String 
    },
    usedAt: { 
      type: Date 
    },
    reason: {
      type: String,
      trim: true
    },
    token: {
      type: String
    }
  },
  { timestamps: true }
);

const CustomerVerification = mongoose.model("CustomerVerification", customerVerificationSchema);
module.exports = CustomerVerification;
