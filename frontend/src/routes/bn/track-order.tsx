import { createFileRoute } from "@tanstack/react-router";
import { TrackOrderPage } from "@/features/checkout/TrackOrderPage";

export const Route = createFileRoute("/bn/track-order")({
  head: () => ({ meta: [{ title: "অর্ডার ট্র্যাক | আরআর লিথিয়াম ব্যাটারি" }] }),
  component: TrackOrderPage,
});
