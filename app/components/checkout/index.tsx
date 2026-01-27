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
import { ArrowLeft, Loader, Minus, Plus, Trash } from "lucide-react";
import { createPortal } from "react-dom";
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

  const buttonIsDisabled = buyStatus === "loading" || buyStatus === "success";

  return createPortal(
    <ContainerCheckout
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "100%" }}
      transition={{ duration: 0.5, ease: "linear" }}
    >
      <div className="content">
        <div className="header">
          <button onClick={CloseModal} className="circle">
            <ArrowLeft size={24} />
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
                      <Image src="/ellipse.png" alt="" width={29} height={29} />
                      <strong>{formatToFixedNumber(product.price)} ETH</strong>
                    </div>

                    <div className="foother">
                      <div
                        className="content_buttons"
                        style={{ position: "relative" }}
                      >
                        <button
                          aria-label={`decrease quantity of ${product.name}`}
                          disabled={buttonIsDisabled}
                          onClick={() =>
                            dispatch(
                              updateQuantity({
                                productId: product.id,
                                quantity: quantity - 1,
                              }),
                            )
                          }
                        >
                          <Minus size={18} />
                        </button>
                        <div className="count_wrapper">
                          <CartCount count={quantity} />
                        </div>
                        <button
                          aria-label={`increase quantity of ${product.name}`}
                          disabled={buttonIsDisabled}
                          onClick={() =>
                            dispatch(
                              updateQuantity({
                                productId: product.id,
                                quantity: quantity + 1,
                              }),
                            )
                          }
                        >
                          <Plus size={18} />
                        </button>
                      </div>

                      <button
                        aria-label={`remove ${product.name}`}
                        className="trash"
                        disabled={buttonIsDisabled}
                        onClick={() => handleRemoveProduct(product.id)}
                      >
                        <Trash />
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
                disabled={buttonIsDisabled}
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
    </ContainerCheckout>,
    document.body,
  );
}
