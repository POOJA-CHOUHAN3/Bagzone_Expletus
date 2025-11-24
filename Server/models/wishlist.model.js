const mongoose = require("mongoose");

const wishlistSchema = new mongoose.Schema(
  {
    customerId: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "Customer", 
      required: true 
    },
    title: { 
      type: String, 
      trim: true, 
      default: "My Wishlist",
      maxlength: [100, "Title cannot exceed 50 characters"]
    },
    note: { 
      type: String, 
      trim: true, 
      maxlength: [500, "Note cannot exceed 200 characters"] 
    },
    products: [{ 

      type: mongoose.Schema.Types.ObjectId, 
      required:[true, "Product refrence is required"],
      ref: "Product" 
    }],
    totalItems: { 
      type: Number, 
      default: 0 
    },
    isFavorite: { 
      type: Boolean, 
      default: false 
    }, // New: mark this wishlist as favorite
  },
  { timestamps: true }
);

// Auto-update totalItems before saving
wishlistSchema.pre("save", function (next) {
  this.totalItems = this.products.length;
  next();
});                     

const Wishlist = mongoose.model("Wishlist", wishlistSchema);
module.exports = Wishlist;
