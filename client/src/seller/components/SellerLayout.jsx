// // src/components/SellerLayout.jsx
// import React, { useEffect } from "react";
// import { useNavigate, Outlet } from "react-router-dom";
// import Cookies from "js-cookie";
// import SellerSidebar from "../components/SellerSidebar";

// export default function SellerLayout() {
//   const navigate = useNavigate();
//   const token = Cookies.get("sellerToken");

//   // Protect seller routes
//   useEffect(() => {
//     if (!token) {
//       navigate("/seller/login");
//     }
//   }, [token, navigate]);

//   return (
//     <div className="flex bg-[#FAF5EE] min-h-screen">
//       {/* Sidebar */}
//       <SellerSidebar />

//       {/* Page Content */}
//       <section className="flex-grow p-6">
//         <Outlet />
//       </section>
//     </div>
//   );
// }

// import React, { useEffect } from "react";
// import { useNavigate, Outlet } from "react-router-dom";
// import Cookies from "js-cookie";
// import SellerSidebar from "../components/SellerSidebar";

// export default function SellerLayout() {
//   const navigate = useNavigate();
//   const token = Cookies.get("sellerToken");

//   useEffect(() => {
//     if (!token) {
//       navigate("/seller/login");
//     }
//   }, [token, navigate]);

//   return (
//     <div className="flex min-h-screen bg-gradient-to-br from-[#f0f0f0] via-[#e0e0e0] to-[#dcdcdc]">

//       <SellerSidebar />

//       <section className="flex-grow p-8 bg-white/70 backdrop-blur-md shadow-inner rounded-l-3xl">
//         <Outlet />
//       </section>
//     </div>
//   );
// }
// import React, { useEffect } from "react";
// import { useNavigate, Outlet } from "react-router-dom";
// import Cookies from "js-cookie";
// import SellerSidebar from "../components/SellerSidebar";

// export default function SellerLayout() {
//   const navigate = useNavigate();
//   const token = Cookies.get("sellerToken");

//   // Route protection
//   useEffect(() => {
//     if (!token) {
//       navigate("/seller/login");
//     }
//   }, [token, navigate]);

//   return (
//     <div className="flex min-h-screen bg-gradient-to-br from-[#3e2723] via-[#5d4037] to-[#795548]">

//       {/* Sidebar */}
//       <div className="hidden md:block">
//         <SellerSidebar />
//       </div>

//       {/* Page Content */}
//       <section 
//         className="
//           flex-grow 
//           p-8 
//           overflow-y-auto 
//           bg-white/10 
//           backdrop-blur-xl 
//           shadow-2xl 
//           rounded-l-3xl 
//           animate-fadeIn
//         "
//       >
//         <Outlet />
//       </section>
//     </div>
//   );
// }

// seller/components/SellerLayout.js
// seller/components/SellerLayout.js
import React from "react";
import { Outlet } from "react-router-dom";
import SellerSidebar from "./SellerSidebar";

export default function SellerLayout() {
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#3e2723] via-[#5d4037] to-[#795548]">

      {/* Sidebar */}
      <div className="hidden md:block">
        <SellerSidebar />
      </div>

      {/* Page Content */}
      <section 
        className="
          flex-grow 
          p-8 
          overflow-y-auto 
          bg-white/10 
          backdrop-blur-xl 
          shadow-2xl 
          rounded-l-3xl 
          animate-fadeIn
        "
      >
        <Outlet /> {/* Nested pages render here */}
      </section>
    </div>
  );
}
