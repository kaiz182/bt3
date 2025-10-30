import axios from "axios";

const API_URL = "http://localhost:8080/api/auth";

export const login = async (username: string, password: string) => {
  const res = await axios.post(`${API_URL}/login`, { username, password });
  return res.data; // { token: "..." }
};
