


import axiosInstance from "./axiosInstance";

// =========================
// Centralized error handling
// =========================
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

/* ================= ADMIN ================= */
export const adminLogin = (email, password) =>
  requestWrapper(axiosInstance.post("/admin/login", { email, password }));

export const adminRegister = (payload) =>
  requestWrapper(axiosInstance.post("/admin/register", payload));

export const getAdminProfile = () =>
  requestWrapper(axiosInstance.get("/admin/profile"));

export const updateAdminProfile = (payload) =>
  requestWrapper(axiosInstance.put("/admin/profile", payload));

/* ================= PRODUCTS ================= */
// export const addAdminProduct = (payload) =>
//   requestWrapper(axiosInstance.post("/admin/add", payload));

export const addAdminProduct = (payload) =>
  requestWrapper(
    axiosInstance.post("products/admin/add", payload, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    })
  );


export const getAllAdminProducts = () =>
  requestWrapper(axiosInstance.get("/admin/products"));

export const getSellerRequests = () =>
  requestWrapper(axiosInstance.get("/admin/products/pending"));

export const approveProductApi = (productId) =>
  requestWrapper(axiosInstance.put(`/admin/products/${productId}/approve`));

export const rejectProductApi = (productId, reason) =>
  requestWrapper(
    axiosInstance.put(`/admin/products/${productId}/reject`, { reason })
  );

/* ================= DASHBOARD ================= */
export const getAdminDashboardStats = () =>
  requestWrapper(axiosInstance.get("/admin/dashboard/stats"));

/* ================= ORDERS ================= */
export const getAllOrders = () =>
  requestWrapper(axiosInstance.get("/admin/orders"));

/* ================= SELLERS ================= */
export const getAllSellers = () =>
  requestWrapper(axiosInstance.get("/admin/sellers"));

/* ================= CATEGORY ================= */
export const addCategory = (payload) =>
  requestWrapper(axiosInstance.post("/categories", payload));

export const getCategories = async () => {
  const data = await requestWrapper(axiosInstance.get("/admin/categories"));
  return data?.categories || [];
};

export const updateCategory = (id, payload) =>
  requestWrapper(axiosInstance.put(`/categories/${id}`, payload));

export const deleteCategory = (id) =>
  requestWrapper(axiosInstance.delete(`/categories/${id}`));

/* ================= BRAND ================= */
export const addBrand = (payload) =>
  requestWrapper(axiosInstance.post("/brands", payload));

export const getAllBrands = async () => {
  const data = await requestWrapper(axiosInstance.get("/admin/brands"));
  return data?.brands || [];
};

export const updateBrand = (id, payload) =>
  requestWrapper(axiosInstance.put(`/brands/${id}`, payload));

export const deleteBrand = (id) =>
  requestWrapper(axiosInstance.delete(`/brands/${id}`));

/* ================= MATERIAL ================= */
export const addMaterial = (payload) =>
  requestWrapper(axiosInstance.post("/materials", payload));

export const getMaterials = async () => {
  const data = await requestWrapper(axiosInstance.get("/materials"));
  return data || [];
};

export const updateMaterial = (id, payload) =>
  requestWrapper(axiosInstance.put(`/materials/${id}`, payload));

export const deleteMaterial = (id) =>
  requestWrapper(axiosInstance.delete(`/materials/${id}`));

/* ================= DEFAULT EXPORT ================= */
const adminApi = {
  adminLogin,
  adminRegister,
  getAdminProfile,
  updateAdminProfile,
  addAdminProduct,
  getAllAdminProducts,
  getSellerRequests,
  approveProductApi,
  rejectProductApi,
  getAdminDashboardStats,
  getAllOrders,
  getAllSellers,
  addCategory,
  getCategories,
  updateCategory,
  deleteCategory,
  addBrand,
  getAllBrands,
  updateBrand,
  deleteBrand,
  addMaterial,
  getMaterials,
  updateMaterial,
  deleteMaterial,
};

export default adminApi;
