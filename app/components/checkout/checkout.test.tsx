import { renderWithRedux } from "@/app/helpers/teste.helpers";
import { Checkout } from ".";
import { screen } from "@testing-library/dom";

describe("Checkout", () => {
  it("should not display the checkout button when the cart is empty", () => {
    renderWithRedux(<Checkout CloseModal={() => {}} />, {
      preloadedState: {
        cartReducer: { cart: [] },
      },
    });
    expect(screen.getByText("Seu carrinho está vazio.")).toBeDefined();

    const button = screen.queryByRole("button", {
      name: /Finalizar compra/i,
    });
    expect(button).toBeNull();
  });
});
