import axiosInstance from "./axiosInstance";

export const getProducts = async () => {
  const res = await axiosInstance.get("/products");
  return res.data;
};

export const getProductById = async (id) => {
  const res = await axiosInstance.get(`/products/${id}`);
  return res.data;
};

export const getCategories = async () => {
  const res = await axiosInstance.get("/products/categories");
  return res.data;
};