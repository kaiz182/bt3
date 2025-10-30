import express from "express";
import { getProducts, addProduct, editProduct, removeProduct } from "../controllers/productController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", verifyToken, getProducts);
router.post("/", verifyToken, addProduct);
router.put("/:id", verifyToken, editProduct);
router.delete("/:id", verifyToken, removeProduct);

export default router;
