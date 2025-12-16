// // src/pages/Products.js
// import React, { useContext } from 'react';
// import { SearchContext } from '../SearchContext';
// import combo from '../assets/Product_Images/combo.jpg';
// import girl from '../assets/Product_Images/girl.jpg';
// import LeatherHandbag from '../assets/Product_Images/LeatherHandbag.jpg';
// import officebag from '../assets/Product_Images/officebag.jpg';
// import CockatooTrek from '../assets/Product_Images/CockatooTrek.jpg';
// import ComboTrolley from '../assets/Product_Images/ComboTrolley.jpg';
// import FasionBag from '../assets/Product_Images/FasionBag.jpg';
// import girlTrolley from '../assets/Product_Images/girlTrolley.jpg';
// import KidsTravelBag from '../assets/Product_Images/KidsTravelBag.jpg';
// import LatestBag from '../assets/Product_Images/LatestBag.jpg';
// import LeatherCombobag from '../assets/Product_Images/LeatherCombobag.jpg';
// import RecyclableBag from '../assets/Product_Images/RecyclableBag.jpg';
// import Storite from '../assets/Product_Images/Storite.jpg';
// import TiffinBag from '../assets/Product_Images/TiffinBag.jpg';
// import ToteBag from '../assets/Product_Images/ToteBag.jpg';
// import Trending from '../assets/Product_Images/Trending.jpg';
// import Trolley from '../assets/Product_Images/Trolley.jpg';
// import WolesaleCorkBag from '../assets/Product_Images/WolesaleCorkBag.jpg';
// import LeatherSafari from '../assets/Product_Images/LeatherSafari.jpg';
// import schoolSafari from '../assets/Product_Images/schoolSafari.jpg';
// import BounderElite from '../assets/Product_Images/BounderElite.jpg';
// import girlschool from '../assets/Product_Images/girlschool.jpg';
// import kidsschool from '../assets/Product_Images/kidsschool.jpg';
// import KidsCombo from '../assets/Product_Images/KidsCombo.jpg';






// import { WishlistContext } from '../WishlistContext';

// const allProducts = [
//   { id: 1, name: 'Classic Leather Tote', price: '₹2,499', image: combo },
//   { id: 2, name: 'Urban Sling Bag', price: '₹1,799', image: girl },
//   { id: 3, name: 'Premium Handbag', price: '₹3,199', image: LeatherHandbag },
//   { id: 4, name: 'Executive Office Bag', price: '₹2399', image: officebag },
//   { id: 5, name: 'Cover Bag', price: '₹599', image: CockatooTrek },
//   { id: 6, name: 'Combo Trolley Bags', price: '₹2599', image: ComboTrolley },
//   { id: 7, name: 'Latest fasion Bag', price: '₹1299', image: FasionBag },
//   { id: 8, name: 'Girl Trolley Bags', price: '₹2199', image: girlTrolley },
//   { id: 9, name: 'Kids Travel Bag', price: '₹600', image: KidsTravelBag },
//   { id: 10, name: 'Latest Bag', price: '₹399', image: LatestBag },
//   { id: 11, name: 'Leather Combo Bag', price: '₹1000', image: LeatherCombobag },
//   { id: 12, name: 'Recycl able Bag', price: '₹2299', image: RecyclableBag },
//   { id: 13, name: 'Storite Bag', price: '₹2099', image: Storite },
//   { id: 14, name: 'Tiffin Bag', price: '₹2199', image: TiffinBag },
//   { id: 15, name: 'Tote  Bag', price: '₹3299', image: ToteBag },
//   { id: 16, name: 'Trending Bag', price: '₹1299', image: Trending },
//   { id: 17, name: 'Trolley Bag', price: '₹2299', image: Trolley },
//   { id: 18, name: 'Wolesale Cork Bag', price: '₹299', image: WolesaleCorkBag },
//   { id: 19, name: 'Leather Safari School Bag', price: '₹499', image: LeatherSafari },
//   { id: 20, name: 'Latest Safari School Bag', price: '₹299', image: schoolSafari },
//   { id: 21, name: 'Bounder Elite School Bag', price: '₹299', image: BounderElite },
//   { id: 22, name: 'Girls School Bag', price: '₹299', image: girlschool },
//   { id: 23, name: 'Kids School Bag', price: '₹299', image: kidsschool },
//   { id: 24, name: 'Kids Combo School Bag', price: '₹299', image: KidsCombo },


