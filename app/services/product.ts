import axios from "axios";
import { ProductsResponse } from "../types/products";

export const ProductService = {
  getProducts: async (page: number) => {
    const response = await axios.get(
      `https://api-challenge.starsoft.games/api/v1/products?page=${page}&rows=8&orderBy=ASC&sortBy=name`,
    );
    return response.data as ProductsResponse;
  },
};
