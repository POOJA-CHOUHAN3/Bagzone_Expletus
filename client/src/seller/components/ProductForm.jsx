// // src/components/ProductForm.jsx
// import React, { useEffect, useState } from "react";

// export default function ProductForm({ initialValues = null, onSubmit, loading = false }) {
//   const [form, setForm] = useState({
//     name: "",
//     price: "",
//     stock: "",
//     category: "",
//     description: "",
//   });
//   const [error, setError] = useState("");

//   useEffect(() => {
//     if (initialValues) {
//       setForm({
//         name: initialValues.name || "",
//         price: initialValues.price ?? "",
//         stock: initialValues.stock ?? "",
//         category: initialValues.category || "",
//         description: initialValues.description || "",
//       });
//     }
//   }, [initialValues]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setForm((prev) => ({ ...prev, [name]: value }));
//     setError("");
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (!form.name.trim()) return setError("Product name is required");
//     if (form.price === "" || isNaN(Number(form.price))) return setError("Price must be a valid number");
//     if (form.stock === "" || isNaN(Number(form.stock))) return setError("Stock must be a valid number");

//     onSubmit({
//       ...form,
//       price: Number(form.price),
//       stock: Number(form.stock),
//     });
//   };

//   return (
//     <div className="flex justify-center p-6">
//       <form
//         onSubmit={handleSubmit}
//         className="w-full max-w-2xl backdrop-blur-lg bg-white/70 shadow-xl rounded-2xl p-8 border border-amber-200"
//       >
//         {/* Header */}
//         <div className="mb-6 text-center">
//           <h2 className="text-2xl font-bold bg-gradient-to-r from-amber-800 to-yellow-700 bg-clip-text text-transparent">
//             Add Product
//           </h2>
          
//         </div>

//         {/* Error */}
//         {error && (
//           <div className="text-red-700 bg-red-100 p-3 rounded-md mb-3 border border-red-200">
//             {error}
//           </div>
//         )}

//         {/* Floating Input */}
//         <div className="space-y-5">
//           {[
//             { name: "name", label: "Product Name" },
//             { name: "price", label: "Price", type: "number" },
//             { name: "stock", label: "Stock", type: "number" },
//             { name: "category", label: "Category" },
//           ].map((input) => (
//             <div key={input.name} className="relative">
//               <input
//                 type={input.type || "text"}
//                 name={input.name}
//                 value={form[input.name]}
//                 onChange={handleChange}
//                 className="peer border border-stone-400 bg-white rounded-lg px-3 py-3 w-full outline-none focus:ring-2 focus:ring-amber-600 text-stone-800"
//                 required={["name", "price", "stock"].includes(input.name)}
//               />
//               <label className="absolute left-3 top-3 text-stone-500 transition-all peer-focus:-top-3 peer-focus:text-xs peer-focus:text-amber-700 peer-valid:-top-3 peer-valid:text-xs bg-white px-1">
//                 {input.label}
//               </label>
//             </div>
//           ))}

//           {/* Description */}
//           <div className="relative">
//             <textarea
//               name="description"
//               rows="4"
//               value={form.description}
//               onChange={handleChange}
//               className="peer border border-stone-400 bg-white rounded-lg px-3 py-3 w-full outline-none focus:ring-2 focus:ring-amber-600 text-stone-800"
//             />
//             <label className="absolute left-3 top-3 text-stone-500 transition-all peer-focus:-top-3 peer-focus:text-xs peer-focus:text-amber-700 peer-valid:-top-3 peer-valid:text-xs bg-white px-1">
//               Description
//             </label>
//           </div>
//         </div>

//         {/* Button */}
//         <button
//           type="submit"
//           disabled={loading}
//           className={`mt-6 w-full py-3 rounded-xl text-white font-semibold shadow-md transition-all ${
//             loading
//               ? "bg-stone-400 cursor-not-allowed"
//               : "bg-gradient-to-r from-amber-700 to-amber-800 hover:shadow-lg hover:scale-[1.02]"
//           }`}
//         >
//           {loading ? "Saving..." : "Save Product"}
//         </button>
//       </form>
//     </div>
//   );
// }

// import React, { useEffect, useState } from "react";
// import axios from "../../api/axiosInstance";

// export default function ProductForm({ onSubmit, loading }) {
//   const [form, setForm] = useState({
//     name: "",
//     description: "",
//     mrp: "",
//     discount: "",
//     stock: "",
//     category: "",
//     brand: "",
//     material: "",
//     images: []
//   });

