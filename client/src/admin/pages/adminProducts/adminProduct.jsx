import React, { useEffect, useState } from "react";
import adminApi from "../../../api/adminApi";

export default function AdminProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    const res = await adminApi.getAllAdminProducts();
    setProducts(res?.products || []);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">All Products</h1>

      {products.length === 0 ? (
        <p>No products found</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {products.map((p) => (
            <div key={p._id} className="border rounded-lg p-3 shadow">
              <img
                src={p.images?.[0]}
                alt={p.name}
                className="h-40 w-full object-cover rounded mb-2"
              />
              <h3 className="font-semibold">{p.name}</h3>
              <p>₹ {p.price}</p>
              <p className="text-sm text-gray-500">
                Category: {p.category?.name}
              </p>
              <p className="text-sm text-gray-500">
                Brand: {p.brand?.name}
              </p>
              <p className="text-sm">
                Status: <b>{p.approvalStatus}</b>
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
