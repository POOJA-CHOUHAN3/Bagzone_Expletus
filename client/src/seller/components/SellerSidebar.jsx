
import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function SellerSidebar() {
  const location = useLocation();

  const menu = [
    { name: "Dashboard", path: "/seller/dashboard", icon: "📊" },
    { name: "My Products", path: "/seller/my-products", icon: "🛍️" },
    { name: "Add Product", path: "/seller/add-product", icon: "➕" },
    { name: "Inventory", path: "/seller/inventory", icon: "📦" },
    { name: "Orders", path: "/seller/orders", icon: "📬" },
    { name: "Notifications", path: "/seller/notifications", icon: "🔔" },
    { name: "Payments", path: "/seller/payments", icon: "💰" },
    { name: "Reports", path: "/seller/reports", icon: "📑" },
    { name: "Account Settings", path: "/seller/settings", icon: "⚙️" },
  ];



  const logout = () => {
    localStorage.removeItem("sellerToken");
    window.location.href = "/seller/login";
  };

  return (
    <aside className="w-60 bg-[#F3E5D0] shadow-lg border-r border-[#D8C2A6] p-5 flex flex-col min-h-screen">

      {/* Logo / Title */}
      <h2 className="text-2xl font-bold text-[#7A4D2A] mb-7 text-center tracking-wide">
        Bagzon Seller
      </h2>

      {/* Menu */}
      <nav className="flex flex-col gap-2 text-[14px]">
        {menu.map((item, idx) => {
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={idx}
              to={item.path}
              className={`p-2 rounded-md flex items-center gap-2 transition-all
                ${
                  isActive
                    ? "bg-[#7A4D2A] text-white shadow"
                    : "hover:bg-[#E6D1BA] hover:text-[#7A4D2A]"
                }
              `}
            >
              <span className="text-lg">{item.icon}</span> {item.name}
            </Link>
          );
        })}
      </nav>

      {/* Small Logout button */}
      <button
        onClick={logout}
        className="mt-8 px-3 py-1.5 text-sm rounded-md bg-red-500 text-white hover:bg-red-600 shadow transition"
      >
        🚪 Logout
      </button>

      {/* Footer */}
      <div className="mt-auto pt-5 text-center text-xs text-[#7A4D2A] opacity-80">
        © 2025 Bagzon Seller Panel
      </div>
    </aside>
  );
}



// import React from "react";
// import { Link, useLocation } from "react-router-dom";

// export default function SellerSidebar() {
//   const location = useLocation();

//   const menu = [
//     { title: "Dashboard", items: [
//       { name: "Overview", path: "/seller/dashboard", icon: "📊" },
//       { name: "Performance", path: "/seller/performance", icon: "📈" },
//     ]},

//     { title: "Products", items: [
//       { name: "My Products", path: "/seller/my-products", icon: "🛍️" },
//       { name: "Add Product", path: "/seller/add-product", icon: "➕" },
//       { name: "Inventory", path: "/seller/inventory", icon: "📦" },
//       { name: "Bulk Upload", path: "/seller/bulk-upload", icon: "📥" },
//       { name: "Category Requests", path: "/seller/category-approval", icon: "🗂️" },
//     ]},

//     { title: "Orders", items: [
//       { name: "All Orders", path: "/seller/orders", icon: "📬" },
//       { name: "Returns", path: "/seller/returns", icon: "↩️" },
//       { name: "Cancellations", path: "/seller/cancellations", icon: "❌" },
//       { name: "Shipping Labels", path: "/seller/shipping", icon: "🏷️" },
//     ]},

//     { title: "Payments", items: [
//       { name: "Payment Summary", path: "/seller/payments", icon: "💰" },
//       { name: "Settlement Reports", path: "/seller/settlements", icon: "🧾" },
//       { name: "Tax Documents", path: "/seller/tax-docs", icon: "📄" },
//     ]},

//     { title: "Analytics", items: [
//       { name: "Sales Reports", path: "/seller/reports", icon: "📑" },
//       { name: "Traffic Reports", path: "/seller/traffic", icon: "👁️" },
//       { name: "Ad Reports", path: "/seller/ads-reports", icon: "📢" },
//     ]},

//     { title: "Marketing", items: [
//       { name: "Promotions", path: "/seller/promotions", icon: "🏷️" },
//       { name: "Coupons", path: "/seller/coupons", icon: "🎟️" },
//       { name: "Sponsored Ads", path: "/seller/ads", icon: "📣" },
//       { name: "Deals", path: "/seller/deals", icon: "🔥" },
//     ]},

//     { title: "Support & Compliance", items: [
//       { name: "Help Center", path: "/seller/support", icon: "❓" },
//       { name: "Tickets", path: "/seller/tickets", icon: "📨" },
//       { name: "Policy Violations", path: "/seller/policies", icon: "⚠️" },
//     ]},

//     { title: "Account", items: [
//       { name: "Settings", path: "/seller/settings", icon: "⚙️" },
//       { name: "Bank Details", path: "/seller/bank", icon: "🏦" },
//       { name: "Business Profile", path: "/seller/business", icon: "🧾" },
//     ]},
//   ];

//   const logout = () => {
//     localStorage.removeItem("sellerToken");
//     window.location.href = "/seller/login";
//   };

//   return (
//     <aside className="w-64 bg-[#F2E4C6] shadow-lg border-r border-[#D4C3A3] p-5 flex flex-col min-h-screen">

//       <h2 className="text-2xl font-extrabold text-[#7A4D2A] mb-6 text-center tracking-wide">
//         Bagzon Seller
//       </h2>

//       {menu.map((section, idx) => (
//         <div key={idx} className="mb-4">
//           <p className="text-xs uppercase text-[#7A4D2A] mb-1 font-semibold opacity-70">
//             {section.title}
//           </p>

//           <nav className="flex flex-col gap-1">
//             {section.items.map((item, index) => {
//               const isActive = location.pathname === item.path;

//               return (
//                 <Link
//                   key={index}
//                   to={item.path}
//                   className={`p-2 rounded-md flex items-center gap-2 text-sm transition
//                     ${
//                       isActive
//                         ? "bg-[#7A4D2A] text-white shadow"
//                         : "hover:bg-[#E6D6BC] hover:text-[#7A4D2A]"
//                     }
//                   `}
//                 >
//                   <span className="text-lg">{item.icon}</span> {item.name}
//                 </Link>
//               );
//             })}
//           </nav>
//         </div>
//       ))}

//       <button
//         onClick={logout}
//         className="mt-5 p-2 text-sm rounded-md bg-red-500 text-white hover:bg-red-600 transition shadow"
//       >
//         🚪 Logout
//       </button>

//       <div className="mt-auto pt-6 text-center text-xs text-[#7A4D2A] opacity-80">
//         © 2025 Bagzon Seller Panel
//       </div>
//     </aside>
//   );
// }
