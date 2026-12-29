import { createFileRoute } from "@tanstack/react-router";
import { ProjectsPage } from "@/features/info/InfoPages";

export const Route = createFileRoute("/bn/projects")({
  head: () => ({ meta: [{ title: "প্রজেক্ট গ্যালারি [DEMO] | আরআর লিথিয়াম ব্যাটারি" }] }),
  component: ProjectsPage,
});