// ];

// const Products = () => {
//   const { searchText } = useContext(SearchContext);
//   const { addToWishlist, removeFromWishlist, isInWishlist } = useContext(WishlistContext);

//   const filteredProducts =
//     searchText.length >= 2
//       ? allProducts.filter((product) =>
//           product.name.toLowerCase().includes(searchText.toLowerCase())
//         )
//       : allProducts;

//   return (
//     <div className="max-w-7xl mx-auto py-12 px-4">
//       <h2 className="text-3xl font-bold text-center text-[#6d4c41] mb-8">
//         {searchText.length >= 2
//           ? `Search results for "${searchText}"`
//           : '👜 BagZon Latest Collection'}
//       </h2>

//       {filteredProducts.length === 0 ? (
//         <p className="text-center text-gray-500">No bags found.</p>
//       ) : (
//         <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
//           {filteredProducts.map((product) => (
//             <div
//               key={product.id}
//               className="bg-[#d9d0c8] rounded-2xl shadow-sm hover:shadow-lg border border-[#121211] transition-all duration-300 overflow-hidden"
//             >
//               <img
//                 src={product.image}
//                 alt={product.name}
//                 className="w-full h-48 object-cover"
//               />
//               <div className="p-4 text-center">
//                 <h3 className="text-base font-semibold text-[#4e342e] truncate">
//                   {product.name}
//                 </h3>
//                 <p className="text-sm text-[#0c0c0c] font-medium mt-1">{product.price}</p>

//                 <button className="mt-3 w-full text-sm bg-[#8d6e63] text-white py-2 rounded-xl hover:bg-[#6d4c41] transition duration-200">
//                   🛒 Add to Cart
//                 </button>

//                 <button
//                   onClick={() =>
//                     isInWishlist(product.id)
//                       ? removeFromWishlist(product.id)
//                       : addToWishlist(product)
//                   }
//                   className={`mt-2 w-full text-sm border rounded-xl py-2 transition ${
//                     isInWishlist(product.id)
//                       ? 'bg-red-100 text-red-600 border-red-300'
//                       : 'bg-white text-[#5d4037] border-[#d7ccc8] hover:bg-[#fbe9e7]'
//                   }`}
//                 >
//                   {isInWishlist(product.id) ? '❤️ Remove from Wishlist' : '♡ Add to Wishlist'}
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// // export default Products;
// import React, { useContext, useEffect, useState } from 'react';
// import axios from "axios";
// import { SearchContext } from '../SearchContext';
// import { WishlistContext } from '../WishlistContext';

// const Products = () => {
//   const { searchText } = useContext(SearchContext);
//   const { addToWishlist, removeFromWishlist, isInWishlist } = useContext(WishlistContext);

//   const [products, setProducts] = useState([]);

//   // Fetch seller-added products from backend
//   useEffect(() => {
//     axios.get("http://localhost:5000/seller/products")
//       .then(res => setProducts(res.data))
//       .catch(err => console.error("Error loading products:", err));
//   }, []);

//   const filteredProducts =
//     searchText.length >= 2
//       ? products.filter((p) =>
//           p.name.toLowerCase().includes(searchText.toLowerCase())
//         )
//       : products;

//   return (
//     <div className="max-w-7xl mx-auto py-12 px-4">
//       <h2 className="text-3xl font-bold text-center text-[#6d4c41] mb-8">
//         {searchText.length >= 2
//           ? `Search results for "${searchText}"`
//           : '👜 BagZon Latest Collection'}
//       </h2>

