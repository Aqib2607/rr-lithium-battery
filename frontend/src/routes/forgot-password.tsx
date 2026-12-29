import { createFileRoute } from "@tanstack/react-router";
import { ForgotPasswordPage } from "@/features/auth/AuthPages";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({ meta: [{ title: "Reset Password (Demo Mode) | RR Lithium Battery" }] }),
  component: ForgotPasswordPage,
});
