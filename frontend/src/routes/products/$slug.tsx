import { createFileRoute } from "@tanstack/react-router";
import { ProductDetailPage } from "@/features/catalog/ProductDetailPage";

export const Route = createFileRoute("/products/$slug")({
  head: () => ({
    meta: [{ title: "Product Details | RR Lithium Battery" }],
  }),
  component: function ProductSlugRoute() {
    const { slug } = Route.useParams();
    return <ProductDetailPage slug={slug} />;
  },
});
