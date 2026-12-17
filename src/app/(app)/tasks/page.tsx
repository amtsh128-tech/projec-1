import type { Metadata } from "next";
import { ListChecks } from "lucide-react";

import { PlaceholderPage } from "@/components/placeholder-page";

export const metadata: Metadata = { title: "Tasks" };

export default function TasksPage() {
  return (
    <PlaceholderPage
      icon={ListChecks}
      title="Tasks"
      description="The full task management workspace — create, organize and ship your work."
      phase="Phase 5"
      features={[
        "Create, edit, delete & complete tasks",
        "Priorities, statuses, categories & tags",
        "Subtasks and descriptions",
        "Search, filter & sort",
        "Archiving & restore",
        "Quick creation from anywhere",
      ]}
    />
  );
}
