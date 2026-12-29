import { createFileRoute } from "@tanstack/react-router";
import { SolutionsPage } from "@/features/info/InfoPages";

export const Route = createFileRoute("/solutions")({
  head: () => ({
    meta: [{ title: "Solar & Net Metering 2025 Solutions | RR Lithium Battery" }],
  }),
  component: SolutionsPage,
});
