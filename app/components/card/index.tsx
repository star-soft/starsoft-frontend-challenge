"use client";

import Image from "next/image";
import { CardContainer, ContainerImage, ContentDescription } from "./styles";
import { Product } from "@/app/types/products";
import { Button } from "../ui/button";

export function Card(product: Product) {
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
            <strong>{Number(product.price).toFixed(0)} ETH</strong>
          </p>
        </div>
      </ContentDescription>

      <Button variant="primary">COMPRAR</Button>
    </CardContainer>
  );
}
