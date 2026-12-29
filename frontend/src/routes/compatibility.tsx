import { createFileRoute } from "@tanstack/react-router";
import { CompatibilityPage } from "@/features/compatibility/CompatibilityPage";

export const Route = createFileRoute("/compatibility")({
  head: () => ({
    meta: [{ title: "BMS CAN/RS485 Compatibility Matrix | RR Lithium Battery" }],
  }),
  component: CompatibilityPage,
});
