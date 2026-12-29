import { createFileRoute } from "@tanstack/react-router";
import { TrackOrderPage } from "@/features/checkout/TrackOrderPage";

export const Route = createFileRoute("/track-order")({
  head: () => ({
    meta: [{ title: "Track Order | RR Lithium Battery" }],
  }),
  component: TrackOrderPage,
});
