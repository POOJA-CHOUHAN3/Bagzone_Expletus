// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import ProductForm from "../components/ProductForm";
// import { createProduct } from "../../api/productApi";
// import SellerSidebar from "../components/SellerSidebar";
// import adminApi from "../../api/adminApi";

// export default function AddProduct() {
//   const [loading, setLoading] = useState(false);
//   const [categories, setCategories] = useState([]);
//   const [brands, setBrands] = useState([]);
//   const [materials, setMaterials] = useState([]);
//   const navigate = useNavigate();

//   // Load dropdown data
//   useEffect(() => {
//     async function loadData() {
//       try {
//         const [cats, brs, mats] = await Promise.all([
//           adminApi.getCategories(),
//           adminApi.getBrands(),
//           adminApi.getMaterials(),
//         ]);

//         setCategories(cats);
//         setBrands(brs);
//         setMaterials(mats);
//       } catch (err) {
//         alert(err.message);
//       }
//     }
//     loadData();
//   }, []);

//   // Submit product
//   const handleSubmit = async (formData) => {
//     try {
//       setLoading(true);
//       const res = await createProduct(formData);
//       alert(res.message || "Product sent for admin approval");
//       navigate("/seller/dashboard");
//     } catch (err) {
//       console.error(err);
//       alert(err.message || "Failed to submit product");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="flex min-h-screen bg-[#FAF5EE]">
//       <SellerSidebar />

//       <section className="flex-grow p-10">
//         <div className="bg-gradient-to-r from-[#8B5E3C] to-[#6F4327] text-white p-8 rounded-xl shadow-xl mb-10">
//           <h1 className="text-4xl font-extrabold mb-2">Add New Product 👜</h1>
//           <p className="opacity-90">Submit product for admin approval</p>
//         </div>

//         <ProductForm
//           onSubmit={handleSubmit}
//           loading={loading}
//           categories={categories}
//           brands={brands}
//           materials={materials}
//         />
//       </section>
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ProductForm from "../components/ProductForm";
import { createProduct } from "../../api/productApi";
import SellerSidebar from "../components/SellerSidebar";
import adminApi from "../../api/adminApi";

export default function AddProduct() {
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  const navigate = useNavigate();

  // Load dropdown data
  useEffect(() => {
    async function loadData() {
      try {
        const [cats, brs, mats] = await Promise.all([
          adminApi.getCategories(),
          adminApi.getAllBrands(),  // ✅ updated here
          adminApi.getMaterials(),
        ]);

        setCategories(cats);
        setBrands(brs);
        setMaterials(mats);
      } catch (err) {
        console.error(err);
        alert(err.message || "Failed to load dropdown data");
      } finally {
        setLoadingData(false);
      }
    }
    loadData();
  }, []);

  // Submit product
  const handleSubmit = async (formData) => {
    try {
      setLoading(true);
      const res = await createProduct(formData);
      alert(res.message || "Product sent for admin approval");
      navigate("/seller/dashboard");
    } catch (err) {
      console.error(err);
      alert(err.message || "Failed to submit product");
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
    <div className="flex min-h-screen bg-[#FAF5EE]">
      <SellerSidebar />

      <section className="flex-grow p-10">
        <div className="bg-gradient-to-r from-[#8B5E3C] to-[#6F4327] text-white p-8 rounded-xl shadow-xl mb-10">
          <h1 className="text-4xl font-extrabold mb-2">Add New Product 👜</h1>
          <p className="opacity-90">Submit product for admin approval</p>
        </div>

        <ProductForm
          onSubmit={handleSubmit}
          loading={loading}
          categories={categories}
          brands={brands}
          materials={materials}
        />
      </section>
    </div>
  );
}
