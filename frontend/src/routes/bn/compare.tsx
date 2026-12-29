import { createFileRoute } from "@tanstack/react-router";
import { ComparePage } from "@/features/compare/ComparePage";

export const Route = createFileRoute("/bn/compare")({
  head: () => ({ meta: [{ title: "তুলনা | আরআর লিথিয়াম ব্যাটারি" }] }),
  component: ComparePage,
});
