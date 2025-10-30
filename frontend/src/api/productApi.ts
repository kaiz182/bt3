import axios from "axios";

const API_URL = "http://localhost:8080/api/products";

const getToken = () => localStorage.getItem("token");

export const getProducts = async () => {
  const res = await axios.get(API_URL, {
    headers: { Authorization: `Bearer ${getToken()}` },
  });
  return res.data;
};

export const createProduct = async (product: any) => {
  const res = await axios.post(API_URL, product, {
    headers: { Authorization: `Bearer ${getToken()}` },
  });
  return res.data;
};

export const updateProduct = async (id: number, product: any) => {
  const res = await axios.put(`${API_URL}/${id}`, product, {
    headers: { Authorization: `Bearer ${getToken()}` },
  });
  return res.data;
};

export const deleteProduct = async (id: number) => {
  const res = await axios.delete(`${API_URL}/${id}`, {
    headers: { Authorization: `Bearer ${getToken()}` },
  });
  return res.data;
};
