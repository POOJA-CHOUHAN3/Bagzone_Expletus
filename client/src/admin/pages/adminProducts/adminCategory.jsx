import React, { useEffect, useState } from "react";
import adminApi from "../../../api/adminApi";

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    adminApi.getCategories().then(setCategories);
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">All Categories</h1>

      {categories.length === 0 ? (
        <p>No categories found</p>
      ) : (
        <ul className="space-y-2">
          {categories.map((c) => (
            <li
              key={c._id}
              className="border rounded p-2 flex justify-between"
            >
              <span>{c.name}</span>
              <span className="text-sm text-gray-500">
                {new Date(c.createdAt).toLocaleDateString()}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
