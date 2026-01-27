export type Product = {
  id: number;
  name: string;
  description: string;
  image: string;
  price: string;
};

export type ProductsResponse = {
  products: Product[];
  count: number;
};

export type CartItem = {
  product: Product;
  quantity: number;
};
