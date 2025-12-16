// const mongoose = require("mongoose");

// const productSchema = new mongoose.Schema(
//   {
//     name: String,
//     price: Number,
//     stock: Number,
//     category: String,
//     description: String,
//     sellerId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Seller",
//     },
//   },
//   { timestamps: true }
// );

// module.exports = mongoose.model("Product", productSchema);

// const mongoose = require("mongoose");
// const slugify = require("slugify");

// const productSchema = new mongoose.Schema(
//   {
//     name: { type: String, required: true, trim: true },
//     slug: { type: String, unique: true },
//     description: { type: String, trim: true },

//     // ----------------------------
//     // Pricing
//     // ----------------------------
//     mrp: { type: Number, required: true },
//     discount: { type: Number, default: 0 }, // percentage 0-100
//     price: { type: Number, required: true }, // auto-calculated

//     // ----------------------------
//     // Stock & availability
//     // ----------------------------
//     stock: { type: Number, default: 0 },
//     isActive: { type: Boolean, default: true },

//     images: [{ type: String }],

//     category: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true },
//     brand: { type: mongoose.Schema.Types.ObjectId, ref: "Brand", required: true },
//     material: { type: mongoose.Schema.Types.ObjectId, ref: "Material" },

//     createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "Admin", required: true },

//     // ----------------------------
//     // Approval System
//     // ----------------------------
//     approvalStatus: {
//       type: String,
//       enum: ["PENDING", "APPROVED", "REJECTED"],
//       default: "PENDING",
//     },
//     approvedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Admin", default: null },
//     rejectedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Admin", default: null },
//     rejectionReason: { type: String, default: null },
//   },
//   { timestamps: true }
// );

// // Auto-generate slug
// productSchema.pre("save", function (next) {
//   if (this.isModified("name")) {
//     this.slug = slugify(this.name, { lower: true, strict: true });
//   }

//   // Auto-calculate price
//   if (this.mrp && this.discount >= 0) {
//     this.price = this.mrp - (this.mrp * this.discount) / 100;
//   }

//   next();
// });

// module.exports = mongoose.model("Product", productSchema);





// const mongoose = require("mongoose");
// const slugify = require("slugify");

// const productSchema = new mongoose.Schema(
//   {
//     // ----------------------------
//     // BASIC INFO
//     // ----------------------------
//     name: {
//       type: String,
//       required: true,
//       trim: true
//     },
//     slug: {
//       type: String,
//       unique: true
//     },
//     description: {
//       type: String,
//       trim: true
//     },

//     // ----------------------------
//     // PRICING
//     // ----------------------------
//     mrp: {
//       type: Number,
//       required: true
//     },
//     discount: {
//       type: Number,
//       default: 0 // %
//     },
//     price: {
//       type: Number
//     },

//     // ----------------------------
//     // STOCK
//     // ----------------------------
//     stock: {
//       type: Number,
//       default: 0
//     },
//     isActive: {
//       type: Boolean,
//       default: true
//     },

//     // ----------------------------
//     // MEDIA
//     // ----------------------------
//     images: [
//       {
//         type: String
//       }
//     ],

//     // ----------------------------
//     // RELATIONS
//     // ----------------------------
//     category: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Category",
//       required: true
//     },
//     brand: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Brand",
//       required: true
//     },
//     material: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Material"
//     },

//     // ----------------------------
//     // WHO CREATED PRODUCT
//     // ----------------------------
//     createdByRole: {
//       type: String,
//       enum: ["ADMIN", "SELLER"],
//       required: true
//     },

//     seller: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Seller",
//       default: null
//     },

//     admin: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Admin",
//       default: null
//     },

//     // ----------------------------
//     // APPROVAL SYSTEM
//     // ----------------------------
//     approvalStatus: {
//       type: String,
//       enum: ["PENDING", "APPROVED", "REJECTED"],
//       default: "PENDING"
//     },

//     approvedBy: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Admin",
//       default: null
//     },

//     rejectedBy: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Admin",
//       default: null
//     },

//     rejectionReason: {
//       type: String,
//       default: null
//     }
//   },
//   { timestamps: true }
// );

// // ------------------------------------
// // PRE SAVE HOOKS
// // ------------------------------------
// productSchema.pre("save", function (next) {
//   // Slug generate
//   if (this.isModified("name")) {
//     this.slug = slugify(this.name, { lower: true, strict: true });
//   }

//   // Price calculate
//   this.price = this.mrp - (this.mrp * this.discount) / 100;

//   // Admin products auto-approve
//   if (this.createdByRole === "ADMIN") {
//     this.approvalStatus = "APPROVED";
//   }

//   next();
// });

// module.exports = mongoose.model("Product", productSchema);


const mongoose = require("mongoose");
const slugify = require("slugify");

const productSchema = new mongoose.Schema(
  {
    // BASIC INFO
    name: { type: String, required: true, trim: true },
    slug: { type: String, unique: true },
    description: { type: String, trim: true },

    // PRICING
    mrp: { type: Number, required: true },
    discount: { type: Number, default: 0 },
    price: { type: Number },

    // STOCK
    stock: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },

    // MEDIA
    images: [{ type: String }],

    // RELATIONS
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    brand: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Brand",
      required: true,
    },
    material: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Material",
      required: true,
    },

    // WHO CREATED
    createdByRole: {
      type: String,
      enum: ["ADMIN", "SELLER"],
      required: true,
    },

    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Seller",
      default: null,
    },

    admin: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin",
      default: null,
    },

    // APPROVAL SYSTEM
    approvalStatus: {
      type: String,
      enum: ["PENDING", "APPROVED", "REJECTED"],
      default: "PENDING",
    },

    approvedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Admin" },
    rejectedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Admin" },
    rejectionReason: { type: String, default: null },
  },
  { timestamps: true }
);

// ------------------------------------
// PRE SAVE HOOK
// ------------------------------------
productSchema.pre("save", async function (next) {
  // UNIQUE SLUG
  if (this.isModified("name")) {
    let baseSlug = slugify(this.name, { lower: true, strict: true });
    let slug = baseSlug;
    let count = 1;

    while (await mongoose.models.Product.findOne({ slug })) {
      slug = `${baseSlug}-${count++}`;
    }
    this.slug = slug;
  }

  // PRICE CALCULATION
  this.price = this.mrp - (this.mrp * this.discount) / 100;

  // ADMIN AUTO APPROVAL
  if (this.createdByRole === "ADMIN") {
    this.approvalStatus = "APPROVED";
  }

  next();
});

module.exports = mongoose.model("Product", productSchema);
