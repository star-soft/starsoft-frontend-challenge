import { CartItem } from "@/app/types/products";
import { CartActionTypes } from "./cart.action-types";
import { CartActions } from "./cart.action";

interface InitialState {
  cart: CartItem[];
}

const initialState: InitialState = {
  cart: [],
};

export const cartReducer = (
  state = initialState,
  action: CartActions,
): InitialState => {
  switch (action.type) {
    case CartActionTypes.addProductToCart: {
      const product = action.payload;
      const productInCart = state.cart.find(
        (item) => item.product.id === product.id,
      );

      if (productInCart) {
        return {
          ...state,
          cart: state.cart.map((item) =>
            item.product.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          ),
        };
      }
      return {
        ...state,
        cart: [...state.cart, { product, quantity: 1 }],
      };
    }
    case CartActionTypes.updateQuantity: {
      return {
        ...state,
        cart: state.cart
          .map((item) =>
            item.product.id === action.payload.productId
              ? { ...item, quantity: action.payload.quantity }
              : item,
          )
          .filter((product) => product.quantity > 0),
      };
    }

    case CartActionTypes.removeProduct:
      return {
        ...state,
        cart: state.cart.filter(({ product }) => product.id !== action.payload),
      };

    case CartActionTypes.clearCart:
      return {
        cart: [],
      };

    default:
      return state;
      break;
  }
};