//       {filteredProducts.length === 0 ? (
//         <p className="text-center text-gray-500">No bags found.</p>
//       ) : (
//         <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
//           {filteredProducts.map((product) => (
//             <div
//               key={product._id}
//               className="bg-[#d9d0c8] rounded-2xl shadow-sm hover:shadow-lg border border-[#121211] transition-all duration-300 overflow-hidden"
//             >
//               <img
//                 src={product.imageUrl}
//                 alt={product.name}
//                 className="w-full h-48 object-cover"
//               />
//               <div className="p-4 text-center">
//                 <h3 className="text-base font-semibold text-[#4e342e] truncate">
//                   {product.name}
//                 </h3>
//                 <p className="text-sm text-[#0c0c0c] font-medium mt-1">
//                   ₹{product.pricing?.sellingPrice}
//                 </p>

//                 <button className="mt-3 w-full text-sm bg-[#8d6e63] text-white py-2 rounded-xl hover:bg-[#6d4c41] transition duration-200">
//                   🛒 Add to Cart
//                 </button>

                // <button
                //   onClick={() =>
                //     isInWishlist(product._id)
                //       ? removeFromWishlist(product._id)
                //       : addToWishlist(product)
                //   }
                //   className={`mt-2 w-full text-sm border rounded-xl py-2 transition ${
                //     isInWishlist(product._id)
                //       ? 'bg-red-100 text-red-600 border-red-300'
                //       : 'bg-white text-[#5d4037] border-[#d7ccc8] hover:bg-[#fbe9e7]'
                //   }`}
                // >
                //   {isInWishlist(product._id)
                //     ? '❤️ Remove from Wishlist'
                //     : '♡ Add to Wishlist'}
                // </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default Products;


// // src/pages/Products.js
// import React, { useContext, useEffect, useState } from "react";
// import { SearchContext } from "../SearchContext";
// import { WishlistContext } from "../WishlistContext";
// import axios from "axios";

// const Products = () => {
//   const { searchText } = useContext(SearchContext);
//   const { addToWishlist, removeFromWishlist, isInWishlist } =
//     useContext(WishlistContext);

//   const [products, setProducts] = useState([]);

//   // Fetch ALL SELLER PRODUCTS from backend
//   useEffect(() => {
//     async function loadProducts() {
//       try {
//         const res = await axios.get(
//           "http://localhost:5000/products"
//         );
//         setProducts(res.data.products);
//       } catch (err) {
//         console.log("Error loading products:", err);
//       }
//     }
//     loadProducts();
//   }, []);

//   // Search filter
//   const filteredProducts =
//     searchText.length >= 2
//       ? products.filter((product) =>
//           product.name.toLowerCase().includes(searchText.toLowerCase())
//         )
//       : products;

//   return (
//     <div className="max-w-7xl mx-auto py-12 px-4 bg-[#f6f2ee] min-h-screen">
//       <h2 className="text-3xl font-bold text-center text-[#6d4c41] mb-8">
//         {searchText.length >= 2
//           ? `Search results for "${searchText}"`
//           : "👜 BagZon Latest Collection"}
//       </h2>

//       {filteredProducts.length === 0 ? (
//         <p className="text-center text-gray-500">No products found.</p>
//       ) : (
//         <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
//           {filteredProducts.map((product) => (
//             <div
//               key={product._id}
//               className="bg-[#d9d0c8] rounded-2xl shadow-sm hover:shadow-lg border border-[#121211] transition-all duration-300 overflow-hidden"
//             >
//               <img
//                 src={product.images?.[0] || "/placeholder.jpg"}
//                 alt={product.name}
//                 className="w-full h-48 object-cover"
//               />

//               <div className="p-4 text-center">
//                 <h3 className="text-base font-semibold text-[#4e342e] truncate">
//                   {product.name}
//                 </h3>

//                 <p className="text-sm text-[#0c0c0c] font-medium mt-1">
//                   ₹{product.price}
//                 </p>

//                 <button className="mt-3 w-full text-sm bg-[#8d6e63] text-white py-2 rounded-xl hover:bg-[#6d4c41] transition duration-200">
//                   🛒 Add to Cart
//                 </button>

