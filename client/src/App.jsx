// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/home';
import Products from './pages/Products';
import Login from './pages/login';
import Signup from './pages/signup';
import NotFound from './pages/notfound';
import { SearchProvider } from './SearchContext';
import AdminDashboard from './pages/AdminDashboard';
import Wishlist from './pages/Wishlist';
import { WishlistProvider } from './WishlistContext';


function App() {
  return (
    <SearchProvider>
      <WishlistProvider>
        <Router>
          <div className="flex flex-col min-h-screen">
            {/* ✅ New Header section */}
            <Header />

            {/* Navbar below header */}
            <Navbar />

            <main className="flex-grow p-6">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<Products />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/wishlist" element={<Wishlist />} />
                <Route path="/404" element={<NotFound />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>

            {/* ✅ Footer stays at the bottom */}
            <Footer />
          </div>
        </Router>
      </WishlistProvider>
    </SearchProvider>
  );
}
export default App;