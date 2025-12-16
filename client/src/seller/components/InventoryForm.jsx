// import React, { useEffect, useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import {
//   createInventory,
//   fetchInventoryById,
//   updateInventory,
// } from "../../api/inventoryApi";

// export default function InventoryForm() {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const [form, setForm] = useState({
//     productId: "",
//     skuId: "",
//     sellerId: "",
//     brand: "",
//     category: "",
//     totalStock: 0,
//     reservedStock: 0,
//     pricing: { mrp: 0, sellingPrice: 0, costPrice: 0 },
//     warehouseLocation: "",
//     weight: 0,
//     dimensions: { length: 0, width: 0, height: 0 },
//     batchNumber: "",
//   });

//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     if (id) load();
//   }, [id]);

//   async function load() {
//     setLoading(true);
//     try {
//       const res = await fetchInventoryById(id);
//       setForm({ ...res.data });
//     } catch (err) {
//       console.error(err);
//       alert("Failed to load");
//     } finally {
//       setLoading(false);
//     }
//   }

//   const onChange = (path, value) => {
//     const parts = path.split(".");
//     setForm((prev) => {
//       const copy = { ...prev };
//       let cur = copy;
//       for (let i = 0; i < parts.length - 1; i++) {
//         if (!cur[parts[i]]) cur[parts[i]] = {};
//         cur = cur[parts[i]];
//       }
//       cur[parts[parts.length - 1]] = value;
//       return copy;
//     });
//   };

//   async function onSubmit(e) {
//     e.preventDefault();
//     try {
//       if (id) {
//         await updateInventory(id, form);
//         alert("Inventory Updated!");
//       } else {
//         await createInventory(form);
//         alert("Inventory Created!");
//       }
//       navigate("/seller/inventory");
//     } catch (err) {
//       console.error(err);
//       alert("Save failed: " + err.message);
//     }
//   }

//   return (
//     <div className="max-w-5xl mx-auto mt-10 bg-white shadow-xl border border-brown-300 p-8 rounded-xl">

//       {/* Header */}
//       <h2 className="text-3xl font-bold text-brown-700 mb-6">
//         {id ? "Edit Inventory" : "Add New Inventory"}
//       </h2>

//       {loading ? (
//         <div className="text-center text-brown-600">Loading…</div>
//       ) : (
//         <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">

//           {/* Product ID */}
//           <div>
//             <label className="block font-semibold text-brown-700 mb-1">Product ID</label>
//             <input
//               className="w-full p-3 border rounded-md focus:ring-2 focus:ring-brown-400"
//               value={form.productId}
//               onChange={(e) => onChange("productId", e.target.value)}
//             />
//           </div>

//           {/* SKU ID */}
//           <div>
//             <label className="block font-semibold text-brown-700 mb-1">SKU ID</label>
//             <input
//               className="w-full p-3 border rounded-md focus:ring-2 focus:ring-brown-400"
//               value={form.skuId}
//               onChange={(e) => onChange("skuId", e.target.value)}
//             />
//           </div>

//           {/* Seller ID */}
//           <div>
//             <label className="block font-semibold text-brown-700 mb-1">Seller ID</label>
//             <input
//               className="w-full p-3 border rounded-md focus:ring-2 focus:ring-brown-400"
//               value={form.sellerId}
//               onChange={(e) => onChange("sellerId", e.target.value)}
//             />
//           </div>

//           {/* Brand */}
//           <div>
//             <label className="block font-semibold text-brown-700 mb-1">Brand ID</label>
//             <input
//               className="w-full p-3 border rounded-md focus:ring-2 focus:ring-brown-400"
//               value={form.brand}
//               onChange={(e) => onChange("brand", e.target.value)}
//             />
//           </div>

//           {/* Category */}
//           <div>
//             <label className="block font-semibold text-brown-700 mb-1">Category ID</label>
//             <input
//               className="w-full p-3 border rounded-md focus:ring-2 focus:ring-brown-400"
//               value={form.category}
//               onChange={(e) => onChange("category", e.target.value)}
//             />
//           </div>

//           {/* Total Stock */}
//           <div>
//             <label className="block font-semibold text-brown-700 mb-1">Total Stock</label>
//             <input
//               type="number"
//               className="w-full p-3 border rounded-md focus:ring-2 focus:ring-brown-400"
//               value={form.totalStock}
//               onChange={(e) => onChange("totalStock", Number(e.target.value))}
//             />
//           </div>

