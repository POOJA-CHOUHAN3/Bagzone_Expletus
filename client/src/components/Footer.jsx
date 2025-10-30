// src/components/Footer.js
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-[#f5e9dc] text-[#3e2723] mt-10">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-3 gap-8">
        {/* Column 1 */}
        <div>
          <h3 className="font-bold text-xl mb-3 text-[#6d4c41]">BagZon</h3>
          <p className="text-sm leading-relaxed text-[#4e342e]">
            Discover the latest and most stylish bags — designed with passion by the BagZon Design Team. 
            Trendy, functional, and crafted for every occasion.
          </p>
        </div>

        {/* Column 2 */}
        <div>
          <h4 className="font-semibold mb-3 text-[#5d4037]">Quick Links</h4>
          <ul className="text-sm space-y-2">
            <li><Link to="/" className="hover:text-[#8d6e63] transition duration-200">Home</Link></li>
            <li><Link to="/products" className="hover:text-[#8d6e63] transition duration-200">Products</Link></li>
            <li><Link to="/signup" className="hover:text-[#8d6e63] transition duration-200">Sign Up</Link></li>
            <li><Link to="/login" className="hover:text-[#8d6e63] transition duration-200">Login</Link></li>
          </ul>
        </div>

        {/* Column 3 */}
        <div>
          <h4 className="font-semibold mb-3 text-[#5d4037]">Contact Us</h4>
          <p className="text-sm">Email: support@bagzon.com</p>
          <p className="text-sm">Phone: +91 9879543210</p>
          <p className="text-sm mt-2">Address: Mumbai, India</p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-[#e6d3c3] text-center py-4 text-sm text-[#4e342e]">
        &copy; {new Date().getFullYear()} <span className="font-semibold">BagZon</span>. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
