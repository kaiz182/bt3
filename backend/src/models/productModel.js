import { db } from "../config/db.js";

export const getAllProducts = async () => {
  const [rows] = await db.query("SELECT * FROM products");
  return rows;
};

export const createProduct = async (p) => {
  const [res] = await db.query("INSERT INTO products (name, price) VALUES (?, ?)", [p.name, p.price]);
  return { id: res.insertId, ...p };
};

export const updateProduct = async (id, p) => {
  await db.query("UPDATE products SET name=?, price=? WHERE id=?", [p.name, p.price, id]);
};

export const deleteProduct = async (id) => {
  await db.query("DELETE FROM products WHERE id=?", [id]);
};
