import api from "./axiosInstance";

export const fetchInventories = (params) =>
  api.get("/api/inventory", { params });

export const fetchInventoryById = (id) =>
  api.get(`/api/inventory/${id}`);

export const fetchInventoryBySku = (code) =>
  api.get(`/api/inventory/sku/${encodeURIComponent(code)}`);

export const createInventory = (payload) =>
  api.post("/api/inventory", payload);

export const updateInventory = (id, payload) =>
  api.put(`/api/inventory/${id}`, payload);

export const deleteInventory = (id) =>
  api.delete(`/api/inventory/${id}`);

export const adjustStock = (id, payload) =>
  api.patch(`/api/inventory/${id}/stock`, payload);

// for CSV bulk upload you can add endpoint when ready
