import { createFileRoute } from "@tanstack/react-router";
import { RegisterPage } from "@/features/auth/AuthPages";

export const Route = createFileRoute("/register")({
  head: () => ({ meta: [{ title: "Register (Demo Mode) | RR Lithium Battery" }] }),
  component: RegisterPage,
});
