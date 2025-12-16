// // // src/api/productApi.js
// import API from "./axiosInstance";

// // Helper wrapper for consistent error handling
// async function requestWrapper(apiCall) {
//   try {
//     const res = await apiCall;
//     return res.data;
//   } catch (err) {
//     const message = err?.response?.data?.message || err?.message || "Something went wrong";
//     throw new Error(message);
//   }
// }

// export const createProduct = (payload) => requestWrapper(API.post("/products/add", payload));
// export const fetchAllProducts = () => requestWrapper(API.get("/products"));
// export const fetchSellerProducts = async () => {
//   const { data } = await API.get("/seller/products");
//   return data; // backend returns array
// };

// export const fetchProductById = (id) => requestWrapper(API.get(`/products/${id}`));
// export const updateProduct = (id, payload) => requestWrapper(API.put(`/products/${id}`, payload));
// export const deleteProductApi = (id) => requestWrapper(API.delete(`/products/${id}`));


// import API from "./axiosInstance";

// // Helper wrapper for consistent error handling
// async function requestWrapper(apiCall) {
//   try {
//     const res = await apiCall;
//     return res.data;
//   } catch (err) {
//     const message = err?.response?.data?.message || err?.message || "Something went wrong";
//     throw new Error(message);
//   }
// }

// // ----------------------------
// // Seller APIs
// // ----------------------------
// export const createProduct = (payload) =>
//   requestWrapper(API.post("/products/add", payload));

// export const fetchSellerProducts = () =>
//   requestWrapper(API.get("/products/seller/me"));

// export const updateProduct = (id, payload) =>
//   requestWrapper(API.put(`/products/${id}`, payload));

// export const deleteProductApi = (id) =>
//   requestWrapper(API.delete(`/products/${id}`));

// // ----------------------------
// // Buyer APIs
// // ----------------------------
// export const fetchAllProducts = () =>
//   requestWrapper(API.get("/products"));

// export const fetchProductById = (id) =>
//   requestWrapper(API.get(`/products/${id}`));

// // ----------------------------
// // Admin APIs
// // ----------------------------
// export const approveProductApi = (id) =>
//   requestWrapper(API.put(`/products/${id}/approve`));

// export const rejectProductApi = (id, reason) =>
//   requestWrapper(API.put(`/products/${id}/reject`, { reason }));

// export const fetchUnapprovedProducts = () =>
//   requestWrapper(API.get("/products/unapproved"));


// import axiosInstance from "./axiosInstance";

// // Centralized error handling
// async function requestWrapper(apiCall) {
//   try {
//     const res = await apiCall;
//     return res.data;
//   } catch (err) {
//     const message =
//       err?.response?.data?.message ||
//       err?.response?.data?.error ||
//       err?.message ||
//       "Something went wrong";
//     throw new Error(message);
//   }
// }

// /* ================= PUBLIC PRODUCTS ================= */

// // All approved products (shop page)
// export const getProducts = () =>
//   requestWrapper(axiosInstance.get("/products"));

// // Single product
// export const getProductBySlug = (slug) =>
//   requestWrapper(axiosInstance.get(`/products/${slug}`));

// /* ================= SELLER ================= */

// // Seller add product (goes for admin approval)
// export const createProduct = (payload) =>
//   requestWrapper(
//     axiosInstance.post("/products/seller/add", payload, {
//       headers: { "Content-Type": "multipart/form-data" },
//     })
//   );

// // Seller products
// export const getMyProducts = () =>
//   requestWrapper(axiosInstance.get("/products/seller/me"));

// // Update seller product
// export const updateProduct = (id, payload) =>
//   requestWrapper(
//     axiosInstance.put(`/products/seller/${id}`, payload, {
//       headers: { "Content-Type": "multipart/form-data" },
//     })
//   );

// /* ================= ADMIN (🔥 FIX ADDED HERE) ================= */

// // 🔥 FETCH PENDING PRODUCTS
// export const fetchUnapprovedProducts = () =>
//   requestWrapper(axiosInstance.get("/products/admin/unapproved"));

// // 🔥 APPROVE PRODUCT (FIX FOR ERROR)
// export const approveProductApi = (productId) =>
//   requestWrapper(
//     axiosInstance.put(`/products/admin/${productId}/approve`)
//   );

// // 🔥 REJECT PRODUCT (FIX FOR ERROR)
// export const rejectProductApi = (productId, reason) =>
//   requestWrapper(
//     axiosInstance.put(`/products/admin/${productId}/reject`, { reason })
//   );

// // 🔥 GET ALL PRODUCTS FOR ADMIN LIST
// export const getAllAdminProducts = () =>
//   requestWrapper(axiosInstance.get("/products/admin/all"));

// /* ================= DELETE ================= */

// export const deleteAdminProduct = (id) =>
//   requestWrapper(
//     axiosInstance.delete(`/products/admin/${id}`)
//   );
// /* ================= DELETE (SELLER) ================= */

// // 🔥 FIX: deleteProductApi export
// export const deleteProductApi = (id) =>
//   requestWrapper(
//     axiosInstance.delete(`/products/seller/${id}`)
//   );
// /* ================= SELLER PRODUCTS ================= */

