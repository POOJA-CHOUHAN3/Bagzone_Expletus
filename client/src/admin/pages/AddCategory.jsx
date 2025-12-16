import React, { useEffect, useState } from "react";
import API from "../../api/categoryApi"; // default import now works

export default function AddCategory() {
  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const [parentCategory, setParentCategory] = useState("");
  const [categories, setCategories] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // ================= FETCH CATEGORIES =================
  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await API.getCategories();
      setCategories(res.data.categories); // controller returns { success, categories }
    } catch (err) {
      console.error("Fetch categories error:", err);
      setError("Failed to load categories");
    }
  };

  // ================= SUBMIT =================
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      const payload = {
        name,
        type: parentCategory
          ? categories.find((c) => c._id === parentCategory)?.type
          : type,
        parentCategory: parentCategory || null,
      };

      const res = await API.addCategory(payload);

      setMessage(`Category "${res.data.category.name}" created successfully ✅`);
      setName("");
      setType("");
      setParentCategory("");

      fetchCategories(); // refresh dropdown
    } catch (err) {
      console.error("Add category error:", err.response || err.message);
      setError(err.response?.data?.error || "Something went wrong");
    }
  };

  return (
    <div className="min-h-screen bg-[#f5efe6] flex items-center justify-center p-6">
      <div className="w-full max-w-lg bg-white rounded-xl shadow-lg border border-[#d6c2b2]">

        {/* HEADER */}
        <div className="bg-[#6f4e37] text-white px-6 py-4 rounded-t-xl">
          <h1 className="text-xl font-semibold">Add Category</h1>
          <p className="text-sm text-[#e7d9cc]">Create parent & sub categories</p>
        </div>

        {/* BODY */}
        <div className="p-6">
          {message && (
            <div className="mb-4 p-3 rounded bg-green-100 text-green-800">
              {message}
            </div>
          )}
          {error && (
            <div className="mb-4 p-3 rounded bg-red-100 text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* CATEGORY NAME */}
            <div>
              <label className="block mb-1 text-sm font-medium text-[#5a3e2b]">
                Category Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full rounded-lg border border-[#cbb3a3] px-3 py-2 bg-white text-black focus:outline-none focus:ring-2 focus:ring-[#6f4e37]"
              />
            </div>

            {/* CATEGORY TYPE */}
            <div>
              <label className="block mb-1 text-sm font-medium text-[#5a3e2b]">
                Category Type
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                required={!parentCategory} // only required for main category
                className="w-full rounded-lg border border-[#cbb3a3] px-3 py-2 bg-white text-black focus:outline-none focus:ring-2 focus:ring-[#6f4e37]"
              >
                <option value="">Select Type</option>
                <option value="WOMEN" className="text-black">WOMEN</option>
                <option value="MEN" className="text-black">MEN</option>
                <option value="KIDS" className="text-black">KIDS</option>
                <option value="TRAVEL" className="text-black">TRAVEL</option>
                <option value="ACCESSORIES" className="text-black">ACCESSORIES</option>
                <option value="SPORTS" className="text-black">SPORTS</option>
                <option value="ECO_FRIENDLY" className="text-black">ECO FRIENDLY</option>
              </select>
            </div>

            {/* PARENT CATEGORY */}
            <div>
              <label className="block mb-1 text-sm font-medium text-[#5a3e2b]">
                Parent Category (Optional)
              </label>
              <select
                value={parentCategory}
                onChange={(e) => setParentCategory(e.target.value)}
                className="w-full rounded-lg border border-[#cbb3a3] px-3 py-2 bg-white text-black focus:outline-none focus:ring-2 focus:ring-[#6f4e37]"
              >
                <option value="">No Parent (Main Category)</option>
                {categories.map((cat) => (
                  <option key={cat._id} value={cat._id} className="text-black">
                    {cat.name} {cat.parentCategory ? "↳ Sub" : ""}
                  </option>
                ))}
              </select>
            </div>

            {/* SUBMIT */}
            <button
              type="submit"
              className="w-full bg-[#6f4e37] hover:bg-[#5a3e2b] text-white py-2.5 rounded-lg font-semibold transition shadow-md"
            >
              Add Category
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}
