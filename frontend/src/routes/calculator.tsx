import { createFileRoute } from "@tanstack/react-router";
import { CalculatorPage } from "@/features/calculator/CalculatorPage";

export const Route = createFileRoute("/calculator")({
  head: () => ({
    meta: [{ title: "Solar & LiFePO4 Load Estimator | RR Lithium Battery" }],
  }),
  component: CalculatorPage,
});
