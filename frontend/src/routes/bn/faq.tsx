import { createFileRoute } from "@tanstack/react-router";
import { FaqPage } from "@/features/info/InfoPages";

export const Route = createFileRoute("/bn/faq")({
  head: () => ({ meta: [{ title: "সাধারণ প্রশ্নোত্তর | আরআর লিথিয়াম ব্যাটারি" }] }),
  component: FaqPage,
});
