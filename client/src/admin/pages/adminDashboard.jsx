// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import adminApi from "../../api/adminApi";

// export default function AdminDashboard() {
//   const navigate = useNavigate();

//   const [stats, setStats] = useState({
//     approved: 0,
//     pending: 0,
//     categories: 0,
//     sellers: 0,
//     orders: 0,
//   });

//   const [pendingProducts, setPendingProducts] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     loadDashboard();
//   }, []);

//   const loadDashboard = async () => {
//     try {
//       setLoading(true);

//       const [pendingRes, statsRes] = await Promise.all([
//         adminApi.getSellerRequests(),
//         adminApi.getAdminDashboardStats(),
//       ]);

//       setPendingProducts(pendingRes?.products || []);

//       setStats({
//         approved: statsRes?.approvedProducts || 0,
//         pending: statsRes?.pendingProducts || 0,
//         categories: statsRes?.categories || 0,
//         sellers: statsRes?.sellers || 0,
//         orders: statsRes?.orders || 0,
//       });
//     } catch (err) {
//       alert(err.message || "Failed to load dashboard");
//     } finally {
//       setLoading(false);
//     }
//   };

//   /* ================= ACTIONS ================= */

//   const handleApprove = async (id) => {
//     await adminApi.approveProductApi(id);
//     loadDashboard();
//   };

//   const handleReject = async (id) => {
//     const reason = prompt("Enter rejection reason");
//     if (!reason) return;
//     await adminApi.rejectProductApi(id, reason);
//     loadDashboard();
//   };

//   if (loading) return <p className="p-6">Loading dashboard...</p>;

//   return (
//     <div className="p-6">
//       <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

//       {/* ================= STATS ================= */}
//       <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
//         <StatCard title="Approved Products" value={stats.approved} />
//         <StatCard title="Pending Products" value={stats.pending} />
//         <StatCard title="Categories" value={stats.categories} />
//         <StatCard title="Sellers" value={stats.sellers} />
//         <StatCard title="Orders" value={stats.orders} />
//       </div>

//       {/* ================= NAVIGATION ================= */}
//       <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
//         <ActionBtn label="📦 All Products" onClick={() => navigate("/admin/products")} />
//         <ActionBtn label="👤 Sellers" onClick={() => navigate("/admin/sellers")} />
//         <ActionBtn label="📂 Categories" onClick={() => navigate("/admin/categories")} />
//         <ActionBtn label="🏷️ Brands" onClick={() => navigate("/admin/brands")} />
//       </div>

//       {/* ================= PENDING APPROVALS ================= */}
//       <Section title="Pending Product Approvals">
//         {pendingProducts.length === 0 ? (
//           <p>No pending products.</p>
//         ) : (
//           pendingProducts.map((p) => (
//             <div
//               key={p._id}
//               className="flex justify-between items-center border-b py-2"
//             >
//               <span>{p.name}</span>
//               <div className="space-x-2">
//                 <button
//                   onClick={() => handleApprove(p._id)}
//                   className="bg-green-600 text-white px-3 py-1 rounded"
//                 >
//                   Approve
//                 </button>
//                 <button
//                   onClick={() => handleReject(p._id)}
//                   className="bg-red-600 text-white px-3 py-1 rounded"
//                 >
//                   Reject
//                 </button>
//               </div>
//             </div>
//           ))
//         )}
//       </Section>
//     </div>
//   );
// }

// /* ================= UI ================= */

// const StatCard = ({ title, value }) => (
//   <div className="p-4 border rounded text-center">
//     <p>{title}</p>
//     <p className="text-2xl font-bold">{value}</p>
//   </div>
// );

// const ActionBtn = ({ label, onClick }) => (
//   <button onClick={onClick} className="border p-3 rounded hover:bg-gray-100">
//     {label}
//   </button>
// );

// const Section = ({ title, children }) => (
//   <div className="mt-8">
//     <h2 className="font-semibold mb-3">{title}</h2>
//     {children}
//   </div>
// );


// import React, { useEffect, useState } from "react";
// import adminApi from "../../api/adminApi";

// /* ===================== Import your admin pages/forms ===================== */
// import AddCategory from "./adminProducts/adminCategory";
// import AddBrand from "./adminProducts/adminBrand";
// import AdminProducts from "./adminProducts/adminProduct";
// import AdminSellers from "./adminProducts/adminSeller";

// export default function AdminDashboard() {
//   const [stats, setStats] = useState({
//     approved: 0,
//     pending: 0,
//     categories: 0,
//     sellers: 0,
//     orders: 0,
//   });

