import { createFileRoute } from "@tanstack/react-router";
import { CompatibilityPage } from "@/features/compatibility/CompatibilityPage";

export const Route = createFileRoute("/bn/compatibility")({
  head: () => ({ meta: [{ title: "বিএমএস সামঞ্জস্যতা ম্যাট্রিক্স | আরআর লিথিয়াম ব্যাটারি" }] }),
  component: CompatibilityPage,
});
