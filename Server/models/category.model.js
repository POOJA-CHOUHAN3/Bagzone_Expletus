// const mongoose = require("mongoose");
// const slugify = require("slugify");

// const categorySchema = new mongoose.Schema(
//   {
//     name: { type: String, required: true, trim: true },
//     slug: { type: String, unique: true },
//     type: {
//       type: String,
//       enum: [
//         "WOMEN",
//         "MEN",
//         "KIDS",
//         "TRAVEL",
//         "ACCESSORIES",
//         "SPORTS",
//         "ECO_FRIENDLY",
//         "DESIGNER",
//         "LAPTOP_OFFICE",
//       ],
//       default: null,
//     },
//     parentCategory: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Category",
//       default: null,
//     },
//     level: { type: Number, default: 1 },
//     brands: [{ type: mongoose.Schema.Types.ObjectId, ref: "Brand" }],
//     image: { type: String, default: "" },
//   },
//   { timestamps: true }
// );

// // slugify
// categorySchema.pre("save", function (next) {
//   if (this.isModified("name")) {
//     this.slug = slugify(this.name, { lower: true, strict: true });
//   }
//   // auto-set level & inherit type from parent if parent provided
//   if (this.parentCategory) {
//     // can't populate here; level/type handled in controller when creating/updating
//   } else {
//     this.level = 1;
//   }
//   next();
// });

// module.exports = mongoose.model("Category", categorySchema);


const mongoose = require("mongoose");
const slugify = require("slugify");

const categorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, unique: true },
    type: { type: String, default: null },
    parentCategory: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      default: null,
    },
    level: { type: Number, default: 1 },
    brands: [{ type: mongoose.Schema.Types.ObjectId, ref: "Brand" }],
    image: { type: String, default: "" },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// Auto-generate slug and level
categorySchema.pre("save", async function (next) {
  if (this.isModified("name")) {
    this.slug = slugify(this.name, { lower: true, strict: true });
  }

  if (this.parentCategory) {
    const parent = await this.model("Category").findById(this.parentCategory);
    this.level = parent ? parent.level + 1 : 1;
  } else {
    this.level = 1;
  }

  next();
});

module.exports = mongoose.model("Category", categorySchema);
