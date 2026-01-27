import CartCount from "@/app/components/cart-count";
import { Product } from "@/app/types/products";
import { Minus, Plus, Trash } from "lucide-react";
import { Cart } from "./styles";
import Image from "next/image";
import { formatToFixedNumber } from "@/app/helpers/format-number";
import { useAppDispatch } from "@/app/hooks/redux";
import {
  removeProduct,
  updateQuantity,
} from "@/app/store/reducers/cart.action";
import { toast } from "sonner";

type CartItemProps = {
  product: Product;
  quantity: number;
  buttonIsDisabled: boolean;
};

export function CartItem({
  product,
  quantity,
  buttonIsDisabled,
}: CartItemProps) {
  const dispatch = useAppDispatch();

  function handleRemoveProduct(productId: number) {
    dispatch(removeProduct(productId));
    toast.success("Produto removido");
  }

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
            <div className="content_buttons" style={{ position: "relative" }}>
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
}
