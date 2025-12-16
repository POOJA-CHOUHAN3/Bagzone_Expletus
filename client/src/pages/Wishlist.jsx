// import React from 'react';
// import { useWishlist } from '../WishlistContext';

// const Wishlist = () => {
//   const { wishlist, removeFromWishlist } = useWishlist();

//   return (
//     <div className="max-w-6xl mx-auto py-10 px-4">
//       <h2 className="text-3xl font-bold text-center text-[#672511] mb-8">My Wishlist</h2>

//       {wishlist.length === 0 ? (
//         <p className="text-center text-gray-500">Your wishlist is empty.</p>
//       ) : (
//         <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
//           {wishlist.map((product) => (
//             <div key={product.id} className="bg-white rounded shadow hover:shadow-md transition">
//               <img src={product.image} alt={product.name} className="w-full h-36 object-cover rounded-t" />
//               <div className="p-3">
//                 <h3 className="text-sm font-semibold text-gray-800">{product.name}</h3>
//                 <p className="text-xs text-pink-600 font-medium">{product.price}</p>
//                 <button
//                   onClick={() => removeFromWishlist(product.id)}
//                   className="mt-2 w-full text-xs bg-red-100 text-red-600 py-1.5 rounded hover:bg-red-200 transition"
//                 >
//                   Remove from Wishlist
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default Wishlist;

import React from 'react';
import { useWishlist } from '../WishlistContext';

const Wishlist = () => {
  const { wishlist, removeFromWishlist } = useWishlist();

  return (
    <div className="max-w-6xl mx-auto py-10 px-4">
      <h2 className="text-3xl font-bold text-center text-[#672511] mb-8">My Wishlist</h2>

      {wishlist.length === 0 ? (
        <p className="text-center text-gray-500">Your wishlist is empty.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {wishlist.map((product) => (
            <div key={product._id || product.id} className="bg-white rounded shadow hover:shadow-md transition">
              
              <img
                src={product.images?.[0] || product.image}
                alt={product.name}
                className="w-full h-36 object-cover rounded-t"
              />

              <div className="p-3">
                <h3 className="text-sm font-semibold text-gray-800">{product.name}</h3>
                <p className="text-xs text-pink-600 font-medium">₹{product.price}</p>

                <button
                  onClick={() => removeFromWishlist(product._id || product.id)}
                  className="mt-2 w-full text-xs bg-red-100 text-red-600 py-1.5 rounded hover:bg-red-200 transition"
                >
                  Remove from Wishlist
                </button>
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
