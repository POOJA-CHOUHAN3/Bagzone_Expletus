// import React, { useContext, useState } from "react";
// import { Link, useNavigate, useLocation } from "react-router-dom";
// import Cookies from "js-cookie";
// import logo from "../assets/logo.jpg";
// import { SearchContext } from "../SearchContext";
// import { WishlistContext } from "../WishlistContext";
// //import { ChevronDownIcon } from "@heroicons/react/24/outline";

// const HeaderNavbar = () => {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const { searchText, setSearchText } = useContext(SearchContext);
//   const { wishlist } = useContext(WishlistContext);

//   const [showSuggestions, setShowSuggestions] = useState(false);
//   const [showCustomerMenu, setShowCustomerMenu] = useState(false);
//   const [showSellerMenu, setShowSellerMenu] = useState(false);

//   // TOKEN CHECK
//   const customerToken = Cookies.get("customerToken");
//   const sellerToken = Cookies.get("sellerToken");

//   // LOGOUT
//   const handleCustomerLogout = () => {
//     Cookies.remove("customerToken");
//     navigate("/login");
//   };

//   const handleSellerLogout = () => {
//     Cookies.remove("sellerToken");
//     navigate("/seller/login");
//   };

//   const productNames = ["Leather Tote Bag", "Crossbody Bag", "Backpack", "Clutch Purse"];

//   const filteredSuggestions =
//     searchText.length >= 2
//       ? productNames.filter((name) =>
//           name.toLowerCase().includes(searchText.toLowerCase())
//         )
//       : [];

//   const navLinkClass = (path) =>
//     `px-3 py-2 rounded-md text-sm font-medium transition ${
//       location.pathname === path
//         ? "bg-white text-amber-800 shadow"
//         : "text-white hover:bg-white hover:bg-opacity-20"
//     }`;

//   return (
//     <header className="bg-[#532c02] text-white shadow-md sticky top-0 z-50">
//       <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 px-4 py-3">

//         {/* LOGO */}
//         <div className="flex items-center space-x-2 cursor-pointer" onClick={() => navigate("/")}>
//           <img src={logo} alt="BagZon" className="w-10 h-10 rounded-full border-2 border-[#8d6e63]" />
//           <h1 className="text-xl font-bold tracking-wide text-white">BagZon</h1>
//         </div>

//         {/* SEARCH */}
//         <div className="relative min-w-[250px]">
//           <input
//             type="text"
//             placeholder="Search bags..."
//             value={searchText}
//             onChange={(e) => {
//               setSearchText(e.target.value);
//               setShowSuggestions(true);
//             }}
//             onFocus={() => setShowSuggestions(true)}
//             onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
//             className="w-full px-4 py-2 rounded-md text-black focus:outline-none focus:ring-2 focus:ring-yellow-600"
//           />

//           {showSuggestions && filteredSuggestions.length > 0 && (
//             <ul className="absolute left-0 w-full bg-white border border-gray-200 rounded-md mt-1 shadow z-20">
//               {filteredSuggestions.map((item, index) => (
//                 <li
//                   key={index}
//                   className="px-3 py-2 text-sm hover:bg-gray-100 cursor-pointer"
//                   onClick={() => {
//                     setSearchText(item);
//                     navigate("/products");
//                     setShowSuggestions(false);
//                   }}>
//                   {item}
//                 </li>
//               ))}
//             </ul>
//           )}
//         </div>

//         {/* NAVIGATION */}
//         <nav className="flex items-center space-x-4">
//           <Link to="/" className={navLinkClass("/")}>Home</Link>
//           <Link to="/products" className={navLinkClass("/products")}>Products</Link>
//           <Link to="/wishlist" className={navLinkClass("/wishlist")}>
//             Wishlist({wishlist.length})
//           </Link>

//           {/* CUSTOMER DROPDOWN */}
//           {customerToken ? (
//             <div className="relative">
//               <button
//   onClick={() => setShowCustomerMenu(!showCustomerMenu)}
//   className="flex items-center bg-white text-amber-800 px-3 py-2 rounded-md shadow hover:bg-gray-100"
// >
//   <span>User</span>
// </button>

//               {showCustomerMenu && (
//                 <div className="absolute right-0 mt-2 w-40 bg-white text-black rounded-md shadow-lg py-2 z-50">
//                   <Link
//                     to="/profile"
//                     className="block px-4 py-2 hover:bg-gray-100"
//                   >
//                     Profile
//                   </Link>
//                   <Link
//                     to="/orders"
//                     className="block px-4 py-2 hover:bg-gray-100"
//                   >
//                     Orders
//                   </Link>
//                   <button
//                     onClick={handleCustomerLogout}
//                     className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600"
//                   >
//                     Logout
//                   </button>
//                 </div>
//               )}
//             </div>
//           ) : (
//             <>
//               <Link to="/login" className={navLinkClass("/login")}>Login</Link>
//               <Link to="/signup" className={navLinkClass("/signup")}>Signup</Link>
//             </>
//           )}

