// const mongoose = require("mongoose");

// const brandSchema = new mongoose.Schema(
//   {
//     // Basic Brand Information
//     name: {
//       type: String,
//       required: [true, "Brand name is required"],
//       unique: true,
//       trim: true,
//       minlength:[3,"Brand Name is at least 3 Character"],
//       index:true,
      
//     },
//     description: {
//       type: String,
//       trim: true,
//     },
//     logoUrl: {
//       type: String,
//       trim: true,
//       match: [
//         /^(https?:\/\/.*\.(?:png|jpg|jpeg|gif|webp))$/i,
//         "Invalid logo URL format",
//       ],
//     },

//     // Brand Metadata
//     foundedYear: {
//       type: Number,
//       min: [1800, "Year seems too old"],
//       max: [new Date().getFullYear(), "Year cannot be in the future"],
//     },
//     country: {
//       type: String,
//       default: "India",
//     },
//     headquarters: {
//       type: String,
//       trim: true,
//     },
//     brandType: {
//       type: String,
//       enum: ["Luxury", "Premium", "Budget", "Eco-Friendly"],
//       default: "Premium",
//     },
//      supportEmail: {
//     type: String,
//     trim: true,
//     match: [/.+@.+\..+/, "Invalid email format"],
//     },
//     supportPhone: {
//     type: String,
//     trim: true,
//     },


//     // Relations
//     seller: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Seller",
//       required: [true, "Each brand must belong to a seller"],
//     },
//     products: [
//       {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: "Product",
//       },
//     ],

//     // Marketing & Analytics
//     isPopular: {
//       type: Boolean,
//       default: false,
//     },
//     followers: {
//       type: Number,
//       default: 0,
//       min: [0, "Followers cannot be negative"],
//     },
//     rating: {
//       type: Number,
//       default: 0,
//       min: [0, "Rating cannot be less than 0"],
//       max: [5, "Rating cannot be more than 5"],
//     },

//     // Brand Status
//     isActive: {
//       type: Boolean,
//       default: true,
//     },
//     verified: {
//       type: Boolean,
//       default: false,
//     },

//     createdAt: {
//       type: Date,
//       default: Date.now,
//     },
//   },
//   { timestamps: true }
// );

// module.exports = mongoose.model("Brand", brandSchema);
const mongoose = require("mongoose");
const slugify = require("slugify");

const brandSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    slug: {
      type: String,
      unique: true,
    },
    logoUrl: {
      type: String,
      default: "",
    },
    description: {
      type: String,
      trim: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

// Auto-generate unique slug
brandSchema.pre("save", async function (next) {
  if (this.isModified("name")) {
    let baseSlug = slugify(this.name, { lower: true, strict: true });
    let slug = baseSlug;
    let exist = await mongoose.models.Brand.findOne({ slug });

    let counter = 1;
    while (exist) {
      slug = `${baseSlug}-${counter}`;
      exist = await mongoose.models.Brand.findOne({ slug });
      counter++;
    }

    this.slug = slug;
  }
  next();
});

module.exports = mongoose.model("Brand", brandSchema);
