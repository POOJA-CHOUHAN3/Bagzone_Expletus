// import React from "react";

// export default function AdminNavbar() {
//   return (
//     <nav className="bg-[#8b5e3c] flex items-center justify-between px-6 py-4 shadow-md">
//       <h1 className="text-white font-bold text-xl">Admin Panel</h1>
//       <div className="flex items-center gap-4">
//         <button className="bg-[#d6a77a] text-[#3a2414] font-semibold px-4 py-2 rounded hover:bg-[#c59e70] transition">
//           Logout
//         </button>
//       </div>
//     </nav>
//   );
// }

import React from "react";
import { FaBars } from "react-icons/fa";

export default function AdminNavbar({ sidebarOpen, setSidebarOpen }) {
  return (
    <nav className="bg-[#8b5e3c] flex items-center justify-between px-6 py-4 shadow-md">
      <div className="flex items-center gap-4">
        {/* Hamburger */}
        <button
          className="lg:hidden text-white text-xl"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          <FaBars />
        </button>
        <h1 className="text-white font-bold text-xl">Admin Panel</h1>
      </div>

      <div className="flex items-center gap-4">
        <button className="bg-[#d6a77a] text-[#3a2414] font-semibold px-4 py-2 rounded hover:bg-[#c59e70] transition">
          Logout
        </button>
      </div>
    </nav>
  );
}
