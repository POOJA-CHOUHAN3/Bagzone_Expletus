// import React, { useEffect, useState } from "react";
// import {
//   getPendingProducts,
//   approveProductApi,
//   rejectProductApi,
// } from "../../api/adminApi";

// export default function PendingProducts() {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [rejectReason, setRejectReason] = useState("");
//   const [rejectId, setRejectId] = useState(null);

//   const fetchPending = async () => {
//     setLoading(true);
//     try {
//       const data = await getPendingProducts();
//       setProducts(data);
//     } catch (err) {
//       alert(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchPending();
//   }, []);

//   const approveProduct = async (id) => {
//     if (!window.confirm("Approve this product?")) return;
//     await approveProductApi(id);
//     fetchPending();
//   };

//   const rejectProduct = async () => {
//     if (!rejectReason.trim()) {
//       return alert("Rejection reason required");
//     }
//     await rejectProductApi(rejectId, rejectReason);
//     setRejectReason("");
//     setRejectId(null);
//     fetchPending();
//   };

//   return (
//     <div className="p-8">
//       <h1 className="text-3xl font-bold mb-6">🕒 Pending Products</h1>

//       {loading && <p>Loading...</p>}

//       {products.length === 0 && <p>No pending products 🎉</p>}

//       <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {products.map((p) => (
//           <div
//             key={p._id}
//             className="bg-white shadow-lg rounded-xl p-4 border"
//           >
//             <img
//               src={p.images?.[0]}
//               alt={p.name}
//               className="h-40 w-full object-cover rounded"
//             />

//             <h2 className="text-lg font-semibold mt-3">{p.name}</h2>
//             <p className="text-sm text-gray-600">{p.description}</p>

//             <div className="text-sm mt-2">
//               <p>Category: {p.category?.name}</p>
//               <p>Brand: {p.brand?.name}</p>
//               <p>Material: {p.material?.name}</p>
//               <p className="font-bold">₹{p.price}</p>
//             </div>

//             <div className="flex gap-3 mt-4">
//               <button
//                 onClick={() => approveProduct(p._id)}
//                 className="flex-1 bg-green-600 text-white py-2 rounded hover:bg-green-700"
//               >
//                 Approve
//               </button>

//               <button
//                 onClick={() => setRejectId(p._id)}
//                 className="flex-1 bg-red-600 text-white py-2 rounded hover:bg-red-700"
//               >
//                 Reject
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Reject Modal */}
//       {rejectId && (
//         <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
//           <div className="bg-white p-6 rounded-xl w-96">
//             <h3 className="font-bold mb-3">Reject Product</h3>
//             <textarea
//               rows="3"
//               className="w-full border p-2 rounded"
//               placeholder="Enter rejection reason"
//               value={rejectReason}
//               onChange={(e) => setRejectReason(e.target.value)}
//             />

//             <div className="flex gap-3 mt-4">
//               <button
//                 onClick={rejectProduct}
//                 className="flex-1 bg-red-600 text-white py-2 rounded"
//               >
//                 Reject
//               </button>
//               <button
//                 onClick={() => setRejectId(null)}
//                 className="flex-1 border py-2 rounded"
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }


// // admin/pages/PendingProducts.jsx
// import React, { useEffect, useState } from "react";
// import { getSellerRequests, approveProductApi, rejectProductApi } from "../../api/adminApi";

// export default function PendingProducts() {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(false);

//   // Fetch pending products
//   const fetchPendingProducts = async () => {
//     setLoading(true);
//     try {
//       const data = await getSellerRequests();
//       setProducts(data);
//     } catch (err) {
//       console.error(err);
//       alert("Failed to fetch pending products");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchPendingProducts();
//   }, []);

//   // Approve product
//   const handleApprove = async (id) => {
//     try {
//       await approveProductApi(id);
//       alert("Product approved");
//       fetchPendingProducts();
//     } catch (err) {
//       console.error(err);
//       alert("Failed to approve product");
//     }
//   };

//   // Reject product
//   const handleReject = async (id) => {
//     const reason = prompt("Enter rejection reason:");
//     if (!reason) return;
//     try {
//       await rejectProductApi(id, reason);
//       alert("Product rejected");
//       fetchPendingProducts();
//     } catch (err) {
//       console.error(err);
//       alert("Failed to reject product");
//     }
//   };

