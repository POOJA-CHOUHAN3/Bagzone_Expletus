// src/components/Navbar.js
import React, { useContext, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { SearchContext } from '../SearchContext';
import { WishlistContext } from '../WishlistContext';

const productNames = [
  'Leather Tote Bag',
  'Crossbody Bag',
  'Backpack',
  'Clutch Purse',
];

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { searchText, setSearchText } = useContext(SearchContext);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const { wishlist } = useContext(WishlistContext);

  const filteredSuggestions =
    searchText.length >= 2
      ? productNames.filter((name) =>
          name.toLowerCase().includes(searchText.toLowerCase())
        )
      : [];

  const navLinkClass = (path) =>
    `px-4 py-2 rounded-md text-sm font-medium transition-all ${
      location.pathname === path
        ? 'bg-white text-amber-800 shadow'
        : 'text-white hover:bg-white hover:text-amber-800'
    }`;

  const handleChange = (e) => {
    setSearchText(e.target.value);
    setShowSuggestions(true);
  };

  const handleSuggestionClick = (suggestion) => {
    setSearchText(suggestion);
    navigate('/products');
    setShowSuggestions(false);
  };

  return (
    <nav className="bg-gradient-to-r from-amber-700 via-yellow-800 to-amber-900 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap justify-between items-center gap-4">
        <h1 className="text-2xl font-extrabold text-white tracking-wider">
          BagZon
        </h1>

        {/* ✅ Unified Search Input */}
        <div className="relative w-full max-w-md">
          <input
            type="text"
            placeholder="Search bags..."
            value={searchText}
            onChange={handleChange}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 150)} // Prevent immediate close on click
            className="w-full px-4 py-2 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-amber-700"
          />
          {/* Suggestions Dropdown */}
          {showSuggestions && filteredSuggestions.length > 0 && (
            <ul className="absolute left-0 w-full bg-white border border-gray-200 rounded-md mt-1 shadow-md z-10">
              {filteredSuggestions.map((item, index) => (
                <li
                  key={index}
                  className="px-4 py-2 text-sm hover:bg-amber-100 cursor-pointer"
                  onClick={() => handleSuggestionClick(item)}
                >
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="space-x-4">
          <Link to="/" className={navLinkClass('/')}>Home</Link>
          <Link to="/products" className={navLinkClass('/products')}>Products</Link>
          <Link to="/wishlist" className={navLinkClass('/wishlist')}>Wishlist</Link>
          <Link to="/login" className={navLinkClass('/login')}>Login</Link>
          <Link to="/signup" className={navLinkClass('/signup')}>Signup</Link>
          <Link to="/admin" className={navLinkClass('/admin')}>Admin</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
