import { InfiniteData, useInfiniteQuery } from "@tanstack/react-query";
import { ProductsResponse } from "../types/products";
import { ProductService } from "../services/product";

export function useProduct() {
  const { data, fetchNextPage, hasNextPage, isLoading } = useInfiniteQuery<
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

  return {
    products,
    fetchNextPage,
    hasNextPage,
    progress,
    isLoading,
  };
}
