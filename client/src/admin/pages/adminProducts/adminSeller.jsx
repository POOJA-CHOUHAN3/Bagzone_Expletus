import React, { useEffect, useState } from "react";
import adminApi from "../../../api/adminApi";

export default function AdminSellers() {
  const [sellers, setSellers] = useState([]);

  useEffect(() => {
    adminApi.getAllSellers().then((res) => {
      setSellers(res?.sellers || []);
    });
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">All Sellers</h1>

      {sellers.length === 0 ? (
        <p>No sellers found</p>
      ) : (
        <table className="w-full border">
          <thead className="bg-gray-100">
            <tr>
              <th className="border p-2">Name</th>
              <th className="border p-2">Email</th>
              <th className="border p-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {sellers.map((s) => (
              <tr key={s._id}>
                <td className="border p-2">{s.name || "—"}</td>
                <td className="border p-2">{s.email}</td>
                <td className="border p-2">
                  {s.isActive ? "Active" : "Inactive"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
