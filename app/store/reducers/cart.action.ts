import { Product } from "@/app/types/products";
import { CartActionTypes } from "./cart.action-types";

interface AddProductToCartAction {
  type: typeof CartActionTypes.addProductToCart;
  payload: Product;
}

export const addProductToCart = (payload: Product): AddProductToCartAction => ({
  type: CartActionTypes.addProductToCart,
  payload,
});

export type CartActions = AddProductToCartAction;