//   const [pendingProducts, setPendingProducts] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // State to track which section is active
//   const [activeSection, setActiveSection] = useState(""); 
//   // "", "products", "categories", "brands", "sellers"

//   useEffect(() => {
//     loadDashboard();
//   }, []);

//   const loadDashboard = async () => {
//     try {
//       setLoading(true);
//       const [pendingRes, statsRes] = await Promise.all([
//         adminApi.getSellerRequests(),
//         adminApi.getAdminDashboardStats(),
//       ]);

//       setPendingProducts(pendingRes?.products || []);
//       setStats({
//         approved: statsRes?.approvedProducts || 0,
//         pending: statsRes?.pendingProducts || 0,
//         categories: statsRes?.categories || 0,
//         sellers: statsRes?.sellers || 0,
//         orders: statsRes?.orders || 0,
//       });
//     } catch (err) {
//       alert(err.message || "Failed to load dashboard");
//     } finally {
//       setLoading(false);
//     }
//   };

//   /* ================= ACTIONS ================= */
//   const handleApprove = async (id) => {
//     await adminApi.approveProductApi(id);
//     loadDashboard();
//   };

//   const handleReject = async (id) => {
//     const reason = prompt("Enter rejection reason");
//     if (!reason) return;
//     await adminApi.rejectProductApi(id, reason);
//     loadDashboard();
//   };

//   if (loading) return <p className="p-6">Loading dashboard...</p>;

//   return (
//     <div className="p-6">
//       <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

//       {/* ================= STATS ================= */}
//       <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
//         <StatCard title="Approved Products" value={stats.approved} />
//         <StatCard title="Pending Products" value={stats.pending} />
//         <StatCard title="Categories" value={stats.categories} />
//         <StatCard title="Sellers" value={stats.sellers} />
//         <StatCard title="Orders" value={stats.orders} />
//       </div>

//       {/* ================= NAVIGATION ================= */}
//       <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
//         <ActionBtn label="📦 All Products" onClick={() => setActiveSection("products")} />
//         <ActionBtn label="👤 Sellers" onClick={() => setActiveSection("sellers")} />
//         <ActionBtn label="📂 Categories" onClick={() => setActiveSection("categories")} />
//         <ActionBtn label="🏷️ Brands" onClick={() => setActiveSection("brands")} />
//       </div>

//       {/* ================= CONDITIONAL SECTIONS ================= */}
//       {activeSection === "" && (
//         <Section title="Pending Product Approvals">
//           {pendingProducts.length === 0 ? (
//             <p>No pending products.</p>
//           ) : (
//             pendingProducts.map((p) => (
//               <div
//                 key={p._id}
//                 className="flex justify-between items-center border-b py-2"
//               >
//                 <span>{p.name}</span>
//                 <div className="space-x-2">
//                   <button
//                     onClick={() => handleApprove(p._id)}
//                     className="bg-green-600 text-white px-3 py-1 rounded"
//                   >
//                     Approve
//                   </button>
//                   <button
//                     onClick={() => handleReject(p._id)}
//                     className="bg-red-600 text-white px-3 py-1 rounded"
//                   >
//                     Reject
//                   </button>
//                 </div>
//               </div>
//             ))
//           )}
//         </Section>
//       )}

//       {activeSection === "categories" && (
//         <Section title="Categories">
//           <AddCategory />
//         </Section>
//       )}

//       {activeSection === "brands" && (
//         <Section title="Brands">
//           <AddBrand />
//         </Section>
//       )}

//       {activeSection === "products" && (
//         <Section title="All Products">
//           <AdminProducts />
//         </Section>
//       )}

//       {activeSection === "sellers" && (
//         <Section title="All Sellers">
//           <AdminSellers />
//         </Section>
//       )}
//     </div>
//   );
// }

// /* ================= UI ================= */

// const StatCard = ({ title, value }) => (
//   <div className="p-4 border rounded text-center">
//     <p>{title}</p>
//     <p className="text-2xl font-bold">{value}</p>
//   </div>
// );

// const ActionBtn = ({ label, onClick }) => (
//   <button onClick={onClick} className="border p-3 rounded hover:bg-gray-100">
//     {label}
//   </button>
// );

// const Section = ({ title, children }) => (
//   <div className="mt-8">
//     <h2 className="font-semibold mb-3">{title}</h2>
//     {children}
//   </div>
// );


//New 
import React, { useEffect, useState } from "react";
import adminApi from "../../api/adminApi";

