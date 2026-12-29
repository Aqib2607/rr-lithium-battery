import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/features/info/InfoPages";

export const Route = createFileRoute("/bn/about")({
  head: () => ({ meta: [{ title: "আমাদের সম্পর্কে | আরআর লিথিয়াম ব্যাটারি" }] }),
  component: AboutPage,
});
