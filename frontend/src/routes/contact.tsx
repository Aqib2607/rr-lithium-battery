import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/features/info/InfoPages";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [{ title: "Contact & WhatsApp Quote Builder | RR Lithium Battery" }],
  }),
  component: ContactPage,
});
