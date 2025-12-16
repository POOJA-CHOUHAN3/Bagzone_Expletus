// // src/seller/pages/MyProducts.jsx
// import React, { useEffect, useState } from "react";
// import { fetchAllProducts, deleteProductApi } from "../../api/productApi";
// import SellerSidebar from "../components/SellerSidebar";

// export default function MyProducts() {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const loadProducts = async () => {
//     try {
//       const res = await fetchAllProducts();
//       setProducts(res.products || []);
//     } catch (err) {
//       console.error("Error loading products:", err);
//       alert(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure?")) return;

//     try {
//       await deleteProductApi(id);
//       alert("Product deleted successfully!");
//       loadProducts();
//     } catch (err) {
//       alert(err.message);
//       console.error(err);
//     }
//   };

//   useEffect(() => {
//     loadProducts();
//   }, []);

//   return (
//     <div className="flex min-h-screen bg-[#FAF5EE]">
//       <SellerSidebar />

//       <section className="flex-grow p-10">
//         <div className="bg-gradient-to-r from-[#8B5E3C] to-[#6F4327] text-white p-8 rounded-xl shadow-xl mb-10">
//           <h1 className="text-4xl font-extrabold">My Products</h1>
//           <p className="opacity-90">Manage all your uploaded products</p>
//         </div>

//         {loading ? (
//           <p>Loading products...</p>
//         ) : products.length === 0 ? (
//           <p>No products found.</p>
//         ) : (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {products.map((p) => (
//               <div
//                 key={p._id}
//                 className="bg-white rounded-xl shadow-md p-5 transform hover:scale-[1.02] transition"
//               >
//                 <h2 className="text-xl font-bold">{p.name}</h2>
//                 <p className="text-gray-700">{p.description}</p>
//                 <p className="font-bold mt-2">₹{p.price}</p>

//                 <div className="flex justify-between mt-4">
//                   <button
//                     className="px-4 py-2 bg-blue-600 text-white rounded"
//                     onClick={() => alert("Edit Page Coming Soon")}
//                   >
//                     Edit
//                   </button>

//                   <button
//                     className="px-4 py-2 bg-red-600 text-white rounded"
//                     onClick={() => handleDelete(p._id)}
//                   >
//                     Delete
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </section>
//     </div>
//   );
// }

// import React, { useEffect, useState } from "react";
// import { fetchMyProducts, deleteProductApi } from "../../api/productApi";
// import SellerSidebar from "../components/SellerSidebar";

// export default function MyProducts() {
// const [products, setProducts] = useState([]);
// const [loading, setLoading] = useState(true);

// const loadProducts = async () => {
// try {
// const res = await fetchMyProducts();  // ✅ Only my products
// setProducts(res);                     // backend returns array directly
// } catch (err) {
// console.error("Error loading products:", err);
// alert(err.message);
// } finally {
// setLoading(false);
// }
// };

// const handleDelete = async (id) => {
// if (!window.confirm("Are you sure?")) return;

// try {
//   await deleteProductApi(id);
//   alert("Product deleted successfully!");
//   loadProducts();
// } catch (err) {
//   alert(err.message);
//   console.error(err);
// }


// };

// useEffect(() => {
// loadProducts();
// }, []);

// return ( <div className="flex min-h-screen bg-[#FAF5EE]"> <SellerSidebar />


//   <section className="flex-grow p-10">
//     <div className="bg-gradient-to-r from-[#8B5E3C] to-[#6F4327] text-white p-8 rounded-xl shadow-xl mb-10">
//       <h1 className="text-4xl font-extrabold">My Products</h1>
//       <p className="opacity-90">Manage all your uploaded products</p>
//     </div>

