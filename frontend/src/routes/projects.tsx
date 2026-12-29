import { createFileRoute } from "@tanstack/react-router";
import { ProjectsPage } from "@/features/info/InfoPages";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [{ title: "Projects Gallery [DEMO] | RR Lithium Battery" }],
  }),
  component: ProjectsPage,
});
