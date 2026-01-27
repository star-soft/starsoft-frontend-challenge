"use client";

import Image from "next/image";
import { CardContainer, ContainerImage, ContentDescription } from "./styles";
import { Product } from "@/app/types/products";
import { Button } from "../ui/button";
import { addProductToCart } from "@/app/store/reducers/cart.action";
import { useAppDispatch, useAppSelector } from "@/app/hooks/redux";
import { toast } from "sonner";
import { formatToFixedNumber } from "@/app/helpers/format-number";
import { motion } from "framer-motion";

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
        <motion.div
          whileHover={{
            scale: [null, 1, 1.1],
            transition: {
              duration: 0.5,
              times: [0, 0.2, 1],
              ease: ["easeInOut", "easeOut"],
            },
          }}
          transition={{
            duration: 0.3,
            ease: "easeOut",
          }}
        >
          <Image
            src={product.image}
            alt={product.name}
            width={210}
            height={195}
            placeholder="blur"
            blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP88/tPPQAJYgN0mg7wMgAAAABJRU5ErkJggg=="
          />
        </motion.div>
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
