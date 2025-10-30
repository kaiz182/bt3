import { getAllProducts, createProduct, updateProduct, deleteProduct } from "../models/productModel.js";

export const getProducts = async (req, res) => {
  const data = await getAllProducts();
  res.json(data);
};

export const addProduct = async (req, res) => {
  const newP = await createProduct(req.body);
  res.json(newP);
};

export const editProduct = async (req, res) => {
  await updateProduct(req.params.id, req.body);
  res.json({ message: "Updated" });
};

export const removeProduct = async (req, res) => {
  await deleteProduct(req.params.id);
  res.json({ message: "Deleted" });
};
