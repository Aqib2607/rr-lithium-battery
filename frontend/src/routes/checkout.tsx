import { createFileRoute } from "@tanstack/react-router";
import { CheckoutPage } from "@/features/checkout/CheckoutPage";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Checkout [DEMO] | RR Lithium Battery" }] }),
  component: CheckoutPage,
});
