import React, { useEffect, useState } from "react";
import adminApi from "../../../api/adminApi";

export default function AdminBrands() {
  const [brands, setBrands] = useState([]);

  useEffect(() => {
    adminApi.getAllBrands().then(setBrands);
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">All Brands</h1>

      {brands.length === 0 ? (
        <p>No brands found</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {brands.map((b) => (
            <div
              key={b._id}
              className="border rounded-lg p-3 text-center shadow"
            >
              <p className="font-medium">{b.name}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
