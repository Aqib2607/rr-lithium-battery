import { createFileRoute } from "@tanstack/react-router";
import { CalculatorPage } from "@/features/calculator/CalculatorPage";

export const Route = createFileRoute("/bn/calculator")({
  head: () => ({ meta: [{ title: "সোলার ও LiFePO4 লোড ক্যালকুলেটর | আরআর লিথিয়াম ব্যাটারি" }] }),
  component: CalculatorPage,
});
