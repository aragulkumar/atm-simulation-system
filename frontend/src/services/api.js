import axios from "axios";
import { auth } from "../firebase/firebaseConfig";

const API = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL,
});

// Attach token automatically to every request
API.interceptors.request.use(async (config) => {
  const user = auth.currentUser;
  if (user) {
    const token = await user.getIdToken();
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const loginUser = (token) => API.post("/auth/login", { token });
export const getBalance = () => API.get("/account/balance");
export const depositMoney = (amount) => API.post("/account/deposit", { amount });
export const withdrawMoney = (amount) => API.post("/account/withdraw", { amount });
export const getTransactions = () => API.get("/transactions");