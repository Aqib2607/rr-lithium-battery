import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/features/home/HomePage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RR Lithium Battery — LiFePO4 Storage & Solar Systems | Khulna Division" },
      {
        name: "description",
        content:
          "LiFePO4 lithium battery packs, hybrid & on-grid solar inverters, Net Metering 2025 support, and load sizing tools across Khulna Division.",
      },
    ],
  }),
  component: HomePage,
});