//           {/* SELLER DROPDOWN */}
//           {sellerToken ? (
//             <div className="relative">
//               <button
//                 onClick={() => setShowSellerMenu(!showSellerMenu)}
//                 className="flex items-center space-x-1 bg-amber-600 px-3 py-2 rounded-md shadow hover:bg-amber-700"
//               >
//                 <span>Seller</span>
//                 {/* <ChevronDownIcon className="w-4 h-4" /> */}
//               </button>

//               {showSellerMenu && (
//                 <div className="absolute right-0 mt-2 w-44 bg-white text-black rounded-md shadow-lg py-2 z-50">
//                   <Link
//                     to="/seller/dashboard"
//                     className="block px-4 py-2 hover:bg-gray-100"
//                   >
//                     Dashboard
//                   </Link>
//                   <Link
//                     to="/seller/products"
//                     className="block px-4 py-2 hover:bg-gray-100"
//                   >
//                     My Products
//                   </Link>
//                   <button
//                     onClick={handleSellerLogout}
//                     className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600"
//                   >
//                     Logout
//                   </button>
//                 </div>
//               )}
//             </div>
//           ) : (
//             <>
//               <Link to="/seller/register" className={navLinkClass("/seller/register")}>
//                 Become a Seller
//               </Link>
//               <Link to="/seller/login" className={navLinkClass("/seller/login")}>
//                 Seller Login
//               </Link>
//             </>
//           )}

//           <Link to="/admin" className={navLinkClass("/admin")}>Admin</Link>
//         </nav>

//         {/* CONTACT */}
//         <button
//           onClick={() => navigate("/contact")}
//           className="bg-[#ba6a4c] px-2 py-2 rounded-lg font-medium hover:bg-[#6d4c41] transition">
//           Contact Us
//         </button>
//       </div>
//     </header>
//   );
// };

// export default HeaderNavbar;


// import React, { useContext, useState } from "react";
// import { Link, useNavigate, useLocation } from "react-router-dom";
// import logo from "../assets/logo.jpg";
// import { SearchContext } from "../SearchContext";
// import { WishlistContext } from "../WishlistContext";

// const HeaderNavbar = () => {
// const navigate = useNavigate();
// const location = useLocation();
// const { searchText, setSearchText } = useContext(SearchContext);
// const { wishlist } = useContext(WishlistContext);
// const [showSuggestions, setShowSuggestions] = useState(false);

// const productNames = [
// "Leather Tote Bag",
// "Crossbody Bag",
// "Backpack",
// "Clutch Purse",
// ];

// const filteredSuggestions =
// searchText.length >= 2
// ? productNames.filter((name) =>
// name.toLowerCase().includes(searchText.toLowerCase())
// )
// : [];

// const navLinkClass = (path) =>
// `px-3 py-2 rounded-md text-sm font-medium transition ${
//       location.pathname === path
//         ? "bg-white text-amber-800 shadow"
//         : "text-white hover:bg-white hover:bg-opacity-20"
//     }`;

// return ( <header className="bg-[#532c02] text-white shadow-md sticky top-0 z-50"> <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 px-4 py-3">


//     {/* LOGO */}
//     <div className="flex items-center space-x-2 cursor-pointer" onClick={() => navigate("/")}>
//       <img
//         src={logo}
//         alt="BagZon"
//         className="w-10 h-10 rounded-full border-2 border-[#8d6e63]"
//       />
//       <h1 className="text-xl font-bold tracking-wide text-white">BagZon</h1>
//     </div>

//     {/* SEARCH BAR */}
//     <div className="relative w-1 min-w-[250px]">
//       <input
//         type="text"
//         placeholder="Search bags..."
//         value={searchText}
//         onChange={(e) =>{
//           setSearchText(e.target.value);
//           setShowSuggestions(true);
//         }}
//         onFocus={() => setShowSuggestions(true)}
//         onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
//         className="w-full px-4 py-2 rounded-md text-black focus:outline-none focus:ring-2 focus:ring-yellow-600"
//       />
//       {showSuggestions && filteredSuggestions.length > 0 && (
//         <ul className="absolute left-0 w-full bg-white border border-gray-200 rounded-md mt-1 shadow z-20">
//           {filteredSuggestions.map((item, index) => (
//             <li
//               key={index}
//               className="px-3 py-2 text-sm hover:bg-gray-100 cursor-pointer"
//               onClick={() => {
//                 setSearchText(item);
//                 navigate("/products");
//                 setShowSuggestions(false);
//               }}
//             >
//               {item}
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>

