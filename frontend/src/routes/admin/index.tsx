import { createFileRoute } from "@tanstack/react-router";
import { AdminPage } from "@/features/admin/AdminPage";

export const Route = createFileRoute("/admin/")({
  head: () => ({ meta: [{ title: "Admin CMS Overview [DEMO] | RR Lithium Battery" }] }),
  component: () => <AdminPage section="overview" />,
});