//   return (
//     <div>
//       <h2 className="text-2xl font-bold mb-4">Pending Product Approvals</h2>
//       {loading ? (
//         <p>Loading...</p>
//       ) : products.length === 0 ? (
//         <p>No pending products.</p>
//       ) : (
//         <table className="w-full border-collapse border">
//           <thead>
//             <tr className="bg-gray-200">
//               <th className="border px-4 py-2">Name</th>
//               <th className="border px-4 py-2">Seller</th>
//               <th className="border px-4 py-2">Category</th>
//               <th className="border px-4 py-2">Brand</th>
//               <th className="border px-4 py-2">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {products.map((p) => (
//               <tr key={p._id} className="hover:bg-gray-100">
//                 <td className="border px-4 py-2">{p.name}</td>
//                 <td className="border px-4 py-2">{p.seller?.name || "N/A"}</td>
//                 <td className="border px-4 py-2">{p.category?.name || "N/A"}</td>
//                 <td className="border px-4 py-2">{p.brand?.name || "N/A"}</td>
//                 <td className="border px-4 py-2 flex gap-2">
//                   <button
//                     className="bg-green-500 text-white px-3 py-1 rounded"
//                     onClick={() => handleApprove(p._id)}
//                   >
//                     Approve
//                   </button>
//                   <button
//                     className="bg-red-500 text-white px-3 py-1 rounded"
//                     onClick={() => handleReject(p._id)}
//                   >
//                     Reject
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       )}
//     </div>
//   );
// }
// admin/pages/PendingProducts.jsx

import React, { useEffect, useState } from "react";
import {
  getSellerRequests,
  approveProductApi,
  rejectProductApi,
} from "../../api/adminApi";

export default function PendingProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // ================= FETCH PENDING SELLER PRODUCTS =================
  const fetchPendingProducts = async () => {
    setLoading(true);
    try {
      const res = await getSellerRequests();
      // adminApi returns { success, products }
      setProducts(res.products || []);
    } catch (err) {
      console.error("Fetch pending products error:", err);
      alert(err.message || "Failed to load pending products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPendingProducts();
  }, []);

  // ================= APPROVE PRODUCT =================
  const handleApprove = async (productId) => {
    if (!window.confirm("Approve this product?")) return;
    try {
      await approveProductApi(productId);
      alert("Product approved successfully");
      fetchPendingProducts(); // refresh list
    } catch (err) {
      console.error(err);
      alert(err.message || "Failed to approve product");
    }
  };

  // ================= REJECT PRODUCT =================
  const handleReject = async (productId) => {
    const reason = prompt("Enter rejection reason:");
    if (!reason) return;

    try {
      await rejectProductApi(productId, reason);
      alert("Product rejected");
      fetchPendingProducts(); // refresh list
    } catch (err) {
      console.error(err);
      alert(err.message || "Failed to reject product");
    }
  };

  // ================= UI =================
  if (loading) {
    return <p className="p-4">Loading pending product requests...</p>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6 text-[#d6a77a]">
        Pending Product Approvals
      </h1>

      {products.length === 0 ? (
        <p className="text-gray-400">No pending product requests.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border border-gray-300 bg-white rounded-lg">
            <thead className="bg-gray-100">
              <tr>
                <th className="border px-4 py-2">Image</th>
                <th className="border px-4 py-2">Product</th>
                <th className="border px-4 py-2">Seller</th>
                <th className="border px-4 py-2">Category</th>
                <th className="border px-4 py-2">Price</th>
                <th className="border px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p._id} className="hover:bg-gray-50">
                  <td className="border px-3 py-2">
                    {p.images?.length ? (
                      <img
                        src={p.images[0]}
                        alt={p.name}
                        className="w-14 h-14 object-cover rounded"
                      />
                    ) : (
                      "—"
                    )}
                  </td>
                  <td className="border px-3 py-2 font-medium">
                    {p.name}
                  </td>
                  <td className="border px-3 py-2">
                    {p.seller?.name || "N/A"}
                  </td>
                  <td className="border px-3 py-2">
                    {p.category?.name || "N/A"}
                  </td>
                  <td className="border px-3 py-2">
                    ₹{p.price}
                  </td>
                  <td className="border px-3 py-2 space-x-2">
                    <button
                      onClick={() => handleApprove(p._id)}
                      className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleReject(p._id)}
                      className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                    >
                      Reject
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