//   const [categories, setCategories] = useState([]);
//   const [brands, setBrands] = useState([]);
//   const [materials, setMaterials] = useState([]);

//   useEffect(() => {
//     axios.get("/categories").then(res => setCategories(res.data));
//     axios.get("/brands").then(res => setBrands(res.data));
//     axios.get("/materials").then(res => setMaterials(res.data));
//   }, []);

//   const changeHandler = (e) => {
//     if (e.target.name === "images") {
//       setForm({ ...form, images: e.target.files });
//     } else {
//       setForm({ ...form, [e.target.name]: e.target.value });
//     }
//   };

//   const submitHandler = (e) => {
//     e.preventDefault();

//     const data = new FormData();

//     Object.keys(form).forEach(key => {
//       if (key !== "images") data.append(key, form[key]);
//     });

//     for (let file of form.images) {
//       data.append("images", file);
//     }

//     onSubmit(data);
//   };

//   return (
//     <form onSubmit={submitHandler}>

//       <input name="name" placeholder="Product Name" onChange={changeHandler} />
//       <textarea name="description" placeholder="Description" onChange={changeHandler} />

//       <input name="mrp" type="number" placeholder="MRP" onChange={changeHandler} />
//       <input name="discount" type="number" placeholder="Discount %" onChange={changeHandler} />
//       <input name="stock" type="number" placeholder="Stock" onChange={changeHandler} />

//       <select name="category" onChange={changeHandler}>
//         <option value="">Select Category</option>
//         {categories.map(c => (
//           <option key={c._id} value={c._id}>{c.name}</option>
//         ))}
//       </select>

//       <select name="brand" onChange={changeHandler}>
//         <option value="">Select Brand</option>
//         {brands.map(b => (
//           <option key={b._id} value={b._id}>{b.name}</option>
//         ))}
//       </select>

//       <select name="material" onChange={changeHandler}>
//         <option value="">Select Material</option>
//         {materials.map(m => (
//           <option key={m._id} value={m._id}>{m.name}</option>
//         ))}
//       </select>

//       <input type="file" name="images" multiple onChange={changeHandler} />

//       <button disabled={loading}>
//         {loading ? "Saving..." : "Add Product"}
//       </button>

//     </form>
//   );
// }


// import React, { useState } from "react";

// export default function ProductForm({
//   onSubmit,
//   loading,
//   categories = [],
//   brands = [],
//   materials = [],
// }) {
//   const [form, setForm] = useState({
//     name: "",
//     description: "",
//     mrp: "",
//     discount: "",
//     stock: "",
//     category: "",
//     brand: "",
//     material: "",
//   });

//   const [images, setImages] = useState([]);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const fd = new FormData();
//     Object.entries(form).forEach(([key, value]) => {
//       fd.append(key, value);
//     });

//     images.forEach((img) => fd.append("images", img));

//     onSubmit(fd);
//   };

//   return (
//     <form
//       onSubmit={handleSubmit}
//       className="bg-white rounded-2xl shadow-xl p-8 max-w-3xl mx-auto space-y-6 border border-[#d6c2b0]"
//     >
//       <h2 className="text-2xl font-bold text-[#6d4c41] text-center">
//         Add Product Details
//       </h2>

//       {/* PRODUCT NAME */}
//       <div>
//         <label className="block text-sm font-semibold text-[#5d4037] mb-1">
//           Product Name
//         </label>
//         <input
//           name="name"
//           onChange={handleChange}
//           required
//           placeholder="Enter product name"
//           className="w-full border border-[#d7ccc8] rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#8d6e63] outline-none"
//         />
//       </div>

//       {/* DESCRIPTION */}
//       <div>
//         <label className="block text-sm font-semibold text-[#5d4037] mb-1">
//           Description
//         </label>
//         <textarea
//           name="description"
//           onChange={handleChange}
//           rows="3"
//           placeholder="Product description"
//           className="w-full border border-[#d7ccc8] rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#8d6e63] outline-none"
//         />
//       </div>

//       {/* PRICING */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//         <div>
//           <label className="block text-sm font-semibold text-[#5d4037] mb-1">
//             MRP
//           </label>
//           <input
//             name="mrp"
//             type="number"
//             required
//             onChange={handleChange}
//             className="w-full border border-[#d7ccc8] rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#8d6e63] outline-none"
//           />
//         </div>

