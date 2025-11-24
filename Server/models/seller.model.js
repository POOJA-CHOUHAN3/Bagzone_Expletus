const mongoose = require("mongoose");

//Define Seller Schema
const sellerSchema = new mongoose.Schema(
  {
    //Seller Name
    name: {
      type: String,
      required: [true, "Seller name is required"],
      trim: true,
      minlength: [2, "Seller name must be at least 2 characters long"],
      maxlength: [50, "Seller name cannot exceed 50 characters"],
    },

    //Seller Email
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        "Please enter a valid email address",
      ],
    },

    // Mobile Number
    mobile: {
      type: String,
      required: [true, "Mobile number is required"],
      unique: true,
      match: [/^[0-9]{10}$/, "Mobile number must be 10 digits"],
    },
    
   password: {
      type: String,
      required: [true, "Password is Required"],
      minlength: [8, "Password must be at least 8 characters long"],
      trim:true,
    },

    //Business Address
    address: {
      street: { type: String, required: [true, "Street is required"] },
      city: { type: String, required: [true, "City is required"] },
      state: { type: String, required: [true, "State is required"] },
      pincode: {
        type: String,
        required: [true, "Pincode is required"],
        match: [/^[1-9][0-9]{5}$/, "Enter a valid 6-digit pincode"],
      },
    },

    //GST Number (for Indian businesses)
    gstNumber: {
      type: String,
      required: [true, "GST number is required"],
      unique: true,
      uppercase: true,
      match: [
        /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/,
        "Enter a valid GST number",
      ],
    },

    // Bank Details (Optional)
    bankDetails: {
      accountNumber: {
        type: String,
        match: [/^[0-9]{9,18}$/, "Enter a valid account number"],
      },
      ifscCode: {
        type: String,
        match: [/^[A-Z]{4}0[A-Z0-9]{6}$/, "Enter a valid IFSC code"],
      },
      bankName: { type: String, trim: true },
    },
    role:{
      type:String,
      default:"seller"
    },
    //Account Status
    status: {
      type: String,
      enum: ["active", "inactive", "suspended"],
      default: "active",
    },

    // //When Seller Joined
    // joinedAt: {
    //   type: Date,
    //   default: Date.now,
    // },
  },
  {
    timestamps: true, // Adds createdAt and updatedAt automatically
  }
);

const Seller = mongoose.model("Seller", sellerSchema);
module.exports = Seller;