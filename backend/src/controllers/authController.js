import jwt from "jsonwebtoken";
import { findUserByUsername } from "../models/userModel.js";

export const login = async (req, res) => {
  console.log("Login body:", req.body);
  const { username, password } = req.body;

  const user = await findUserByUsername(username);
  console.log("Found user:", user);

  if (!user) return res.status(400).json({ message: "User not found" });

  const valid = password === user.password;
  if (!valid) return res.status(401).json({ message: "Wrong password" });

  const token = jwt.sign(
    { id: user.id, username: user.username },
    process.env.JWT_SECRET || "secret",
    { expiresIn: "1h" }
  );

  res.json({ token });
};
