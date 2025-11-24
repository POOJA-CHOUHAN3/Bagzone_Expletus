const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema(
  {
    fname: {
      type: String,
      required: [true, "Customer First Name is Required"],
      trim: true,
      minlength: [3, "Customer First name must be at least 3 characters long"],
    },

    lname: {
      type: String,
      required: [true, "Customer Last Name is Required"],
      trim: true,
      minlength: [3, "Customer Last name must be at least 3 characters long"],
    },

    mobile: {
      type: String,
      required: [true, "Customer Mobile Number is Required"],
      unique: true,
      trim: true,
      match: [/^\d{10}$/, "Mobile number must be exactly 10 digits"], // only 10 digits allowed
    },
    email: {
      type: String,
      required: [true, "Customer Email ID is required"],
      unique: true,
      match: [
        /^[a-zA-Z0-9._%+-]+@gmail\.com$/,
        "Email must be a valid Gmail address",
      ],
      trim: true,
      lowercase: true,
    },

    password: {
      type: String,
      required: [true, "Password is Required"],
      minlength: [8, "Password must be at least 8 characters long"],
      trim:true,
    },

    address: {
      type: String,
      required: [true, "Customer address is required"],
      trim: true,
    },
    role:{
         type:String,
         enum: ["customer", "seller", "admin"],
        default:"customer"
    },

    

    isActive:{
      type:Boolean,
      default:true
    }
  },
  { timestamps: true }
);


const Customer = mongoose.model("Customer", customerSchema);
module.exports = Customer;



// const mongoose = require("mongoose");

// const customerSchema = new mongoose.Schema(
//   {
//     fname: {
//       type: String,
//       required: [true, "Customer First Name is Required"],
//       trim: true,
//       minlength: [3, "Customer First name must be at least 3 characters long"],
//     },

//     lname: {
//       type: String,
//       required: [true, "Customer Last Name is Required"],
//       trim: true,
//       minlength: [3, "Customer Last name must be at least 3 characters long"],
//     },

//     mobile: {
//       type: String,
//       required: [true, "Customer Mobile Number is Required"],
//       unique: true, // ✅ make mobile number unique also
//       match: [/^\d{10}$/, "Mobile Number must be exactly 10 digits"],
//       trim: true,
//     },

//     email: {
//       type: String,
//       required: [true, "Customer Email ID is required"],
//       unique: true,
//       match: [/^[a-zA-Z0-9._%+-]+@gmail\.com$/, "Email must be a valid Gmail address"],
//       trim: true,
//       lowercase: true,
//     },

//     password: {
//       type: String,
//       required: [true, "Password is Required"],
//       minlength: [8, "Password must be at least 8 characters long"],
//     },

//     address: {
//       type: String,
//       required: [true, "Customer address    is required"],
//       trim: true,
//     },
//     role: {
//       type:String,
//       enum:["customer","admin","seller"],
//       default:"customer",
//     },
//     isVerified: {
//       type: Boolean,
//       default: false, 
//     },
//     otp:{
//       type:String

//     },
//     otpExpiry:{
//       type:Date
//     }
//   },
//   { timestamps: true }
// );



// const Customer = mongoose.model("Customer", customerSchema);
// module.exports = Customer;
