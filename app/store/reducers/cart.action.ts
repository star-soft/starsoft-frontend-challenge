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

interface UpdateQuantityProductAction {
  type: typeof CartActionTypes.updateQuantity;
  payload: {
    productId: number;
    quantity: number;
  };
}

export const updateQuantity = (payload: {
  productId: number;
  quantity: number;
}): UpdateQuantityProductAction => ({
  type: CartActionTypes.updateQuantity,
  payload,
});

interface RemoveProductToCartAction {
  type: typeof CartActionTypes.removeProduct;
  payload: number;
}

export const removeProduct = (payload: number): RemoveProductToCartAction => ({
  type: CartActionTypes.removeProduct,
  payload,
});

interface ClearCartAction {
  type: typeof CartActionTypes.clearCart;
}

export const clearCart = (): ClearCartAction => ({
  type: CartActionTypes.clearCart,
});

export type CartActions =
  | AddProductToCartAction
  | UpdateQuantityProductAction
  | RemoveProductToCartAction
  | ClearCartAction;
