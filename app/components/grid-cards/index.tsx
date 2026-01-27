"use client";

import { FootherButton, GridContainer } from "./style";
import { Card } from "../card";
import { Button } from "../ui/button";
import { useProduct } from "@/app/hooks/use-product";
import { SkeletronProduct } from "../skeletron-product";

export function GridCards() {
  const { products, fetchNextPage, hasNextPage, progress, isLoading } =
    useProduct();

  return (
    <>
      <GridContainer>
        {isLoading &&
          products.length === 0 &&
          Array.from({ length: 8 }).map((_, index) => (
            <SkeletronProduct key={index} />
          ))}
        {products.map((product) => (
          <Card key={product.id} {...product} />
        ))}
      </GridContainer>

      <FootherButton>
        <div className="content_bar">
          <div className="progress-bar" style={{ width: `${progress}%` }} />
        </div>
        <Button onClick={() => fetchNextPage()} variant="secondary">
          {isLoading
            ? "Carregando..."
            : hasNextPage
              ? "Carregar mais"
              : "Você já viu tudo"}
        </Button>
      </FootherButton>
    </>
  );
}
