import { RootState } from "../store";

export const selectProductsTotalPrice = (state: RootState) => {
  return state.cartReducer.cart.reduce((acc, currentProduct) => {
    return acc + Number(currentProduct.product.price) * currentProduct.quantity;
  }, 0);
};
