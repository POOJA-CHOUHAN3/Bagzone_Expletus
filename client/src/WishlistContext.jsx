// import React, { createContext, useState, useContext } from 'react';

// export const WishlistContext = createContext();

// export const WishlistProvider = ({ children }) => {
//   const [wishlist, setWishlist] = useState([]);

//   const addToWishlist = (product) => {
//     setWishlist((prev) => [...prev, product]);
//   };

//   const removeFromWishlist = (productId) => {
//     setWishlist((prev) => prev.filter((item) => item.id !== productId));
//   };

//   const isInWishlist = (productId) => {
//     return wishlist.some((item) => item.id === productId);
//   };

//   return (
//     <WishlistContext.Provider
//       value={{ wishlist, addToWishlist, removeFromWishlist, isInWishlist }}
//     >
//       {children}
//     </WishlistContext.Provider>
//   );
// };

// export const useWishlist = () => useContext(WishlistContext);


// import React, { createContext, useState, useContext } from 'react';

// export const WishlistContext = createContext();

// export const WishlistProvider = ({ children }) => {
//   const [wishlist, setWishlist] = useState([]);

//   const addToWishlist = (product) => {
//     const id = product._id || product.id; // FIXED

//     // Prevent duplicate entries
//     setWishlist((prev) => {
//       const exists = prev.some((item) => (item._id || item.id) === id);
//       if (exists) return prev;
//       return [...prev, product];
//     });
//   };

//   const removeFromWishlist = (productId) => {
//     setWishlist((prev) =>
//       prev.filter((item) => (item._id || item.id) !== productId) // FIXED
//     );
//   };

//   const isInWishlist = (productId) => {
//     return wishlist.some((item) => (item._id || item.id) === productId); // FIXED
//   };

//   return (
//     <WishlistContext.Provider
//       value={{ wishlist, addToWishlist, removeFromWishlist, isInWishlist }}
//     >
//       {children}
//     </WishlistContext.Provider>
//   );
// };

// export const useWishlist = () => useContext(WishlistContext);


import React, { createContext, useState, useContext, useEffect } from "react";

export const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState([]);

  // Load saved wishlist from localStorage on first render
  useEffect(() => {
    const savedWishlist = localStorage.getItem("wishlist");
    if (savedWishlist) {
      setWishlist(JSON.parse(savedWishlist));
    }
  }, []);

  // Save wishlist to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const addToWishlist = (product) => {
    const id = product._id || product.id;

    setWishlist((prev) => {
      const exists = prev.some((item) => (item._id || item.id) === id);
      if (exists) return prev;
      return [...prev, product];
    });
  };

  const removeFromWishlist = (productId) => {
    setWishlist((prev) =>
      prev.filter((item) => (item._id || item.id) !== productId)
    );
  };

  const isInWishlist = (productId) => {
    return wishlist.some((item) => (item._id || item.id) === productId);
  };

  return (
    <WishlistContext.Provider
      value={{ wishlist, addToWishlist, removeFromWishlist, isInWishlist }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);
