import { createFileRoute } from "@tanstack/react-router";
import { PrivacyPage } from "@/features/info/InfoPages";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [{ title: "Privacy Policy (PDPA 2026) | RR Lithium Battery" }],
  }),
  component: PrivacyPage,
});
