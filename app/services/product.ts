import axios from "axios";

export const ProductService = {
  getProducts: async (page = 1) => {
    const response = await axios.get(
      `https://api-challenge.starsoft.games/api/v1/products?page=${page}&rows=8&orderBy=ASC&sortBy=name`,
    );
    return response.data;
  },
};