//     {loading ? (
//       <p>Loading products...</p>
//     ) : products.length === 0 ? (
//       <p>No products found.</p>
//     ) : (
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {products.map((p) => (
//           <div
//             key={p._id}
//             className="bg-white rounded-xl shadow-md p-5 transform hover:scale-[1.02] transition"
//           >
//             <h2 className="text-xl font-bold">{p.name}</h2>
//             <p className="text-gray-700">{p.description}</p>
//             <p className="font-bold mt-2">₹{p.price}</p>

//             <div className="flex justify-between mt-4">
//               <button
//                 className="px-4 py-2 bg-blue-600 text-white rounded"
//                 onClick={() => alert("Edit Page Coming Soon")}
//               >
//                 Edit
//               </button>

//               <button
//                 className="px-4 py-2 bg-red-600 text-white rounded"
//                 onClick={() => handleDelete(p._id)}
//               >
//                 Delete
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     )}
//   </section>
// </div>

// );
// }


// import React, { useEffect, useState } from "react";
// import { fetchMyProducts, deleteProductApi } from "../../api/productApi";
// import SellerSidebar from "../components/SellerSidebar";

// export default function MyProducts() {
// const [products, setProducts] = useState([]);
// const [loading, setLoading] = useState(true);

// const loadProducts = async () => {
// try {
// const res = await fetchMyProducts();
// setProducts(res);
// } catch (err) {
// console.error("Error loading products:", err);
// alert(err.message);
// } finally {
// setLoading(false);
// }
// };

// const handleDelete = async (id) => {
// if (!window.confirm("Are you sure?")) return;

// try {
//   await deleteProductApi(id);
//   alert("Product deleted successfully!");
//   loadProducts();
// } catch (err) {
//   alert(err.message);
//   console.error(err);
// }


// };

// useEffect(() => {
// loadProducts();
// }, []);

// return ( <div className="flex min-h-screen bg-[#FAF5EE]"> <SellerSidebar />


//   <section className="flex-grow p-10">
//     <div className="bg-gradient-to-r from-[#8B5E3C] to-[#6F4327] text-white p-8 rounded-xl shadow-xl mb-10">
//       <h1 className="text-4xl font-extrabold">My Products</h1>
//       <p className="opacity-90">Manage all your uploaded products</p>
//     </div>

//     {loading ? (
//       <p>Loading products...</p>
//     ) : products.length === 0 ? (
//       <p>No products found.</p>
//     ) : (
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {products.map((p) => (
//           <div
//             key={p._id}
//             className="bg-white rounded-xl shadow-md p-5 transform hover:scale-[1.02] transition"
//           >
//             <h2 className="text-xl font-bold">{p.name}</h2>
//             <p className="text-gray-700">{p.description}</p>
//             <p className="font-bold mt-2">₹{p.price}</p>

//             <div className="flex justify-between mt-4">
//               <button
//                 className="px-4 py-2 bg-blue-600 text-white rounded"
//                 onClick={() => alert("Edit Page Coming Soon")}
//               >
//                 Edit
//               </button>

//               <button
//                 className="px-4 py-2 bg-red-600 text-white rounded"
//                 onClick={() => handleDelete(p._id)}
//               >
//                 Delete
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     )}
//   </section>
// </div>


// );
// }


import React, { useEffect, useState } from "react";
import { fetchSellerProducts, deleteProductApi } from "../../api/productApi";
import SellerSidebar from "../components/SellerSidebar";

export default function MyProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadProducts = async () => {
    try {
      const res = await fetchSellerProducts();
      setProducts(res);
    } catch (err) {
      console.error("Error loading products:", err);
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;

    try {
      await deleteProductApi(id);
      alert("Product deleted successfully!");
      loadProducts();
    } catch (err) {
      alert(err.message);
      console.error(err);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <div className="flex min-h-screen bg-[#FAF5EE]">
      <SellerSidebar />

      <section className="flex-grow p-10">
        <div className="bg-gradient-to-r from-[#8B5E3C] to-[#6F4327] text-white p-8 rounded-xl shadow-xl mb-10">
          <h1 className="text-4xl font-extrabold">My Products</h1>
          <p className="opacity-90">Manage all your uploaded products</p>
        </div>

        {loading ? (
          <p>Loading products...</p>
        ) : products.length === 0 ? (
          <p>No products found.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p) => (
              <div
                key={p._id}
                className="bg-white rounded-xl shadow-md p-5 transform hover:scale-[1.02] transition"
              >
                <h2 className="text-xl font-bold">{p.name}</h2>
                <p className="text-gray-700">{p.description}</p>
                <p className="font-bold mt-2">₹{p.price}</p>

                <div className="flex justify-between mt-4">
                  <button
                    className="px-4 py-2 bg-blue-600 text-white rounded"
                    onClick={() => alert("Edit Page Coming Soon")}
                  >
                    Edit
                  </button>

                  <button
                    className="px-4 py-2 bg-red-600 text-white rounded"
                    onClick={() => handleDelete(p._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