// // 🔥 FIX: fetchSellerProducts export
// export const fetchSellerProducts = () =>
//   requestWrapper(
//     axiosInstance.get("/products/seller/me")
//   );


// import axiosInstance from "./axiosInstance";

// // Centralized error handling
// async function requestWrapper(apiCall) {
//   try {
//     const res = await apiCall;
//     return res.data;
//   } catch (err) {
//     const message =
//       err?.response?.data?.message ||
//       err?.response?.data?.error ||
//       err?.message ||
//       "Something went wrong";
//     throw new Error(message);
//   }
// }

// /* ================= PUBLIC PRODUCTS ================= */

// // All approved products
// export const getProducts = () =>
//   requestWrapper(axiosInstance.get("/products"));

// // Single product
// export const getProductBySlug = (slug) =>
//   requestWrapper(axiosInstance.get(`/products/${slug}`));

// /* ================= SELLER ================= */

// // Add product (admin approval required)
// export const createProduct = (payload) =>
//   requestWrapper(
//     axiosInstance.post("/products/seller/add", payload, {
//       headers: { "Content-Type": "multipart/form-data" },
//     })
//   );

// // 🔥 SELLER PRODUCTS (USE THIS EVERYWHERE)
// export const fetchSellerProducts = () =>
//   requestWrapper(axiosInstance.get("/products/seller/me"));

// // Update seller product
// export const updateProduct = (id, payload) =>
//   requestWrapper(
//     axiosInstance.put(`/products/seller/${id}`, payload, {
//       headers: { "Content-Type": "multipart/form-data" },
//     })
//   );

// // Delete seller product
// export const deleteProductApi = (id) =>
//   requestWrapper(
//     axiosInstance.delete(`/products/seller/${id}`)
//   );

// /* ================= ADMIN ================= */

// // Pending products
// export const fetchUnapprovedProducts = () =>
//   requestWrapper(axiosInstance.get("/products/admin/unapproved"));

// // Approve product
// export const approveProductApi = (productId) =>
//   requestWrapper(
//     axiosInstance.put(`/products/admin/${productId}/approve`)
//   );

// // Reject product
// export const rejectProductApi = (productId, reason) =>
//   requestWrapper(
//     axiosInstance.put(`/products/admin/${productId}/reject`, { reason })
//   );

// // All products (admin)
// export const getAllAdminProducts = () =>
//   requestWrapper(axiosInstance.get("/products/admin/all"));

// // Delete admin product
// export const deleteAdminProduct = (id) =>
//   requestWrapper(
//     axiosInstance.delete(`/products/admin/${id}`)
//   );


import axiosInstance from "./axiosInstance";

// Centralized error handling
async function requestWrapper(apiCall) {
  try {
    const res = await apiCall;
    return res.data;
  } catch (err) {
    const message =
      err?.response?.data?.message ||
      err?.response?.data?.error ||
      err?.message ||
      "Something went wrong";
    throw new Error(message);
  }
}

/* ================= PUBLIC PRODUCTS ================= */

// All approved products
export const getProducts = () =>
  requestWrapper(axiosInstance.get("/products"));

// Single product
export const getProductBySlug = (slug) =>
  requestWrapper(axiosInstance.get(`/products/${slug}`));

/* ================= SELLER ================= */

// Add product (admin approval required)
export const createProduct = (payload) =>
  requestWrapper(
    axiosInstance.post("/products/seller/add", payload, {
      headers: { "Content-Type": "multipart/form-data" },
      withCredentials: true, // ✅ send cookie
    })
  );

// Fetch seller products
export const fetchSellerProducts = () =>
  requestWrapper(
    axiosInstance.get("/products/seller/me", {
      withCredentials: true, // ✅ send cookie
    })
  );

// Update seller product
export const updateProduct = (id, payload) =>
  requestWrapper(
    axiosInstance.put(`/products/seller/${id}`, payload, {
      headers: { "Content-Type": "multipart/form-data" },
      withCredentials: true, // ✅ send cookie
    })
  );

// Delete seller product
export const deleteProductApi = (id) =>
  requestWrapper(
    axiosInstance.delete(`/products/seller/${id}`, {
      withCredentials: true, // ✅ send cookie
    })
  );

/* ================= ADMIN ================= */

// Pending products (admin)
export const fetchUnapprovedProducts = () =>
  requestWrapper(axiosInstance.get("/products/admin/unapproved"));

// Approve product (admin)
export const approveProductApi = (productId) =>
  requestWrapper(
    axiosInstance.put(`/products/admin/${productId}/approve`)
  );

// Reject product (admin)
export const rejectProductApi = (productId, reason) =>
  requestWrapper(
    axiosInstance.put(`/products/admin/${productId}/reject`, { reason })
  );

// All products (admin)
export const getAllAdminProducts = () =>
  requestWrapper(axiosInstance.get("/products/admin/all"));

// Delete admin product
export const deleteAdminProduct = (id) =>
  requestWrapper(
    axiosInstance.delete(`/products/admin/${id}`)
  );

export default {
  getProducts,
  getProductBySlug,
  createProduct,
  fetchSellerProducts,
  updateProduct,
  deleteProductApi,
  fetchUnapprovedProducts,
  approveProductApi,
  rejectProductApi,
  getAllAdminProducts,
  deleteAdminProduct,
};
