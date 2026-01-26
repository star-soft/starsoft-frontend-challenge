import { Card } from ".";
import { Product } from "@/app/types/products";
import { renderWithRedux } from "@/app/helpers/teste.helpers";
import { screen } from "@testing-library/dom";
import userEvent from "@testing-library/user-event";

describe("Card", () => {
  const product: Product = {
    id: 1,
    name: "Backpack",
    description: "lorem",
    image: "https://softstar.s3.amazonaws.com/items/backpack.png",
    price: "182.00000000",
  };

  it("should show correct cart products", () => {
    const { getByText } = renderWithRedux(<Card {...product} />, {
      preloadedState: {
        cartReducer: { cart: [] },
      },
    });

    getByText("Backpack");
    getByText("182 ETH");
  });

  it("should change button text to 'ADICIONADO AO CARRINHO' when clicked", async () => {
    renderWithRedux(<Card {...product} />, {
      preloadedState: {
        cartReducer: { cart: [] },
      },
    });

    const user = userEvent.setup();
    const button = screen.getByRole("button", { name: /COMPRAR/i });

    await user.click(button);

    expect(button.textContent).toBe("Adicionado ao carrinho");
  });
});
