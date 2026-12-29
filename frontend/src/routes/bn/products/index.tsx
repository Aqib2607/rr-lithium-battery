import { createFileRoute } from "@tanstack/react-router";
import { ProductsPage } from "@/features/catalog/ProductsPage";

export const Route = createFileRoute("/bn/products/")({
  head: () => ({ meta: [{ title: "পণ্যসমূহ | আরআর লিথিয়াম ব্যাটারি" }] }),
  component: ProductsPage,
});
