import { createFileRoute } from "@tanstack/react-router";
import { CheckoutPage } from "@/features/checkout/CheckoutPage";

export const Route = createFileRoute("/bn/checkout")({
  head: () => ({ meta: [{ title: "চেকআউট [DEMO] | আরআর লিথিয়াম ব্যাটারি" }] }),
  component: CheckoutPage,
});
