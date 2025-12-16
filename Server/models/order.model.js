const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    items: [],
    totalAmount: Number,
    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Customer",
    },
    sellerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Seller",
    },
    status: {
      type: String,
      enum: ["pending", "shipped", "delivered", "cancelled"],
      default: "pending",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);



// const mongoose = require("mongoose");

// const orderSchema = new mongoose.Schema(
//   {
//     customer: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Customer",
//       required: true,
//     },
//     items: [
//       {
//         product: {
//           type: mongoose.Schema.Types.ObjectId,
//           ref: "Product",
//           required: true,
//         },
//         quantity: { type: Number, required: true, min: 1 },
//         price: { type: Number, required: true },
//       },
//     ],

//     totalAmount: {
//       type: Number,
//       required: true,
//     },

//     orderStatus: {
//       type: String,
//       enum: ["pending", "processing", "shipped", "delivered", "cancelled", "returned"],
//       default: "pending",
//     },

//     paymentMethod: {
//       type: String,
//       enum: ["cash", "card", "upi"],
//       default: "cash",
//     },

//     paymentStatus: {
//       type: String,
//       enum: ["pending", "paid", "failed", "refunded"],
//       default: "pending",
//     },

//     shippingAddress: {
//       type: String,
//       required: true,
//       trim: true,
//     },

//     trackingNumber: {
//       type: String,
//       trim: true,
//       default: null,
//     },

//     expectedDeliveryDate: {
//       type: Date,
//     },

//     deliveredAt: {
//       type: Date,
//     },

//     cancelledAt: {
//       type: Date,
//     },

//     notes: {
//       type: String,
//       trim: true,
//     },
//   },
//   { timestamps: true }
// );

// module.exports = mongoose.model("Order", orderSchema);
