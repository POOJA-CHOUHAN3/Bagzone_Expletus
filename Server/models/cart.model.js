import mongoose from "mongoose";

const cartSchema = new mongoose.Schema(
  {
    // ✅ Which user owns the cart
    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Customer",
      required: [true, "Customer ID is required"], // validation message
    },

    // ✅ Array of items in the cart
    items: [
      {
        productId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
          required: [true, "Product ID is required"],
          validate: {
            validator: function (v) {
              return mongoose.Types.ObjectId.isValid(v);
            },
            message: "Invalid Product ID",
          },
        },

        quantity: {
          type: Number,
          required: [true, "Quantity is required"],
          min: [1, "Quantity must be at least 1"],
          validate: {
            validator: Number.isInteger,
            message: "Quantity must be an integer",
          },
        },

        price: {
          type: Number,
          required: [true, "Price is required"],
          min: [0, "Price cannot be negative"],
        },
      },
    ],

    // ✅ Total Price (auto-calculated)
    totalPrice: {
      type: Number,
      default: 0,
      min: [0, "Total price cannot be negative"],
    },

    // ✅ Optional coupon or discount fields
    couponCode: {
      type: String,
      trim: true,
      default: null,
    },

    discount: {
      type: Number,
      default: 0,
      min: [0, "Discount cannot be negative"],
    },

    // ✅ Checkout status
    isCheckedOut: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

// 🔹 Pre-save hook to automatically calculate total price
cartSchema.pre("save", function (next) {
  this.totalPrice = this.items.reduce((acc, item) => {
    return acc + item.price * item.quantity;
  }, 0);

  // Apply discount if available
  if (this.discount > 0) {
    this.totalPrice -= this.discount;
  }

  next();
});

const Cart = mongoose.model("Cart", cartSchema);
export default Cart;