//           {/* Reserved Stock */}
//           <div>
//             <label className="block font-semibold text-brown-700 mb-1">Reserved Stock</label>
//             <input
//               type="number"
//               className="w-full p-3 border rounded-md focus:ring-2 focus:ring-brown-400"
//               value={form.reservedStock}
//               onChange={(e) => onChange("reservedStock", Number(e.target.value))}
//             />
//           </div>

//           {/* MRP */}
//           <div>
//             <label className="block font-semibold text-brown-700 mb-1">MRP</label>
//             <input
//               type="number"
//               className="w-full p-3 border rounded-md focus:ring-2 focus:ring-brown-400"
//               value={form.pricing.mrp}
//               onChange={(e) => onChange("pricing.mrp", Number(e.target.value))}
//             />
//           </div>

//           {/* Selling Price */}
//           <div>
//             <label className="block font-semibold text-brown-700 mb-1">Selling Price</label>
//             <input
//               type="number"
//               className="w-full p-3 border rounded-md focus:ring-2 focus:ring-brown-400"
//               value={form.pricing.sellingPrice}
//               onChange={(e) => onChange("pricing.sellingPrice", Number(e.target.value))}
//             />
//           </div>

//           {/* Warehouse Location */}
//           <div className="md:col-span-2">
//             <label className="block font-semibold text-brown-700 mb-1">Warehouse Location</label>
//             <input
//               className="w-full p-3 border rounded-md focus:ring-2 focus:ring-brown-400"
//               value={form.warehouseLocation}
//               onChange={(e) => onChange("warehouseLocation", e.target.value)}
//             />
//           </div>

//           {/* Batch Number */}
//           <div className="md:col-span-2">
//             <label className="block font-semibold text-brown-700 mb-1">Batch Number</label>
//             <input
//               className="w-full p-3 border rounded-md focus:ring-2 focus:ring-brown-400"
//               value={form.batchNumber}
//               onChange={(e) => onChange("batchNumber", e.target.value)}
//             />
//           </div>

//           {/* Buttons */}
//           <div className="md:col-span-2 flex gap-4 mt-4">
//             <button
//               type="submit"
//               //className="bg-brown-600 text-gray-800 px-6 py-2 rounded-lg hover:bg-brown-700 transition"
//               className="bg-gray-300 text-gray-800 px-6 py-2 rounded-lg hover:bg-gray-400 transition"
//             >
//               {id ? "Update" : "Create"}
//             </button>

//             <button
//               type="button"
//               onClick={() => navigate("/seller/inventory")}
//               className="bg-gray-300 text-gray-800 px-6 py-2 rounded-lg hover:bg-gray-400 transition"
//             >
//               Cancel
//             </button>
//           </div>
//         </form>
//       )}
//     </div>
//   );
// }


import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
createInventory,
fetchInventoryById,
updateInventory,
} from "../../api/inventoryApi";

