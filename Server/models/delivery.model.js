import mongoose from "mongoose";

const deliverySchema = new mongoose.Schema(
  {
    orderId: { type: mongoose.Schema.Types.ObjectId, ref: "Order", required: true },
    deliveryPartnerId: { type: mongoose.Schema.Types.ObjectId, ref: "DeliveryPartner" },
    deliveryStatus: {
      type: String,
      enum: ["assigned", "picked", "in_transit", "delivered", "failed", "returned"],
      default: "assigned",
    },
    expectedDeliveryDate: Date,
    actualDeliveryDate: Date,
    deliveryAddress: { type: String, required: true },
    customerSignature: String,
    remarks: String,
  },
  { timestamps: true }
);

const Delivery = mongoose.model("Delivery", deliverySchema);
export default Delivery;
