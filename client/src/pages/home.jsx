// src/pages/Home.jsx
import React from "react";
import { Link } from "react-router-dom";
import HomeImage from "../assets/homeImage.jpg"; // ✅ use the same name here

const Home = () => {
  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center text-center px-4"
      style={{
        backgroundImage: `url(${HomeImage})`, // ✅ same variable name
      }}
    >
      {/* Overlay for readability */}
      <div className="bg-[#672511] p-10 rounded-3xl shadow-lg max-w-1xl">
        <h1 className="text-2xl md:text-6xl font-bold text-white mb-4">
          👜 Welcome to <span className="text-white">BagZon</span> Shop!
        </h1>

        <p className="text-lg text-[#100e0e] mb-8">
          Discover premium leather bags for every journey ✨
        </p>

        {/* 🛍️ Shop Now Button */}
        <Link
          to="/products"
          className="bg-[#8d6e63] text-white px-8 py-3 rounded-2xl shadow-md hover:bg-[#6d4c41] transition duration-200 inline-block"
        >
          🛍️ Shop Now
        </Link>
      </div>
    </div>
  );
};

export default Home;
