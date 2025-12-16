import React, { useState } from "react";
import { addMaterial } from "../../api/adminApi"; // use named import for API

export default function Materials() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const submitHandler = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    setLoading(true);
    try {
      await addMaterial({ name, description });
      alert("Material created successfully!");
      setName("");
      setDescription("");
    } catch (error) {
      console.error(error);
      alert(error.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto mt-10 bg-white p-8 rounded-2xl shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">
        Add New Material
      </h2>

      <form onSubmit={submitHandler} className="space-y-5">
        <div>
          <label className="block text-gray-700 mb-2 font-medium">
            Material Name
          </label>
          <input
            type="text"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition"
            placeholder="Enter material name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 mb-2 font-medium">
            Description
          </label>
          <textarea
            className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition resize-none"
            placeholder="Enter material description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`w-full bg-amber-600 text-white font-semibold px-4 py-2 rounded-lg shadow hover:bg-amber-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          {loading ? "Creating..." : "Create Material"}
        </button>
      </form>
    </div>
  );
}
