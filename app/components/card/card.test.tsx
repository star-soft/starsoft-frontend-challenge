import { Card } from ".";
import { Product } from "@/app/types/products";
import { renderWithRedux } from "@/app/helpers/teste.helpers";

describe("Card", () => {
  it("should show correct cart products", () => {
    const product: Product = {
      id: 1,
      name: "Backpack",
      description: "lorem",
      image: "https://softstar.s3.amazonaws.com/items/backpack.png",
      price: "182.00000000",
    };

    const { getByText } = renderWithRedux(<Card {...product} />, {
      preloadedState: {
        cartReducer: { cart: [{ product: product, quantity: 1 }] },
      },
    });

    getByText("Backpack");
    getByText("182 ETH");
  });
});
