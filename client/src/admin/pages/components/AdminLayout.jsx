// import React from "react";
// import { Outlet } from "react-router-dom";
// import AdminSidebar from "../components/AdminSidebar";

// export default function AdminLayout() {
//   return (
//     <div className="flex min-h-screen bg-[#f7f3ef]">
      
//       {/* Sidebar */}
//       <AdminSidebar />

//       {/* Main Content */}
//       <div className="flex-1 p-6">
        
//         {/* Top Header */}
//         <header className="bg-white shadow p-4 rounded-lg mb-4">
//           <h1 className="text-xl font-semibold text-[#3a2414]">
//             Admin Control Panel
//           </h1>
//         </header>

//         {/* Page Content */}
//         <div className="bg-white shadow p-6 rounded-lg min-h-[70vh]">
//           <Outlet />
//         </div>
//       </div>

//     </div>
//   );
// }

// import { Outlet } from "react-router-dom";
// import Sidebar from "./AdminSidebar";

// const AdminLayout = () => {
//   return (
//     <div className="flex bg-gray-100 min-h-screen">

//       {/* Sidebar */}
//       <Sidebar />

//       {/* Page content */}
//       <div className="flex-1 p-6">
//         <Outlet />
//       </div>

//     </div>
//   );
// };

//export default AdminLayout;
// import React from "react";
// import { Outlet } from "react-router-dom";
// import AdminSidebar from "./AdminSidebar";

// export default function AdminLayout() {
//   return (
//     <div className="flex min-h-screen">
//       <AdminSidebar />   {/* Only one sidebar */}
//       <div className="flex-grow p-6">
//         <Outlet />        {/* AdminDashboard, AdminProducts, etc will render here */}
//       </div>
//     </div>
//   );
// }
import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";
import AdminNavbar from "./AdminNavbar";

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-gradient-to-br from-[#5c3b20] to-[#3a2414] text-white">
      
      {/* Sidebar */}
      <AdminSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Navbar */}
        <AdminNavbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

        {/* Content Area */}
        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

