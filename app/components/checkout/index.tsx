import Image from "next/image";
import {
  Cart,
  ContainerCheckout,
  ContanerCards,
  ContentFinished,
} from "./styles";
import { Button } from "../ui/button";
import { useAppDispatch, useAppSelector } from "@/app/hooks/redux";
import { updateQuantity } from "@/app/store/reducers/cart.action";

type CheckouProps = {
  CloseModal: () => void;
};

export function Checkout({ CloseModal }: CheckouProps) {
  const { cart } = useAppSelector((state) => state.cartReducer);
  const dispatch = useAppDispatch();

  return (
    <ContainerCheckout>
      <div className="content">
        <div className="header">
          <button onClick={CloseModal} className="circle">
            <svg
              width="34"
              height="34"
              viewBox="0 0 34 34"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5.90283 17.0479H26.7362"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M14.3054 25.4149L5.90259 17.0482L14.3054 8.68018"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>
          <div className="text">Mochila de Compras</div>
        </div>

        <ContanerCards>
          {cart.map(({ product, quantity }) => {
            return (
              <Cart key={product.id}>
                <div className="content">
                  <div className="image">
                    <Image
                      src={product.image}
                      alt=""
                      width={139}
                      height={139}
                    />
                  </div>
                  <div className="content_info">
                    <h3 className="title">{product.name}</h3>
                    <p className="description">{product.description}</p>
                    <div className="price">
                      <Image src="/ellipse.png" alt="" width={29} height={29} />
                      <strong>{Number(product.price).toFixed(0)} ETH</strong>
                    </div>

                    <div className="foother">
                      <div className="content_buttons">
                        <button
                          onClick={() =>
                            dispatch(
                              updateQuantity({
                                productId: product.id,
                                quantity: quantity - 1,
                              }),
                            )
                          }
                        >
                          -
                        </button>
                        <strong>{quantity}</strong>
                        <button
                          onClick={() =>
                            dispatch(
                              updateQuantity({
                                productId: product.id,
                                quantity: quantity + 1,
                              }),
                            )
                          }
                        >
                          +
                        </button>
                      </div>

                      <button className="trash">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          className=""
                        >
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
                          <path d="M3 6h18" />
                          <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </Cart>
            );
          })}

          <ContentFinished>
            <div className="content_total">
              <div className="total">Total</div>
              <div className="flex">
                <Image src="/ellipse.png" alt="" width={29} height={29} />
                <p>12 ETH</p>
              </div>
            </div>

            <Button variant="primary">FINALIZAR COMPRA</Button>
          </ContentFinished>
        </ContanerCards>
      </div>
    </ContainerCheckout>
  );
}
