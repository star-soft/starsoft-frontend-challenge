"use client";

import { useQuery } from "@tanstack/react-query";
import { GridContainer } from "./style";
import { ProductsResponse } from "@/app/types/products";
import { Card } from "../card";
import { ProductService } from "@/app/services/product";

export function GridCards() {
  const { data } = useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      const response = await ProductService.getProducts();
      return response as ProductsResponse;
    },
  });

  return (
    <GridContainer>
      {data?.products.map((product) => (
        <Card key={product.id} {...product} />
      ))}
    </GridContainer>
  );
}
