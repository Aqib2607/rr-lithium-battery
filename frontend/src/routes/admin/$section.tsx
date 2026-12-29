import { createFileRoute } from "@tanstack/react-router";
import { AdminPage } from "@/features/admin/AdminPage";

export const Route = createFileRoute("/admin/$section")({
  head: () => ({ meta: [{ title: "Admin CMS [DEMO] | RR Lithium Battery" }] }),
  component: function AdminSectionRoute() {
    const { section } = Route.useParams();
    return <AdminPage section={section} />;
  },
});