export default function InventoryForm() {
const { id } = useParams();
const navigate = useNavigate();

const [form, setForm] = useState({
productId: "",
skuId: "",
sellerId: "",
brand: "",
category: "",
totalStock: 0,
reservedStock: 0,
pricing: { mrp: 0, sellingPrice: 0, costPrice: 0 },
warehouseLocation: "",
weight: 0,
dimensions: { length: 0, width: 0, height: 0 },
batchNumber: "",
});

const [loading, setLoading] = useState(false);

useEffect(() => {
if (id) load();
}, [id]);

async function load() {
setLoading(true);
try {
const res = await fetchInventoryById(id);
setForm({ ...res.data });
} catch (err) {
console.error(err);
alert("Failed to load");
} finally {
setLoading(false);
}
}

const onChange = (path, value) => {
const parts = path.split(".");
setForm((prev) => {
const copy = { ...prev };
let cur = copy;
for (let i = 0; i < parts.length - 1; i++) {
if (!cur[parts[i]]) cur[parts[i]] = {};
cur = cur[parts[i]];
}
cur[parts[parts.length - 1]] = value;
return copy;
});
};

async function onSubmit(e) {
e.preventDefault();
try {
if (id) {
await updateInventory(id, form);
alert("Inventory Updated!");
} else {
await createInventory(form);
alert("Inventory Created!");
}
navigate("/seller/inventory");
} catch (err) {
console.error(err);
alert("Save failed: " + err.message);
}
}

return ( <div className="max-w-5xl mx-auto mt-10 bg-white shadow-xl border border-gray-300 p-8 rounded-xl">


  {/* Header */}
  <h2 className="text-3xl font-bold text-gray-800 mb-6">
    {id ? "Edit Inventory" : "Add New Inventory"}
  </h2>

  {loading ? (
    <div className="text-center text-gray-600">Loading…</div>
  ) : (
    <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">

      {/* Product ID */}
      <div>
        <label className="block font-semibold text-gray-700 mb-1">Product ID</label>
        <input
          className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-yellow-300 focus:border-yellow-500 text-gray-800"
          value={form.productId}
          onChange={(e) => onChange("productId", e.target.value)}
        />
      </div>

      {/* SKU ID */}
      <div>
        <label className="block font-semibold text-gray-700 mb-1">SKU ID</label>
        <input
          className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-yellow-300 focus:border-yellow-500 text-gray-800"
          value={form.skuId}
          onChange={(e) => onChange("skuId", e.target.value)}
        />
      </div>

      {/* Seller ID */}
      <div>
        <label className="block font-semibold text-gray-700 mb-1">Seller ID</label>
        <input
          className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-yellow-300 focus:border-yellow-500 text-gray-800"
          value={form.sellerId}
          onChange={(e) => onChange("sellerId", e.target.value)}
        />
      </div>

      {/* Brand */}
      <div>
        <label className="block font-semibold text-gray-700 mb-1">Brand</label>
        <input
          className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-yellow-300 focus:border-yellow-500 text-gray-800"
          value={form.brand}
          onChange={(e) => onChange("brand", e.target.value)}
        />
      </div>

      {/* Category */}
      <div>
        <label className="block font-semibold text-gray-700 mb-1">Category</label>
        <input
          className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-yellow-300 focus:border-yellow-500 text-gray-800"
          value={form.category}
          onChange={(e) => onChange("category", e.target.value)}
        />
      </div>

      {/* Total Stock */}
      <div>
        <label className="block font-semibold text-gray-700 mb-1">Total Stock</label>
        <input
          type="number"
          className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-yellow-300 focus:border-yellow-500 text-gray-800"
          value={form.totalStock}
          onChange={(e) => onChange("totalStock", Number(e.target.value))}
        />
      </div>

      {/* Reserved Stock */}
      <div>
        <label className="block font-semibold text-gray-700 mb-1">Reserved Stock</label>
        <input
          type="number"
          className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-yellow-300 focus:border-yellow-500 text-gray-800"
          value={form.reservedStock}
          onChange={(e) => onChange("reservedStock", Number(e.target.value))}
        />
      </div>

      {/* MRP */}
      <div>
        <label className="block font-semibold text-gray-700 mb-1">MRP</label>
        <input
          type="number"
          className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-yellow-300 focus:border-yellow-500 text-gray-800"
          value={form.pricing.mrp}
          onChange={(e) => onChange("pricing.mrp", Number(e.target.value))}
        />
      </div>

      {/* Selling Price */}
      <div>
        <label className="block font-semibold text-gray-700 mb-1">Selling Price</label>
        <input
          type="number"
          className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-yellow-300 focus:border-yellow-500 text-gray-800"
          value={form.pricing.sellingPrice}
          onChange={(e) => onChange("pricing.sellingPrice", Number(e.target.value))}
        />
      </div>

      {/* Warehouse Location */}
      <div className="md:col-span-2">
        <label className="block font-semibold text-gray-700 mb-1">Warehouse Location</label>
        <input
          className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-yellow-300 focus:border-yellow-500 text-gray-800"
          value={form.warehouseLocation}
          onChange={(e) => onChange("warehouseLocation", e.target.value)}
        />
      </div>

      {/* Batch Number */}
      <div className="md:col-span-2">
        <label className="block font-semibold text-gray-700 mb-1">Batch Number</label>
        <input
          className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-yellow-300 focus:border-yellow-500 text-gray-800"
          value={form.batchNumber}
          onChange={(e) => onChange("batchNumber", e.target.value)}
        />
      </div>

      {/* Buttons */}
      <div className="md:col-span-2 flex gap-4 mt-4">
        <button
          type="submit"
          className="bg-yellow-600 text-white px-6 py-2 rounded-lg hover:bg-yellow-700 transition"
        >
          {id ? "Update" : "Create"}
        </button>

        <button
          type="button"
          onClick={() => navigate("/seller/inventory")}
          className="bg-gray-300 text-gray-800 px-6 py-2 rounded-lg hover:bg-gray-400 transition"
        >
          Cancel
        </button>
      </div>
    </form>
  )}
</div>


);
}