//         <div>
//           <label className="block text-sm font-semibold text-[#5d4037] mb-1">
//             Discount (%)
//           </label>
//           <input
//             name="discount"
//             type="number"
//             onChange={handleChange}
//             className="w-full border border-[#d7ccc8] rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#8d6e63] outline-none"
//           />
//         </div>

//         <div>
//           <label className="block text-sm font-semibold text-[#5d4037] mb-1">
//             Stock
//           </label>
//           <input
//             name="stock"
//             type="number"
//             onChange={handleChange}
//             className="w-full border border-[#d7ccc8] rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#8d6e63] outline-none"
//           />
//         </div>
//       </div>

//       {/* CATEGORY / BRAND / MATERIAL */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//         <div>
//           <label className="block text-sm font-semibold text-[#5d4037] mb-1">
//             Category
//           </label>
//           <select
//             name="category"
//             onChange={handleChange}
//             required
//             className="w-full border border-[#d7ccc8] rounded-lg px-3 py-2 bg-white focus:ring-2 focus:ring-[#8d6e63] outline-none"
//           >
//             <option value="">Select Category</option>
//             {categories.map((c) => (
//               <option key={c._id} value={c._id}>
//                 {c.name}
//               </option>
//             ))}
//           </select>
//         </div>

//         <div>
//           <label className="block text-sm font-semibold text-[#5d4037] mb-1">
//             Brand
//           </label>
//           <select
//             name="brand"
//             onChange={handleChange}
//             required
//             className="w-full border border-[#d7ccc8] rounded-lg px-3 py-2 bg-white focus:ring-2 focus:ring-[#8d6e63] outline-none"
//           >
//             <option value="">Select Brand</option>
//             {brands.map((b) => (
//               <option key={b._id} value={b._id}>
//                 {b.name}
//               </option>
//             ))}
//           </select>
//         </div>

//         <div>
//           <label className="block text-sm font-semibold text-[#5d4037] mb-1">
//             Material
//           </label>
//           <select
//             name="material"
//             onChange={handleChange}
//             required
//             className="w-full border border-[#d7ccc8] rounded-lg px-3 py-2 bg-white focus:ring-2 focus:ring-[#8d6e63] outline-none"
//           >
//             <option value="">Select Material</option>
//             {materials.map((m) => (
//               <option key={m._id} value={m._id}>
//                 {m.name}
//               </option>
//             ))}
//           </select>
//         </div>
//       </div>

//       {/* IMAGES */}
//       <div>
//         <label className="block text-sm font-semibold text-[#5d4037] mb-1">
//           Product Images
//         </label>
//         <input
//           type="file"
//           multiple
//           accept="image/*"
//           onChange={(e) => setImages([...e.target.files])}
//           className="block w-full text-sm text-[#5d4037]
//             file:mr-4 file:py-2 file:px-4
//             file:rounded-lg file:border-0
//             file:bg-[#8d6e63] file:text-white
//             hover:file:bg-[#6d4c41]"
//         />
//       </div>

//       {/* SUBMIT BUTTON */}
//       <button
//         disabled={loading}
//         className="w-full bg-[#8d6e63] hover:bg-[#6d4c41] text-white py-3 rounded-xl font-semibold transition disabled:opacity-60"
//       >
//         {loading ? "Submitting..." : "Submit for Approval"}
//       </button>
//     </form>
//   );
// }


// import React, { useState } from "react";

// export default function ProductForm({
//   onSubmit,
//   loading,
//   categories = [],
//   brands = [],
//   materials = [],
// }) {
//   const [form, setForm] = useState({
//     name: "",
//     description: "",
//     mrp: "",
//     discount: "",
//     stock: "",
//     category: "",
//     brand: "",
//     material: "",
//   });

//   const [images, setImages] = useState([]);

//   const handleChange = (e) =>
//     setForm({ ...form, [e.target.name]: e.target.value });

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const fd = new FormData();
//     Object.entries(form).forEach(([k, v]) => fd.append(k, v));
//     images.forEach((img) => fd.append("images", img));

//     onSubmit(fd);
//   };

//   return (
//     <form
//       onSubmit={handleSubmit}
//       className="bg-[#F5EFE8] p-8 rounded-xl shadow-lg space-y-5 max-w-xl"
//     >
//       <input
//         name="name"
//         placeholder="Product Name"
//         onChange={handleChange}
//         required
//         className="w-full p-3 rounded border"
//       />

