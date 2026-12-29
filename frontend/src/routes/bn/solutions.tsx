import { createFileRoute } from "@tanstack/react-router";
import { SolutionsPage } from "@/features/info/InfoPages";

export const Route = createFileRoute("/bn/solutions")({
  head: () => ({ meta: [{ title: "সোলার সলিউশন | আরআর লিথিয়াম ব্যাটারি" }] }),
  component: SolutionsPage,
});
