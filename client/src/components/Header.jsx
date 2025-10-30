import React from 'react';
import logo from '../assets/logo.jpg'; // Update with your actual logo path

const Header = () => {
  return (
    <header className="bg-[#532c02] text-[#3e2723] shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-3">
        {/* Logo + Brand Name */}
        <div className="flex items-center space-x-3">
          <img
            src={logo}
            alt="BagZon"
            className="w-10 h-10 rounded-full border-2 border-[#8d6e63]"
          />
          <div>
            <h1 className="text-xl font-bold tracking-wide text-white">BagZon</h1>
            <p className="text-xs text-[#f0eded] -mt-1">
              Latest • Stylish • Designs
            </p>
          </div>
        </div>

        {/* Right-side action */}
        <div className="flex items-center space-x-4">
          <button className="bg-[#ba6a4c] text-white px-4 py-2 rounded-lg font-medium hover:bg-[#6d4c41] transition duration-200">
            Contact Us
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
