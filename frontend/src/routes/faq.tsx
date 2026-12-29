import { createFileRoute } from "@tanstack/react-router";
import { FaqPage } from "@/features/info/InfoPages";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [{ title: "FAQ — LiFePO4 & Solar Systems | RR Lithium Battery" }],
  }),
  component: FaqPage,
});
