// import React from "react";
// import { Link, useLocation } from "react-router-dom";

// export default function SellerOrders() {
//   const location = useLocation();

//   const menu = [
//     { name: "Dashboard", path: "/seller/dashboard", icon: "📊" },
//     { name: "Add Product", path: "/seller/add-product", icon: "➕" },
//     { name: "Orders", path: "/seller/orders", icon: "📦" },
//     { name: "Notifications", path: "/seller/notifications", icon: "🔔" },
//   ];

//   return (
//     <div className="flex bg-[#FAF5EE] min-h-screen">

//       {/* Sidebar */}
//       <aside className="w-64 bg-white shadow-xl border-r border-[#EADBC8] p-6 flex flex-col">

//         <h2 className="text-3xl font-extrabold text-[#8B5E3C] mb-10 tracking-wide text-center">
//           Bagzon Seller
//         </h2>

//         <nav className="flex flex-col gap-3 text-lg">
//           {menu.map((item, index) => {
//             const isActive = location.pathname === item.path;

//             return (
//               <Link
//                 key={index}
//                 to={item.path}
//                 className={`p-3 rounded-lg flex items-center gap-3 font-medium transition-all
//                   ${
//                     isActive
//                       ? "bg-[#8B5E3C] text-white shadow-lg scale-[1.03]"
//                       : "hover:bg-[#F3E8D8] hover:text-[#6F4327]"
//                   }
//                 `}
//               >
//                 <span className="text-xl">{item.icon}</span> {item.name}
//               </Link>
//             );
//           })}
//         </nav>

//         <div className="mt-auto pt-6 text-center text-sm text-[#6F4327] opacity-70">
//           © 2025 Bagzon Seller Panel
//         </div>
//       </aside>

//       {/* Main Content */}
//       <section className="flex-grow p-10">

//         {/* Header Banner */}
//         <div className="bg-gradient-to-r from-[#8B5E3C] to-[#6F4327] text-white p-8 rounded-xl shadow-xl mb-10">
//           <h1 className="text-4xl font-extrabold mb-2">Orders 📦</h1>
//           <p className="text-lg opacity-90">View and manage customer orders</p>
//         </div>

//         {/* Content Box */}
//         <div className="bg-white p-6 rounded-xl shadow-lg border border-[#EADBC8]">
//           <p className="text-lg text-[#6F4327] font-medium">No orders yet.</p>
//         </div>

//       </section>

//     </div>
//   );
// }
import React from "react";
import SellerSidebar from "../components/SellerSidebar";

export default function SellerOrders() {
  return (
    <div className="flex bg-[#FAF5EE] min-h-screen">

      <SellerSidebar />

      <section className="flex-grow p-10">
        <div className="bg-gradient-to-r from-[#8B5E3C] to-[#6F4327] text-white p-8 rounded-xl shadow-xl mb-10">
          <h1 className="text-4xl font-extrabold mb-2">Orders 📦</h1>
          <p className="text-lg opacity-90">View and manage customer orders</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg border border-[#EADBC8]">
          <p className="text-lg text-[#6F4327] font-medium">No orders yet.</p>
        </div>
      </section>

    </div>
  );
}
