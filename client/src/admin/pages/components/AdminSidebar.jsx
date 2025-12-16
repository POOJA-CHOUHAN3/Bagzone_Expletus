
// import React from "react";
// import { NavLink } from "react-router-dom";
// import {
//   FaTachometerAlt,
//   FaBoxOpen,
//   FaUserShield,
//   FaUserAlt,
//   FaListAlt,
//   FaPalette,
//   FaCubes,
// } from "react-icons/fa"; // FaPalette for Material, FaCubes for Brand

// const links = [
//   { name: "Dashboard", icon: <FaTachometerAlt />, path: "/admin/dashboard" },
//   { name: "Products", icon: <FaBoxOpen />, path: "/admin/products" },
//   { name: "Seller Requests", icon: <FaUserAlt />, path: "/admin/seller-requests" },
//   { name: "Categories", icon: <FaListAlt />, path: "/admin/categories" },
//   { name: "Brands", icon: <FaCubes />, path: "/admin/brands" }, // New
//   { name: "Materials", icon: <FaPalette />, path: "/admin/materials" }, // New
//   { name: "Profile", icon: <FaUserShield />, path: "/admin/profile" },
//   { name: "Pending Products", icon: <FaBoxOpen />, path: "/admin/pending-products" },

// ];

// export default function AdminSidebar() {
//   return (
//     <aside className="w-64 bg-[#3a2414]/90 backdrop-blur-md text-white flex flex-col py-6 px-4 space-y-4">
//       <h2 className="text-2xl font-bold text-[#d6a77a] mb-6">Admin Panel</h2>
//       {links.map((link) => (
//         <NavLink
//           key={link.name}
//           to={link.path}
//           className={({ isActive }) =>
//             `flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-[#8b5e3c]/50 transition ${
//               isActive ? "bg-[#8b5e3c]/70 font-semibold" : ""
//             }`
//           }
//         >
//           {link.icon}
//           {link.name}
//         </NavLink>
//       ))}
//     </aside>
//   );
// }



// import React from "react";
// import { NavLink } from "react-router-dom";
// import {
//   FaTachometerAlt,
//   FaBoxOpen,
//   FaUserShield,
//   FaUserAlt,
//   FaListAlt,
//   FaPalette,
//   FaCubes,
//   FaPlusCircle, // For Add Product
// } from "react-icons/fa";

// const links = [
//   { name: "Dashboard", icon: <FaTachometerAlt />, path: "/admin/dashboard" },
//   { name: "Products", icon: <FaBoxOpen />, path: "/admin/products" },
//   { name: "Add Product", icon: <FaPlusCircle />, path: "/admin/add-product" }, // New
//   { name: "Seller Requests", icon: <FaUserAlt />, path: "/admin/seller-requests" },
//   { name: "Categories", icon: <FaListAlt />, path: "/admin/categories" },
//   { name: "Brands", icon: <FaCubes />, path: "/admin/brands" },
//   { name: "Materials", icon: <FaPalette />, path: "/admin/materials" },
//   { name: "Profile", icon: <FaUserShield />, path: "/admin/profile" },
//   { name: "Pending Products", icon: <FaBoxOpen />, path: "/admin/pending-products" },
// ];

// export default function AdminSidebar() {
//   return (
//     <aside className="w-64 bg-[#3a2414]/90 backdrop-blur-md text-white flex flex-col py-6 px-4 space-y-4">
//       <h2 className="text-2xl font-bold text-[#d6a77a] mb-6">Admin Panel</h2>
//       {links.map((link) => (
//         <NavLink
//           key={link.name}
//           to={link.path}
//           className={({ isActive }) =>
//             `flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-[#8b5e3c]/50 transition ${
//               isActive ? "bg-[#8b5e3c]/70 font-semibold" : ""
//             }`
//           }
//         >
//           {link.icon}
//           {link.name}
//         </NavLink>
//       ))}
//     </aside>
//   );
// }




// import React from "react";
// import { NavLink } from "react-router-dom";
// import {
//   FaTachometerAlt,
//   FaBoxOpen,
//   FaUserShield,
//   FaListAlt,
//   FaPalette,
//   FaCubes,
//   FaPlusCircle,
//   FaClock,
// } from "react-icons/fa";

// const links = [
//   { name: "Dashboard", icon: <FaTachometerAlt />, path: "/admin/dashboard" },

//   { name: "Products", icon: <FaBoxOpen />, path: "/admin/products" },

//   { name: "Add Product", icon: <FaPlusCircle />, path: "/admin/add-product" },

//   // ✅ Seller Requests = Pending Products
//   {
//     name: "Pending Products",
//     icon: <FaClock />,
//     path: "/admin/pending-products",
//   },

//   { name: "Categories", icon: <FaListAlt />, path: "/admin/categories" },

//   { name: "Brands", icon: <FaCubes />, path: "/admin/brands" },

//   { name: "Materials", icon: <FaPalette />, path: "/admin/materials" },

//   { name: "Profile", icon: <FaUserShield />, path: "/admin/profile" },
// ];

// export default function AdminSidebar() {
//   return (
//     <aside className="w-64 bg-[#3a2414]/90 backdrop-blur-md text-white flex flex-col py-6 px-4 space-y-4">
//       <h2 className="text-2xl font-bold text-[#d6a77a] mb-6">
//         Admin Panel
//       </h2>

//       {links.map((link) => (
//         <NavLink
//           key={link.name}
//           to={link.path}
//           className={({ isActive }) =>
//             `flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
//               isActive
//                 ? "bg-[#8b5e3c]/70 font-semibold"
//                 : "hover:bg-[#8b5e3c]/50"
//             }`
//           }
//         >
//           {link.icon}
//           <span>{link.name}</span>
//         </NavLink>
//       ))}
//     </aside>
//   );
// }



//new
import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FaTachometerAlt,
  FaBoxOpen,
  FaUserShield,
  FaListAlt,
  FaPalette,
  FaCubes,
  FaPlusCircle,
  FaClock,
} from "react-icons/fa";

const links = [
  { name: "Dashboard", icon: <FaTachometerAlt />, path: "/admin/dashboard" },
  { name: "Products", icon: <FaBoxOpen />, path: "/admin/products" },
  { name: "Add Product", icon: <FaPlusCircle />, path: "/admin/add-product" },
  { name: "Pending Products", icon: <FaClock />, path: "/admin/pending-products" },
  { name: "Categories", icon: <FaListAlt />, path: "/admin/add-category" }, // open form
  { name: "Brands", icon: <FaCubes />, path: "/admin/add-brand" }, // open form
  { name: "Materials", icon: <FaPalette />, path: "/admin/materials" },
  { name: "Profile", icon: <FaUserShield />, path: "/admin/profile" },
];

export default function AdminSidebar() {
  const navigate = useNavigate();

  return (
    <aside className="w-64 bg-[#3a2414]/90 backdrop-blur-md text-white flex flex-col py-6 px-4 space-y-4">
      <h2 className="text-2xl font-bold text-[#d6a77a] mb-6">Admin Panel</h2>

      {links.map((link) => (
        <button
          key={link.name}
          onClick={() => navigate(link.path)}
          className="flex items-center gap-3 px-4 py-3 rounded-lg transition-all hover:bg-[#8b5e3c]/50"
        >
          {link.icon}
          <span>{link.name}</span>
        </button>
      ))}
    </aside>
  );
}
