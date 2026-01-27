import { ContainerCheckout, ContanerCards } from "./styles";
import { useAppDispatch, useAppSelector } from "@/app/hooks/redux";
import { clearCart } from "@/app/store/reducers/cart.action";
import { selectProductsTotalPrice } from "@/app/store/reducers/cart.selector";
import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { createPortal } from "react-dom";
import { CartItem } from "./components/cart-item";
import { EmptyCart } from "./components/empty-cart";
import { FootherCart } from "./components/footer-cart";

type CheckouProps = {
  CloseModal: () => void;
};

type BuyStatus = "loading" | "success" | "default";

export function Checkout({ CloseModal }: CheckouProps) {
  const { cart } = useAppSelector((state) => state.cartReducer);
  const [buyStatus, setbuyStatus] = useState<BuyStatus>("default");
  const productsTotalPrice = useAppSelector(selectProductsTotalPrice);
  const dispatch = useAppDispatch();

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
              <CartItem
                key={product.id}
                product={product}
                quantity={quantity}
                buttonIsDisabled={buttonIsDisabled}
              />
            );
          })}

          {cart.length > 0 ? (
            <FootherCart
              productsTotalPrice={productsTotalPrice}
              buttonIsDisabled={buttonIsDisabled}
              buyStatus={buyStatus}
              handleFinishedBuy={handleFinishedBuy}
            />
          ) : (
            <EmptyCart CloseModal={CloseModal} />
          )}
        </ContanerCards>
      </div>
    </ContainerCheckout>,
    document.body,
  );
}
