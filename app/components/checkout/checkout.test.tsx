import { renderWithRedux } from "@/app/helpers/teste.helpers";
import { Checkout } from ".";
import { Product } from "@/app/types/products";
import userEvent from "@testing-library/user-event";
import { screen } from "@testing-library/react";
import "@testing-library/jest-dom";
describe("Checkout", () => {
  const product: Product = {
    id: 1,
    name: "Backpack",
    description: "lorem",
    image: "https://softstar.s3.amazonaws.com/items/backpack.png",
    price: "182.00000000",
  };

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

  it("should increase product quantity on increase click", async () => {
    const { getByLabelText, findByText } = renderWithRedux(
      <Checkout CloseModal={() => {}} />,
      {
        preloadedState: {
          cartReducer: { cart: [{ product, quantity: 1 }] },
        },
      },
    );

    const increase = getByLabelText(/increase quantity of Backpack/i);
    await userEvent.click(increase);
    const countDisplay = await findByText("2");
    const price = screen.getByText(/364\s+ETH/i, { selector: "p" });
    expect(countDisplay).toBeInTheDocument();
    expect(price).toBeInTheDocument();
  });

  it("should decrease product quantity on decrease click", async () => {
    const { getByLabelText, findByText } = renderWithRedux(
      <Checkout CloseModal={() => {}} />,
      {
        preloadedState: {
          cartReducer: { cart: [{ product, quantity: 2 }] },
        },
      },
    );

    const decrease = getByLabelText(/decrease quantity of Backpack/i);
    await userEvent.click(decrease);
    const countDisplay = await findByText("1");
    const price = screen.getByText(/182\s+ETH/i, { selector: "p" });
    expect(countDisplay).toBeInTheDocument();
    expect(price).toBeInTheDocument();
  });

  it("should remove product on remove click", async () => {
    const { getByLabelText, queryByText, getByText } = renderWithRedux(
      <Checkout CloseModal={() => {}} />,
      {
        preloadedState: {
          cartReducer: { cart: [{ product, quantity: 2 }] },
        },
      },
    );
    const removeButton = getByLabelText(/remove Backpack/i);
    await userEvent.click(removeButton);
    expect(queryByText(/Backpack/i)).toBeNull();
    getByText(/Seu carrinho está vazio./i);
  });

  it("should The text change when you click on complete purchase", async () => {
    const { getByText, findByText } = renderWithRedux(
      <Checkout CloseModal={() => {}} />,
      {
        preloadedState: {
          cartReducer: { cart: [{ product, quantity: 2 }] },
        },
      },
    );

    const button = getByText(/FINALIZAR COMPRA/i);
    await userEvent.click(button);
    const successMessage = await findByText(
      /COMPRA FINALIZADA!/i,
      {},
      { timeout: 2000 },
    );
    expect(successMessage).toBeInTheDocument();
  });
});
