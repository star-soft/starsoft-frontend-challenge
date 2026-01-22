"use client";

import { InfiniteData, useInfiniteQuery } from "@tanstack/react-query";
import { FootherButton, GridContainer } from "./style";
import { ProductsResponse } from "@/app/types/products";
import { Card } from "../card";
import { ProductService } from "@/app/services/product";
import { Button } from "../ui/button";

export function GridCards() {
  const { data, fetchNextPage, hasNextPage } = useInfiniteQuery<
    ProductsResponse,
    Error,
    InfiniteData<ProductsResponse>,
    string[],
    number
  >({
    queryKey: ["product"],
    initialPageParam: 1,
    queryFn: ({ pageParam }) => ProductService.getProducts(pageParam),

    getNextPageParam: (lastPage, allPages) => {
      const totalLoaded = allPages.reduce(
        (acc, page) => acc + page.products.length,
        0,
      );

      return totalLoaded < lastPage.count ? allPages.length + 1 : undefined;
    },
  });

  const products = data?.pages.flatMap((page) => page.products) ?? [];

  const total = data?.pages[0]?.count ?? 0;

  const loaded =
    data?.pages.reduce((acc, page) => acc + page.products.length, 0) ?? 0;

  const progress = total ? Math.min((loaded / total) * 100, 100) : 0;

  return (
    <>
      <GridContainer>
        {products.map((product) => (
          <Card key={product.id} {...product} />
        ))}
      </GridContainer>

      <FootherButton>
        <div className="progress-bar" style={{ width: `${progress}%` }} />
        <Button onClick={() => fetchNextPage()} variant="secondary">
          {hasNextPage ? "Carregar mais" : "Você já viu tudo"}
        </Button>
      </FootherButton>
    </>
  );
}