//       <textarea
//         name="description"
//         placeholder="Description"
//         onChange={handleChange}
//         className="w-full p-3 rounded border"
//       />

//       <div className="grid grid-cols-3 gap-4">
//         <input name="mrp" type="number" placeholder="MRP" required onChange={handleChange} className="p-2 border rounded" />
//         <input name="discount" type="number" placeholder="Discount %" onChange={handleChange} className="p-2 border rounded" />
//         <input name="stock" type="number" placeholder="Stock" onChange={handleChange} className="p-2 border rounded" />
//       </div>

//       <select name="category" required onChange={handleChange} className="w-full p-3 border rounded">
//         <option value="">Select Category</option>
//         {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
//       </select>

//       <select name="brand" required onChange={handleChange} className="w-full p-3 border rounded">
//         <option value="">Select Brand</option>
//         {brands.map(b => <option key={b._id} value={b._id}>{b.name}</option>)}
//       </select>

//       <select name="material" required onChange={handleChange} className="w-full p-3 border rounded">
//         <option value="">Select Material</option>
//         {materials.map(m => <option key={m._id} value={m._id}>{m.name}</option>)}
//       </select>

//       <input
//         type="file"
//         multiple
//         accept="image/*"
//         onChange={(e) => setImages([...e.target.files])}
//       />

//       <button
//         disabled={loading}
//         className="w-full bg-[#6F4327] text-white py-3 rounded-lg hover:bg-[#5A351F]"
//       >
//         {loading ? "Submitting..." : "Submit for Approval"}
//       </button>
//     </form>
//   );
// }



import React, { useState } from "react";

export default function ProductForm({ onSubmit, loading, categories, brands, materials }) {
  const [form, setForm] = useState({
    name: "",
    description: "",
    mrp: "",
    discount: "",
    stock: "",
    category: "",
    brand: "",
    material: "",
  });

  const [images, setImages] = useState([]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const fd = new FormData();
    Object.entries(form).forEach(([key, value]) => fd.append(key, value));
    images.forEach((img) => fd.append("images", img));
    onSubmit(fd);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-xl shadow-md">
      <input
        name="name"
        placeholder="Product Name"
        required
        value={form.name}
        onChange={handleChange}
        className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#8B5E3C]"
      />

      <textarea
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
        className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#8B5E3C]"
      />

      <div className="grid grid-cols-3 gap-4">
        <input
          name="mrp"
          type="number"
          placeholder="MRP"
          value={form.mrp}
          onChange={handleChange}
          required
          className="p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#8B5E3C]"
        />
        <input
          name="discount"
          type="number"
          placeholder="Discount %"
          value={form.discount}
          onChange={handleChange}
          className="p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#8B5E3C]"
        />
        <input
          name="stock"
          type="number"
          placeholder="Stock"
          value={form.stock}
          onChange={handleChange}
          className="p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#8B5E3C]"
        />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <select
          name="category"
          value={form.category}
          onChange={handleChange}
          required
          className="p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#8B5E3C]"
        >
          <option value="">Select Category</option>
          {categories.map((c) => (
            <option key={c._id} value={c._id}>{c.name}</option>
          ))}
        </select>

        <select
          name="brand"
          value={form.brand}
          onChange={handleChange}
          required
          className="p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#8B5E3C]"
        >
          <option value="">Select Brand</option>
          {brands.map((b) => (
            <option key={b._id} value={b._id}>{b.name}</option>
          ))}
        </select>

        <select
          name="material"
          value={form.material}
          onChange={handleChange}
          required
          className="p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#8B5E3C]"
        >
          <option value="">Select Material</option>
          {materials.map((m) => (
            <option key={m._id} value={m._id}>{m.name}</option>
          ))}
        </select>
      </div>

      <input
        type="file"
        multiple
        accept="image/*"
        onChange={(e) => setImages([...e.target.files])}
        className="p-2 border rounded-md"
      />

      <button
        type="submit"
        disabled={loading}
        className={`w-full p-3 rounded-md text-white font-semibold ${
          loading ? "bg-gray-400" : "bg-[#8B5E3C] hover:bg-[#6F4327]"
        }`}
      >
        {loading ? "Submitting..." : "Submit for Approval"}
      </button>
    </form>
  );
}
