import axios from "axios";
import { Product, CreateProductInput } from "../types";

const API_URL = process.env.REACT_APP_API_URL;
console.log("Frontend API_URL:", API_URL);

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});
export const getProducts = async (): Promise<Product[]> => {
  try {
    const response = await api.get<Product[]>("/products");
    return response.data;
  } catch (error) {
    console.error("API Error in getProducts:", error);
    throw error;
  }
};

export const getRiskyProducts = async (): Promise<Product[]> => {
  const response = await api.get<Product[]>("/products/risky");
  return response.data;
};

export const createProduct = async (
  productData: CreateProductInput
): Promise<Product> => {
  const response = await api.post<Product>("/products", productData);
  return response.data;
};
