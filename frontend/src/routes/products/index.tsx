import { createFileRoute } from "@tanstack/react-router";
import { ProductsPage } from "@/features/catalog/ProductsPage";

export const Route = createFileRoute("/products/")({
  head: () => ({
    meta: [{ title: "Products — LiFePO4 Batteries & Inverters | RR Lithium Battery" }],
  }),
  component: ProductsPage,
});
