import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/features/info/InfoPages";

export const Route = createFileRoute("/bn/contact")({
  head: () => ({ meta: [{ title: "যোগাযোগ ও হোয়াটসঅ্যাপ কোটেশন | আরআর লিথিয়াম ব্যাটারি" }] }),
  component: ContactPage,
});
