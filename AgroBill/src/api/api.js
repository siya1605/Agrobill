import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000/products", // backend URL
});

// Example APIs
export const getProducts = (skip = 0, limit = 50) =>
  API.get(`/products/?skip=${skip}&limit=${limit}`);

export const getProductById = (id) => API.get(`/products/${id}`);
export const createProduct = (data) => API.post("/products/", data);
export const updateProduct = (id, data) => API.put(`/products/${id}`, data);
export const deleteProduct = (id) => API.delete(`/products/${id}`);

export const searchProducts = (query) => API.get(`/products/search/?q=${query}`);
export const lowStock = () => API.get("/products/low-stock/");
export const expiryAlerts = () => API.get("/products/expiry-alerts/");

export default API;
