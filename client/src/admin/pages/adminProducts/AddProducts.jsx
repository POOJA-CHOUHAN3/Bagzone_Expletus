import React, { useEffect, useState } from "react";
import { addAdminProduct, getCategories, getAllBrands, getMaterials } from "../../../api/adminApi";

export default function AddProducts() {
  const [form, setForm] = useState({
    name: "",
    mrp: "",
    discount: 0,
    price: 0,
    stock: "",
    category: "",
    brand: "",
    material: "",
    description: "",
    images: []
  });

  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(true);

  // Fetch dropdown data
  useEffect(() => {
    (async () => {
      try {
        const [catRes, brandRes, materialRes] = await Promise.all([
          getCategories(),
          getAllBrands(),   // ✅ updated here
          getMaterials(),
        ]);
        setCategories(catRes || []);
        setBrands(brandRes || []);
        setMaterials(materialRes || []);
      } catch (err) {
        console.error(err);
        alert("Failed to load dropdown data");
      } finally {
        setLoadingData(false);
      }
    })();
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "images") {
      const selectedFiles = Array.from(files);
      setForm({ ...form, images: selectedFiles });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.category || !form.brand || !form.material) {
      return alert("Please select Category, Brand & Material");
    }

    if (form.images.length === 0) {
      return alert("Please select at least one image");
    }

    const formData = new FormData();
    Object.keys(form).forEach(key => {
      if (key === "images") {
        form.images.forEach(img => formData.append("images", img));
      } else {
        formData.append(key, form[key]);
      }
    });

    setLoading(true);
    try {
      const res = await addAdminProduct(formData);
      alert("Product added successfully!");
      // Reset form
      setForm({
        name: "",
        mrp: "",
        discount: 0,
        price: 0,
        stock: "",
        category: "",
        brand: "",
        material: "",
        description: "",
        images: []
      });
    } catch (err) {
      console.error(err);
      alert(err.message || "Error adding product");
    } finally {
      setLoading(false);
    }
  };

  if (loadingData) {
    return (
      <div className="flex justify-center items-center h-full">
        <p className="text-gray-800 text-lg">Loading data...</p>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-2xl mx-auto bg-white rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Add Product (Admin)</h2>

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* Product Name */}
        <div>
          <label className="block mb-1 font-semibold text-gray-700">Product Name</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter product name"
            required
            className="w-full border rounded px-3 py-2 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>

        {/* MRP */}
        <div>
          <label className="block mb-1 font-semibold text-gray-700">MRP</label>
          <input
            name="mrp"
            type="number"
            value={form.mrp}
            onChange={handleChange}
            placeholder="Enter MRP"
            required
            className="w-full border rounded px-3 py-2 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>

        {/* Discount */}
        <div>
          <label className="block mb-1 font-semibold text-gray-700">Discount (%)</label>
          <input
            name="discount"
            type="number"
            value={form.discount}
            onChange={handleChange}
            placeholder="Enter discount"
            className="w-full border rounded px-3 py-2 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>

        {/* Price */}
        <div>
          <label className="block mb-1 font-semibold text-gray-700">Price</label>
          <input
            name="price"
            type="number"
            value={form.price}
            onChange={handleChange}
            placeholder="Enter selling price"
            className="w-full border rounded px-3 py-2 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>

        {/* Stock */}
        <div>
          <label className="block mb-1 font-semibold text-gray-700">Stock</label>
          <input
            name="stock"
            type="number"
            value={form.stock}
            onChange={handleChange}
            placeholder="Enter stock quantity"
            required
            className="w-full border rounded px-3 py-2 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>

        {/* Category */}
        <div>
          <label className="block mb-1 font-semibold text-gray-700">Category</label>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            required
            className="w-full border rounded px-3 py-2 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-amber-500"
          >
            <option value="">Select Category</option>
            {categories.map(c => (
              <option key={c._id} value={c._id}>{c.name}</option>
            ))}
          </select>
        </div>

        {/* Brand */}
        <div>
          <label className="block mb-1 font-semibold text-gray-700">Brand</label>
          <select
            name="brand"
            value={form.brand}
            onChange={handleChange}
            required
            className="w-full border rounded px-3 py-2 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-amber-500"
          >
            <option value="">Select Brand</option>
            {brands.map(b => (
              <option key={b._id} value={b._id}>{b.name}</option>
            ))}
          </select>
        </div>

        {/* Material */}
        <div>
          <label className="block mb-1 font-semibold text-gray-700">Material</label>
          <select
            name="material"
            value={form.material}
            onChange={handleChange}
            required
            className="w-full border rounded px-3 py-2 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-amber-500"
          >
            <option value="">Select Material</option>
            {materials.map(m => (
              <option key={m._id} value={m._id}>{m.name}</option>
            ))}
          </select>
        </div>

        {/* Description */}
        <div>
          <label className="block mb-1 font-semibold text-gray-700">Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Enter description"
            className="w-full border rounded px-3 py-2 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>

        {/* Images */}
        <div>
          <label className="block mb-1 font-semibold text-gray-700">Product Images</label>
          <input
            name="images"
            type="file"
            onChange={handleChange}
            multiple
            accept="image/*"
            className="w-full"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`w-full py-2 rounded text-white font-semibold ${loading ? "bg-gray-500" : "bg-amber-700 hover:bg-amber-800"}`}
        >
          {loading ? "Adding..." : "Add Product"}
        </button>
      </form>
    </div>
  );
}
