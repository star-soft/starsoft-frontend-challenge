import Image from "next/image";
import {
  Cart,
  ContainerCheckout,
  ContanerCards,
  ContentFinished,
  EmptyCart,
} from "./styles";
import { Button } from "../ui/button";
import { useAppDispatch, useAppSelector } from "@/app/hooks/redux";
import {
  clearCart,
  removeProduct,
  updateQuantity,
} from "@/app/store/reducers/cart.action";
import { toast } from "sonner";
import { selectProductsTotalPrice } from "@/app/store/reducers/cart.selector";
import { formatToFixedNumber } from "@/app/helpers/format-number";
import { useState } from "react";
import { Loader } from "lucide-react";
import { createPortal } from "react-dom";
import { AnimatePresence } from "framer-motion";
import CartCount from "../cart-count";

type CheckouProps = {
  CloseModal: () => void;
};

type BuyStatus = "loading" | "success" | "default";

export function Checkout({ CloseModal }: CheckouProps) {
  const { cart } = useAppSelector((state) => state.cartReducer);
  const [buyStatus, setbuyStatus] = useState<BuyStatus>("default");
  const productsTotalPrice = useAppSelector(selectProductsTotalPrice);
  const dispatch = useAppDispatch();

  function handleRemoveProduct(productId: number) {
    dispatch(removeProduct(productId));
    toast.success("Produto removido");
  }

  function handleFinishedBuy() {
    setbuyStatus("loading");

    const successTimeOut = setTimeout(() => {
      setbuyStatus("success");
    }, 2000);

    const clearTimeoutDefault = setTimeout(() => {
      dispatch(clearCart());
      setbuyStatus("default");
    }, 4000);

    return () => {
      clearTimeout(successTimeOut);
      clearTimeout(clearTimeoutDefault);
    };
  }

  return createPortal(
    <AnimatePresence>
      <ContainerCheckout
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ duration: 0.5, ease: "linear" }}
      >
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
                        alt={product.name}
                        width={139}
                        height={139}
                      />
                    </div>
                    <div className="content_info">
                      <h3 className="title">{product.name}</h3>
                      <p className="description">{product.description}</p>
                      <div className="price">
                        <Image
                          src="/ellipse.png"
                          alt=""
                          width={29}
                          height={29}
                        />
                        <strong>
                          {formatToFixedNumber(product.price)} ETH
                        </strong>
                      </div>

                      <div className="foother">
                        <div
                          className="content_buttons"
                          style={{ position: "relative" }}
                        >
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
                          <div className="count_wrapper">
                            <CartCount count={quantity} />
                          </div>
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

                        <button
                          className="trash"
                          onClick={() => handleRemoveProduct(product.id)}
                        >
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

            {cart.length > 0 ? (
              <ContentFinished>
                <div className="content_total">
                  <div className="total">Total</div>
                  <div className="flex">
                    <Image src="/ellipse.png" alt="" width={29} height={29} />
                    <p>{formatToFixedNumber(productsTotalPrice)} ETH</p>
                  </div>
                </div>
                <Button
                  variant="primary"
                  onClick={handleFinishedBuy}
                  disabled={buyStatus === "success"}
                >
                  {buyStatus === "success" ? (
                    "COMPRA FINALIZADA!"
                  ) : (
                    <div className="flex_btn">
                      {buyStatus === "loading" && <Loader />} FINALIZAR COMPRA
                    </div>
                  )}
                </Button>
              </ContentFinished>
            ) : (
              <EmptyCart>
                <Image src="/cart-empty.png" alt="" width={160} height={178} />
                <h3>Seu carrinho está vazio.</h3>
                <p> Que tal escolher um produto?</p>
                <Button variant="primary" onClick={CloseModal}>
                  Continuar comprando
                </Button>
              </EmptyCart>
            )}
          </ContanerCards>
        </div>
      </ContainerCheckout>
    </AnimatePresence>,
    document.body,
  );
}
