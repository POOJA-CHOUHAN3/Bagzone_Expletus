// src/pages/Products.js
import React, { useContext } from 'react';
import { SearchContext } from '../SearchContext';
import combo from '../assets/Product_Images/combo.jpg';
import girl from '../assets/Product_Images/girl.jpg';
import LeatherHandbag from '../assets/Product_Images/LeatherHandbag.jpg';
import officebag from '../assets/Product_Images/officebag.jpg';
import { WishlistContext } from '../WishlistContext';

const allProducts = [
  { id: 1, name: 'Classic Leather Tote', price: '₹2,499', image: combo },
  { id: 2, name: 'Urban Sling Bag', price: '₹1,799', image: girl },
  { id: 3, name: 'Premium Handbag', price: '₹3,199', image: LeatherHandbag },
  { id: 4, name: 'Executive Office Bag', price: '₹2,899', image: officebag },
];

const Products = () => {
  const { searchText } = useContext(SearchContext);
  const { addToWishlist, removeFromWishlist, isInWishlist } = useContext(WishlistContext);

  const filteredProducts =
    searchText.length >= 2
      ? allProducts.filter((product) =>
          product.name.toLowerCase().includes(searchText.toLowerCase())
        )
      : allProducts;

  return (
    <div className="max-w-7xl mx-auto py-12 px-4">
      <h2 className="text-3xl font-bold text-center text-[#6d4c41] mb-8">
        {searchText.length >= 2
          ? `Search results for "${searchText}"`
          : '👜 BagZon Latest Collection'}
      </h2>

      {filteredProducts.length === 0 ? (
        <p className="text-center text-gray-500">No bags found.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-[#d9d0c8] rounded-2xl shadow-sm hover:shadow-lg border border-[#121211] transition-all duration-300 overflow-hidden"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4 text-center">
                <h3 className="text-base font-semibold text-[#4e342e] truncate">
                  {product.name}
                </h3>
                <p className="text-sm text-[#8d6e63] font-medium mt-1">{product.price}</p>

                <button className="mt-3 w-full text-sm bg-[#8d6e63] text-white py-2 rounded-xl hover:bg-[#6d4c41] transition duration-200">
                  🛒 Add to Cart
                </button>

                <button
                  onClick={() =>
                    isInWishlist(product.id)
                      ? removeFromWishlist(product.id)
                      : addToWishlist(product)
                  }
                  className={`mt-2 w-full text-sm border rounded-xl py-2 transition ${
                    isInWishlist(product.id)
                      ? 'bg-red-100 text-red-600 border-red-300'
                      : 'bg-white text-[#5d4037] border-[#d7ccc8] hover:bg-[#fbe9e7]'
                  }`}
                >
                  {isInWishlist(product.id) ? '❤️ Remove from Wishlist' : '♡ Add to Wishlist'}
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
