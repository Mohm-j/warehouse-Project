import axios from "axios";
import { toast } from "react-toastify";
import { t } from "i18next";

const API = axios.create({
  baseURL: "http://localhost:3000",
});

//signup
export const registerUser = async (userData) => {
  const { data } = await API.post("/auth/register", userData);
  return data;
};

//login
export const loginUser = async (userData) => {
  const { data } = await API.post("/auth/login", userData);
  return data;
};

//addProduct
export const addProduct = async (productData) => {
  const { data } = await API.post("/products", productData);
  return data;
};

//getProducts
export const getProducts = async (page, name = "") => {
  const res = await API.get(`/products?page=${page}&limit=10&name=${name}`);
  return res.data;
};

// updateProduct
export const updateProduct = async (id, productData) => {
  const { data } = await API.put(`/products/${id}`, productData);
  return data;
};

// deleteProduct
export const deleteProduct = async (id) => {
  const { data } = await API.delete(`/products/${id}`);
  return data;
};

const isTokenExpired = (token) => {
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.exp * 1000 < Date.now();
  } catch {
    return true;
  }
};

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    if (isTokenExpired(token)) {
      toast.error(t("sessionExpired"), {
        autoClose: 3000,
      });
      setTimeout(() => {
        localStorage.removeItem("token");
        window.location.href = "/login";
      }, 3000);
      return Promise.reject(new Error("Token expired"));
    }
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;
