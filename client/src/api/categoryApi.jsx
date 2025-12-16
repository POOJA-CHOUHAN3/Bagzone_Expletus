// import API from "./axiosInstance";

// // GET ALL CATEGORIES
// export const getCategories = () =>
//   API.get("/categories");

// // ADD CATEGORY
// export const addCategory = (payload) =>
//   API.post("/categories/add", payload)
// ;
import API from "./axiosInstance";

// Wrap API calls in an object
const categoryApi = {
  getCategories: () => API.get("/categories"),
  addCategory: (payload) => API.post("/categories/add", payload),
};

export default categoryApi;

//import API from "./axiosInstance";

/**
 * Category API
 * Returns full axios response (use .data where needed)
 */
// const categoryApi = {
//   getCategories: async () => {
//     const res = await API.get("/categories");
//     return res.data; // { success, categories }
//   },

//   addCategory: async (payload) => {
//     const res = await API.post("/categories/add", payload);
//     return res.data;
//   },

//   getCategoryById: async (id) => {
//     const res = await API.get(`/categories/${id}`);
//     return res.data;
//   },

//   updateCategory: async (id, payload) => {
//     const res = await API.put(`/categories/${id}`, payload);
//     return res.data;
//   },

//   deleteCategory: async (id) => {
//     const res = await API.delete(`/categories/${id}`);
//     return res.data;
//   },
// };

// export default categoryApi;
