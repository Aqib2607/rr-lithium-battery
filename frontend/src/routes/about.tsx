import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/features/info/InfoPages";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [{ title: "About RR Lithium Battery — Khulna Division" }],
  }),
  component: AboutPage,
});
