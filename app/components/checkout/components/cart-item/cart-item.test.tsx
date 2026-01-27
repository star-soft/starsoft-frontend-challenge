import { renderWithRedux } from "@/app/helpers/teste.helpers";
import { Product } from "@/app/types/products";
import { CartItem } from ".";

describe("CartItem", () => {
  it("should show correct cart products", () => {
    const product: Product = {
      id: 1,
      name: "Backpack",
      description: "lorem",
      image: "https://softstar.s3.amazonaws.com/items/backpack.png",
      price: "182.00000000",
    };

    const { getByText, getByLabelText } = renderWithRedux(
      <CartItem product={product} quantity={1} buttonIsDisabled={true} />,
      {
        preloadedState: {
          cartReducer: { cart: [] },
        },
      },
    );

    getByText(/Backpack/i);
    getByText(/182 ETH/i);
    getByLabelText(/decrease quantity of Backpack/i);
    getByLabelText(/increase quantity of Backpack/i);
    getByLabelText(/remove Backpack/i);
  });
});
