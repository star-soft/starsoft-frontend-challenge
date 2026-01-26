"use client";

import Image from "next/image";
import { CardContainer, ContainerImage, ContentDescription } from "./styles";
import { Product } from "@/app/types/products";
import { Button } from "../ui/button";
import { addProductToCart } from "@/app/store/reducers/cart.action";
import { useAppDispatch, useAppSelector } from "@/app/hooks/redux";
import { toast } from "sonner";
import { formatToFixedNumber } from "@/app/helpers/format-number";

export function Card(product: Product) {
  const { cart } = useAppSelector((state) => state.cartReducer);
  const dispacth = useAppDispatch();

  function handleByProduct() {
    dispacth(addProductToCart(product));
    toast.success("Produto adicionado!");
  }

  const isInCart = cart.find((item) => item.product.id === product.id);

  return (
    <CardContainer>
      <ContainerImage>
        <Image
          src={product.image}
          alt={product.name}
          width={210}
          height={195}
        />
      </ContainerImage>
      <ContentDescription>
        <div>
          <h1>{product.name}</h1>
          <p>{product.description}</p>
        </div>

        <div className="price">
          <Image src="/ellipse.png" alt="" width={29} height={29} />
          <p>
            <strong>{formatToFixedNumber(product.price)} ETH</strong>
          </p>
        </div>
      </ContentDescription>

      <Button
        onClick={handleByProduct}
        variant={isInCart ? "primary" : "secondary"}
      >
        {isInCart ? "Adicionado ao carrinho" : "COMPRAR"}
      </Button>
    </CardContainer>
  );
}
