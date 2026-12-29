import { createFileRoute } from "@tanstack/react-router";
import { TermsPage } from "@/features/info/InfoPages";

export const Route = createFileRoute("/bn/terms")({
  head: () => ({ meta: [{ title: "শর্তাবলি ও ডিসক্লেইমার | আরআর লিথিয়াম ব্যাটারি" }] }),
  component: TermsPage,
});