//                  <button
//                   onClick={() =>
//                     isInWishlist(product._id)
//                       ? removeFromWishlist(product._id)
//                       : addToWishlist(product)
//                   }
//                   className={`mt-2 w-full text-sm border rounded-xl py-2 transition ${
//                     isInWishlist(product._id)
//                       ? 'bg-red-100 text-red-600 border-red-300'
//                       : 'bg-white text-[#5d4037] border-[#d7ccc8] hover:bg-[#fbe9e7]'
//                   }`}
//                 >
//                   {isInWishlist(product._id)
//                     ? '❤️ Remove from Wishlist'
//                     : '♡ Add to Wishlist'}
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default Products;



// src/pages/Products.js
import React, { useContext, useEffect, useState } from "react";
import { SearchContext } from "../SearchContext";
import { WishlistContext } from "../WishlistContext";
import axios from "axios";

const Products = () => {
  const { searchText } = useContext(SearchContext);
  const { addToWishlist, removeFromWishlist, isInWishlist } =
    useContext(WishlistContext);

  const [products, setProducts] = useState([]);

  // Fetch ALL PRODUCTS (ADMIN)
  useEffect(() => {
    async function loadProducts() {
      try {
        const token = localStorage.getItem("adminToken"); // or cookie
        const res = await axios.get("http://localhost:5000/admin/products", {
          headers: {
            Authorization: `Bearer ${token}`, // send token for protected route
          },
        });
        setProducts(res.data.products);
      } catch (err) {
        console.log("Error loading products:", err);
      }
    }
    loadProducts();
  }, []);

  // Search filter
  const filteredProducts =
    searchText.length >= 2
      ? products.filter((product) =>
          product.name.toLowerCase().includes(searchText.toLowerCase())
        )
      : products;

  return (
    <div className="max-w-7xl mx-auto py-12 px-4 bg-[#f6f2ee] min-h-screen">
      <h2 className="text-3xl font-bold text-center text-[#6d4c41] mb-8">
        {searchText.length >= 2
          ? `Search results for "${searchText}"`
          : "👜 BagZon Latest Collection"}
      </h2>

      {filteredProducts.length === 0 ? (
        <p className="text-center text-gray-500">No products found.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product._id}
              className="bg-[#d9d0c8] rounded-2xl shadow-sm hover:shadow-lg border border-[#121211] transition-all duration-300 overflow-hidden"
            >
              <img
                src={product.images?.[0] || "/placeholder.jpg"}
                alt={product.name}
                className="w-full h-48 object-cover"
              />

              <div className="p-4 text-center">
                <h3 className="text-base font-semibold text-[#4e342e] truncate">
                  {product.name}
                </h3>

                <p className="text-sm text-[#0c0c0c] font-medium mt-1">
                  ₹{product.price}
                </p>

                <p className="text-xs text-gray-600 mt-1">
                  Seller: {product.createdBy?.name || "Admin"}
                </p>
                <p className="text-xs text-gray-600">
                  Category: {product.category?.name || "-"} | Brand: {product.brand?.name || "-"} | Material: {product.material?.name || "-"}
                </p>

                <button className="mt-3 w-full text-sm bg-[#8d6e63] text-white py-2 rounded-xl hover:bg-[#6d4c41] transition duration-200">
                  🛒 Add to Cart
                </button>

                <button
                  onClick={() =>
                    isInWishlist(product._id)
                      ? removeFromWishlist(product._id)
                      : addToWishlist(product)
                  }
                  className={`mt-2 w-full text-sm border rounded-xl py-2 transition ${
                    isInWishlist(product._id)
                      ? 'bg-red-100 text-red-600 border-red-300'
                      : 'bg-white text-[#5d4037] border-[#d7ccc8] hover:bg-[#fbe9e7]'
                  }`}
                >
                  {isInWishlist(product._id)
                    ? '❤️ Remove from Wishlist'
                    : '♡ Add to Wishlist'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Products;
