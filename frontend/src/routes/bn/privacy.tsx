import { createFileRoute } from "@tanstack/react-router";
import { PrivacyPage } from "@/features/info/InfoPages";

export const Route = createFileRoute("/bn/privacy")({
  head: () => ({ meta: [{ title: "গোপনীয়তা নীতি (PDPA 2026) | আরআর লিথিয়াম ব্যাটারি" }] }),
  component: PrivacyPage,
});
