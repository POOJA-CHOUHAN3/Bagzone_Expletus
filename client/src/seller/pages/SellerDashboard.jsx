
//  import { useEffect, useState, useContext } from "react";
// import { SellerContext } from "../SellerContext";
// import axios from "axios";
// import Sidebar from "../components/SellerSidebar";
// import Topbar from "../components/TopBar";

// import { Package, ShoppingBag, IndianRupee } from "lucide-react";

// export default function SellerDashboard() {
//   const { seller } = useContext(SellerContext);

//   const [stats, setStats] = useState({
//     totalProducts: 0,
//     totalOrders: 0,
//     totalRevenue: 0,
//   });

//   useEffect(() => {
//     if (!seller?._id) return;

//     const fetchStats = async () => {
//       try {
//         const res = await axios.get(
//           `http://localhost:5000/seller/stats/${seller._id}`
//         );
//         setStats(res.data);
//       } catch (error) {
//         console.error("Failed to load stats");
//       }
//     };

//     fetchStats();
//   }, [seller]);

//   return (
//     <div className="flex h-screen bg-gradient-to-br from-[#3e2723] via-[#5d4037] to-[#795548] overflow-hidden">

//       {/* Sidebar */}
//       <Sidebar />

//       {/* Main Content */}
//       <div className="flex-1 flex flex-col">

//         {/* Topbar */}
//         <Topbar />

//         {/* Dashboard Section */}
//         <div className="p-8 overflow-y-auto h-[calc(100vh-80px)]">

//           <h1 className="text-3xl font-bold text-white drop-shadow mb-6">
//             Seller Dashboard
//           </h1>

//           {/* Stats Grid */}
//           <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">

//             {/* Total Products */}
//             <div className="
//               bg-white/20 backdrop-blur-md 
//               p-6 rounded-2xl 
//               shadow-xl border border-white/20 
//               hover:bg-white/30
//               transition-all duration-300 cursor-pointer
//             ">
//               <div className="flex items-center gap-4">
//                 <div className="p-3 bg-white/30 rounded-xl">
//                   <Package size={36} className="text-white" />
//                 </div>
//                 <div>
//                   <h2 className="text-white/80 text-lg">Total Products</h2>
//                   <p className="text-4xl font-bold text-white">{stats.totalProducts}</p>
//                 </div>
//               </div>
//             </div>

//             {/* Total Orders */}
//             <div className="
//               bg-white/20 backdrop-blur-md 
//               p-6 rounded-2xl 
//               shadow-xl border border-white/20 
//               hover:bg-white/30
//               transition-all duration-300 cursor-pointer
//             ">
//               <div className="flex items-center gap-4">
//                 <div className="p-3 bg-white/30 rounded-xl">
//                   <ShoppingBag size={36} className="text-white" />
//                 </div>

//                 <div>
//                   <h2 className="text-white/80 text-lg">Total Orders</h2>
//                   <p className="text-4xl font-bold text-white">{stats.totalOrders}</p>
//                 </div>
//               </div>
//             </div>

//             {/* Total Revenue */}
//             <div className="
//               bg-white/20 backdrop-blur-md 
//               p-6 rounded-2xl 
//               shadow-xl border border-white/20 
//               hover:bg-white/30
//               transition-all duration-300 cursor-pointer
//             ">
//               <div className="flex items-center gap-4">
//                 <div className="p-3 bg-white/30 rounded-xl">
//                   <IndianRupee size={36} className="text-white" />
//                 </div>

//                 <div>
//                   <h2 className="text-white/80 text-lg">Total Revenue</h2>
//                   <p className="text-4xl font-bold text-white">₹ {stats.totalRevenue}</p>
//                 </div>
//               </div>
//             </div>

//           </div>

//          </div>
//       </div>
//     </div>
//   );
// }

import { useEffect, useState, useContext } from "react";
import { SellerContext } from "../SellerContext";
import axios from "axios";
import Sidebar from "../components/SellerSidebar";
import Topbar from "../components/TopBar";

import { Package, ShoppingBag, IndianRupee } from "lucide-react";

export default function SellerDashboard() {
  const { seller } = useContext(SellerContext);

  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
  });

  useEffect(() => {
    if (!seller?._id) return;

    const fetchStats = async () => {
      try {
        // Fetch all seller products
        const productsRes = await axios.get(`http://localhost:5000/seller/products/${seller._id}`);
        const products = productsRes.data.products || [];

        // Fetch all seller orders
        const ordersRes = await axios.get(`http://localhost:5000/seller/orders/${seller._id}`);
        const orders = ordersRes.data.orders || [];

        // Calculate total revenue from orders
        const revenue = orders.reduce((sum, order) => {
          const sellerProducts = order.products.filter(p => p.seller.toString() === seller._id);
          return sum + sellerProducts.reduce((s, p) => s + (p.price * p.quantity), 0);
        }, 0);

        setStats({
          totalProducts: products.length,
          totalOrders: orders.length,
          totalRevenue: revenue,
        });
      } catch (error) {
        console.error("Failed to load seller dashboard stats:", error.message);
      }
    };

    fetchStats();
  }, [seller]);

  return (
    <div className="flex h-screen bg-gradient-to-br from-[#3e2723] via-[#5d4037] to-[#795548] overflow-hidden">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Topbar */}
        <Topbar />

        {/* Dashboard Section */}
        <div className="p-8 overflow-y-auto h-[calc(100vh-80px)]">
          <h1 className="text-3xl font-bold text-white drop-shadow mb-6">
            Seller Dashboard
          </h1>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {/* Total Products */}
            <StatCard
              icon={<Package size={36} className="text-white" />}
              title="Total Products"
              value={stats.totalProducts}
            />

            {/* Total Orders */}
            <StatCard
              icon={<ShoppingBag size={36} className="text-white" />}
              title="Total Orders"
              value={stats.totalOrders}
            />

            {/* Total Revenue */}
            <StatCard
              icon={<IndianRupee size={36} className="text-white" />}
              title="Total Revenue"
              value={`₹ ${stats.totalRevenue}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ================= COMPONENT ================= */
const StatCard = ({ icon, title, value }) => (
  <div className="
    bg-white/20 backdrop-blur-md 
    p-6 rounded-2xl 
    shadow-xl border border-white/20 
    hover:bg-white/30
    transition-all duration-300 cursor-pointer
  ">
    <div className="flex items-center gap-4">
      <div className="p-3 bg-white/30 rounded-xl">{icon}</div>
      <div>
        <h2 className="text-white/80 text-lg">{title}</h2>
        <p className="text-4xl font-bold text-white">{value}</p>
      </div>
    </div>
  </div>
);

