import { createFileRoute } from "@tanstack/react-router";
import { ProductDetailPage } from "@/features/catalog/ProductDetailPage";

export const Route = createFileRoute("/bn/products/$slug")({
  head: () => ({ meta: [{ title: "পণ্যের বিস্তারিত | আরআর লিথিয়াম ব্যাটারি" }] }),
  component: function BnProductSlugRoute() {
    const { slug } = Route.useParams();
    return <ProductDetailPage slug={slug} />;
  },
});
