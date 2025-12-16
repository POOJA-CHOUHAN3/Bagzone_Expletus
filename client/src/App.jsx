import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

/* ===================== COMMON LAYOUT ===================== */
import Header from "./components/Header";
import Footer from "./components/Footer";

/* ===================== USER PAGES ===================== */
import Home from "./pages/Home";
import Products from "./pages/Products";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Wishlist from "./pages/Wishlist";
import NotFound from "./pages/NotFound";

/* ===================== ADMIN AUTH ===================== */
import AdminRegister from "./admin/pages/AdminRegister";
import AdminLogin from "./admin/pages/AdminLogin";

/* ===================== ADMIN PANEL CORE ===================== */
import AdminLayout from "./admin/pages/components/AdminLayout";
import AdminRoute from "./components/AdminRoute";
import AdminDashboard from "./admin/pages/adminDashboard";

/* ===================== ADMIN PRODUCTS PAGES ===================== */
import AdminAddProduct from "./admin/pages/adminProducts/AddProducts";
import AdminProduct from "./admin/pages/adminProducts/adminProduct";
import AdminSeller from "./admin/pages/adminProducts/adminSeller";
import AdminCategory from "./admin/pages/adminProducts/adminCategory"; // list view
import AddCategory from "./admin/pages/AddCategory"; // form page
import AdminBrand from "./admin/pages/adminProducts/adminBrand"; // list view
import AddBrand from "./admin/pages/brand"; // form page
import AdminProfile from "./admin/pages/adminProducts/AdminProfile";
import PendingProducts from "./admin/pages/PendingProducts";
import AdminSellerRequests from "./admin/pages/SellerRequestPage";
import Materials from "./admin/pages/material";

/* ===================== SELLER AUTH ===================== */
import SellerRegister from "./seller/pages/SellerRegister";
import SellerLogin from "./seller/pages/SellerLogin";

/* ===================== SELLER PANEL ===================== */
import SellerDashboard from "./seller/pages/SellerDashboard";
import AddProduct from "./seller/pages/AddProduct";
import MyProducts from "./seller/pages/MyProducts";
import Orders from "./seller/pages/SellerOrders";
import Notifications from "./seller/pages/SellerNotifications";
import Profile from "./seller/pages/ProfilePage";
import EditProfile from "./seller/pages/EditProfilePage";
import SellerProtectedRoute from "./seller/components/SellerProtectedRoute";

/* ===================== INVENTORY ===================== */
import InventoryList from "./seller/components/InventoryForm";
import InventoryView from "./seller/pages/InventoryList";
import InventoryEdit from "./seller/pages/InventoryView";

/* ===================== CONTEXT ===================== */
import { SearchProvider } from "./SearchContext";
import { WishlistProvider } from "./WishlistContext";

function App() {
  return (
    <SearchProvider>
      <WishlistProvider>
        <Router>
          <Routes>

            {/* ===================== PUBLIC WEBSITE ===================== */}
            <Route path="/" element={<><Header /><Home /><Footer /></>} />
            <Route path="/products" element={<><Header /><Products /><Footer /></>} />
            <Route path="/login" element={<><Header /><Login /><Footer /></>} />
            <Route path="/signup" element={<><Header /><Signup /><Footer /></>} />
            <Route path="/wishlist" element={<><Header /><Wishlist /><Footer /></>} />

            {/* ===================== ADMIN AUTH ===================== */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/register" element={<AdminRegister />} />

            {/* ===================== ADMIN PANEL ===================== */}
            <Route path="/admin/*" element={<AdminRoute><AdminLayout /></AdminRoute>}>

              {/* Dashboard */}
              <Route path="dashboard" element={<AdminDashboard />} />

              {/* Products */}
              <Route path="products" element={<AdminProduct />} />
              <Route path="add-product" element={<AdminAddProduct />} />
              <Route path="pending-products" element={<PendingProducts />} />

              {/* Sellers */}
              <Route path="sellers" element={<AdminSeller />} />
              <Route path="seller-requests" element={<AdminSellerRequests />} />

              {/* Categories */}
              <Route path="categories" element={<AdminCategory />} />       {/* list view for dashboard button */}
              <Route path="add-category" element={<AddCategory />} />       {/* form page for sidebar */}

              {/* Brands */}
              <Route path="brands" element={<AdminBrand />} />             {/* list view for dashboard button */}
              <Route path="add-brand" element={<AddBrand />} />            {/* form page for sidebar */}

              {/* Materials */}
              <Route path="materials" element={<Materials />} />

              {/* Profile */}
              <Route path="profile" element={<AdminProfile />} />

            </Route>

            {/* ===================== SELLER AUTH ===================== */}
            <Route path="/seller/register" element={<SellerRegister />} />
            <Route path="/seller/login" element={<SellerLogin />} />

            {/* ===================== SELLER PANEL ===================== */}
            <Route path="/seller/dashboard" element={<SellerProtectedRoute><SellerDashboard /></SellerProtectedRoute>} />
            <Route path="/seller/add-product" element={<SellerProtectedRoute><AddProduct /></SellerProtectedRoute>} />
            <Route path="/seller/my-products" element={<SellerProtectedRoute><MyProducts /></SellerProtectedRoute>} />
            <Route path="/seller/orders" element={<SellerProtectedRoute><Orders /></SellerProtectedRoute>} />
            <Route path="/seller/notifications" element={<SellerProtectedRoute><Notifications /></SellerProtectedRoute>} />
            <Route path="/seller/profile" element={<SellerProtectedRoute><Profile /></SellerProtectedRoute>} />
            <Route path="/seller/profile/edit" element={<SellerProtectedRoute><EditProfile /></SellerProtectedRoute>} />

            {/* ===================== INVENTORY ===================== */}
            <Route path="/seller/inventory" element={<SellerProtectedRoute><InventoryList /></SellerProtectedRoute>} />
            <Route path="/seller/inventory/:id" element={<SellerProtectedRoute><InventoryView /></SellerProtectedRoute>} />
            <Route path="/seller/inventory/:id/edit" element={<SellerProtectedRoute><InventoryEdit /></SellerProtectedRoute>} />

            {/* ===================== 404 ===================== */}
            <Route path="*" element={<NotFound />} />

          </Routes>
        </Router>
      </WishlistProvider>
    </SearchProvider>
  );
}

export default App;