//     {/* NAV LINKS */}
//     <nav className="flex items-center space-x-4">
//       <Link to="/" className={navLinkClass("/")}>Home</Link>
//       <Link to="/products" className={navLinkClass("/products")}>Products</Link>
//       <Link to="/wishlist" className={navLinkClass("/wishlist")}>
//         Wishlist({wishlist.length})
//       </Link>
//       <Link to="/login" className={navLinkClass("/login")}>Login</Link>
//       <Link to="/signup" className={navLinkClass("/signup")}>Signup</Link>

//       {/* Seller Links */}
//       <Link to="/seller/register" className={navLinkClass("/seller/register")}>Become a Seller</Link>
//       <Link to="/seller/login" className={navLinkClass("/seller/login")}>Seller Login</Link>

//       <Link to="/admin" className={navLinkClass("/admin")}>Admin</Link>
//     </nav>

//     {/* CONTACT BUTTON */}
//     <button
//       onClick={() => navigate("/contact")}
//       className="bg-[#ba6a4c] px-2 py-2 rounded-lg font-medium hover:bg-[#6d4c41] transition"
//     >
//       Contact Us
//     </button>
//   </div>
// </header>

// );
// };

// export default HeaderNavbar;


import React, { useContext, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import logo from "../assets/logo.jpg";
import { SearchContext } from "../SearchContext";
import { WishlistContext } from "../WishlistContext";

const HeaderNavbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { searchText, setSearchText } = useContext(SearchContext);
  const { wishlist } = useContext(WishlistContext);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const productNames = [
    "Leather Tote Bag",
    "Crossbody Bag",
    "Backpack",
    "Clutch Purse",
  ];

  const filteredSuggestions =
    searchText.length >= 2
      ? productNames.filter((name) =>
          name.toLowerCase().includes(searchText.toLowerCase())
        )
      : [];

  const navLinkClass = (path) =>
    `px-3 py-2 rounded-md text-sm font-medium transition ${
      location.pathname === path
        ? "bg-white text-amber-800 shadow"
        : "text-white hover:bg-white hover:bg-opacity-20"
    }`;

  return (
    <header className="bg-[#532c02] text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 px-4 py-3">

        {/* LOGO */}
        <div
          className="flex items-center space-x-2 cursor-pointer"
          onClick={() => navigate("/")}
        >
          <img
            src={logo}
            alt="BagZon"
            className="w-10 h-10 rounded-full border-2 border-[#8d6e63]"
          />
          <h1 className="text-xl font-bold tracking-wide text-white">BagZon</h1>
        </div>

        {/* SEARCH BAR */}
        <div className="relative w-1 min-w-[250px]">
          <input
            type="text"
            placeholder="Search bags..."
            value={searchText}
            onChange={(e) => {
              setSearchText(e.target.value);
              setShowSuggestions(true);
            }}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
            className="w-full px-4 py-2 rounded-md text-black focus:outline-none focus:ring-2 focus:ring-yellow-600"
          />
          {showSuggestions && filteredSuggestions.length > 0 && (
            <ul className="absolute left-0 w-full bg-white border border-gray-200 rounded-md mt-1 shadow z-20">
              {filteredSuggestions.map((item, index) => (
                <li
                  key={index}
                  className="px-3 py-2 text-sm hover:bg-gray-100 cursor-pointer"
                  onClick={() => {
                    setSearchText(item);
                    navigate("/products");
                    setShowSuggestions(false);
                  }}
                >
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* NAV LINKS */}
        <nav className="flex items-center space-x-4">
          <Link to="/" className={navLinkClass("/")}>Home</Link>
          <Link to="/products" className={navLinkClass("/products")}>Products</Link>
          <Link to="/wishlist" className={navLinkClass("/wishlist")}>
            Wishlist({wishlist.length})
          </Link>
          <Link to="/login" className={navLinkClass("/login")}>Login</Link>
          <Link to="/signup" className={navLinkClass("/signup")}>Signup</Link>

          {/* Seller Links */}
          <Link to="/seller/register" className={navLinkClass("/seller/register")}>Become a Seller</Link>
          <Link to="/seller/login" className={navLinkClass("/seller/login")}>Seller Login</Link>

          {/* Admin Link -> Directly to Admin Register */}
          <Link to="/admin/register" className={navLinkClass("/admin/register")}>Admin</Link>
        </nav>

        {/* CONTACT BUTTON */}
        <button
          onClick={() => navigate("/contact")}
          className="bg-[#ba6a4c] px-2 py-2 rounded-lg font-medium hover:bg-[#6d4c41] transition"
        >
          Contact Us
        </button>
      </div>
    </header>
  );
};

export default HeaderNavbar;
