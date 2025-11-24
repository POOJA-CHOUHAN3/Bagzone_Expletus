import mongoose from "mongoose";

const deliveryPartnerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    contactNumber: { type: String, required: true },
    email: { type: String, unique: true },
    vehicleType: { type: String, enum: ["bike", "car", "truck", "other"], required: true },
    vehicleNumber: { type: String },
    areaAssigned: { type: String },
    status: { type: String, enum: ["active", "inactive", "on_leave"], default: "active" },

    // ✅ Salary and payment details
    salary: { type: Number, default: 0 },
    bankDetails: {
      accountHolderName: String,
      accountNumber: String,
      ifscCode: String,
      bankName: String,
    },

    ratings: { type: Number, min: 0, max: 5, default: 0 },
    totalDeliveries: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const DeliveryPartner = mongoose.model("DeliveryPartner", deliveryPartnerSchema);
export default DeliveryPartner;
