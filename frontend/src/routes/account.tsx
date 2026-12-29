import { createFileRoute } from "@tanstack/react-router";
import { AccountPage } from "@/features/account/AccountPage";

export const Route = createFileRoute("/account")({
  head: () => ({ meta: [{ title: "Customer Account [DEMO] | RR Lithium Battery" }] }),
  component: AccountPage,
});
