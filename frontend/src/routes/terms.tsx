import { createFileRoute } from "@tanstack/react-router";
import { TermsPage } from "@/features/info/InfoPages";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [{ title: "Terms & Disclaimers | RR Lithium Battery" }],
  }),
  component: TermsPage,
});