/* ===================== Import your admin pages/forms ===================== */
import AddCategory from "./adminProducts/adminCategory";
import AddBrand from "./adminProducts/adminBrand";
import AdminProducts from "./adminProducts/adminProduct";
import AdminSellers from "./adminProducts/adminSeller";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    approved: 0,
    pending: 0,
    categories: 0,
    sellers: 0,
    orders: 0,
  });

  const [pendingProducts, setPendingProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // State to track which section is active
  const [activeSection, setActiveSection] = useState(""); 
  // "", "products", "categories", "brands", "sellers"

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      setLoading(true);
      const [pendingRes, statsRes] = await Promise.all([
        adminApi.getSellerRequests(),
        adminApi.getAdminDashboardStats(),
      ]);

      setPendingProducts(pendingRes?.products || []);
      setStats({
        approved: statsRes?.approvedProducts || 0,
        pending: statsRes?.pendingProducts || 0,
        categories: statsRes?.categories || 0,
        sellers: statsRes?.sellers || 0,
        orders: statsRes?.orders || 0,
      });
    } catch (err) {
      alert(err.message || "Failed to load dashboard");
    } finally {
      setLoading(false);
    }
  };

  /* ================= ACTIONS ================= */
  const handleApprove = async (id) => {
    await adminApi.approveProductApi(id);
    loadDashboard();
  };

  const handleReject = async (id) => {
    const reason = prompt("Enter rejection reason");
    if (!reason) return;
    await adminApi.rejectProductApi(id, reason);
    loadDashboard();
  };

  if (loading) return <p className="p-6">Loading dashboard...</p>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      {/* ================= STATS ================= */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard title="Approved Products" value={stats.approved} />
        <StatCard title="Pending Products" value={stats.pending} />
        <StatCard title="Categories" value={stats.categories} />
        <StatCard title="Sellers" value={stats.sellers} />
        <StatCard title="Orders" value={stats.orders} />
      </div>

      {/* ================= NAVIGATION ================= */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        <ActionBtn label="📦 All Products" onClick={() => setActiveSection("products")} />
        <ActionBtn label="👤 Sellers" onClick={() => setActiveSection("sellers")} />
        <ActionBtn label="📂 Categories" onClick={() => setActiveSection("categories-list")} />
        <ActionBtn label="🏷️ Brands" onClick={() => setActiveSection("brands")} />
      </div>

      {/* ================= CONDITIONAL SECTIONS ================= */}
      {activeSection === "" && (
        <Section title="Pending Product Approvals">
          {pendingProducts.length === 0 ? (
            <p>No pending products.</p>
          ) : (
            pendingProducts.map((p) => (
              <div
                key={p._id}
                className="flex justify-between items-center border-b py-2"
              >
                <span>{p.name}</span>
                <div className="space-x-2">
                  <button
                    onClick={() => handleApprove(p._id)}
                    className="bg-green-600 text-white px-3 py-1 rounded"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => handleReject(p._id)}
                    className="bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))
          )}
        </Section>
      )}

      {/* ================= CATEGORIES ================= */}
      {activeSection === "categories" && (
        <Section title="Add Category">
          <AddCategory formOnly={true} /> {/* formOnly=true ensures sidebar opens form */}
        </Section>
      )}

      {activeSection === "categories-list" && (
        <Section title="Categories">
          <AddCategory formOnly={false} /> {/* show list for dashboard button */}
        </Section>
      )}

      {/* ================= BRANDS ================= */}
      {activeSection === "brands" && (
        <Section title="Brands">
          <AddBrand />
        </Section>
      )}

      {/* ================= PRODUCTS ================= */}
      {activeSection === "products" && (
        <Section title="All Products">
          <AdminProducts />
        </Section>
      )}

      {/* ================= SELLERS ================= */}
      {activeSection === "sellers" && (
        <Section title="All Sellers">
          <AdminSellers />
        </Section>
      )}
    </div>
  );
}

/* ================= UI ================= */

const StatCard = ({ title, value }) => (
  <div className="p-4 border rounded text-center">
    <p>{title}</p>
    <p className="text-2xl font-bold">{value}</p>
  </div>
);

const ActionBtn = ({ label, onClick }) => (
  <button onClick={onClick} className="border p-3 rounded hover:bg-gray-100">
    {label}
  </button>
);

const Section = ({ title, children }) => (
  <div className="mt-8">
    <h2 className="font-semibold mb-3">{title}</h2>
    {children}
  </div>
);
