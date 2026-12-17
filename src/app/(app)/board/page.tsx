import type { Metadata } from "next";
import { KanbanSquare } from "lucide-react";

import { PlaceholderPage } from "@/components/placeholder-page";

export const metadata: Metadata = { title: "Board" };

export default function BoardPage() {
  return (
    <PlaceholderPage
      icon={KanbanSquare}
      title="Kanban Board"
      description="Drag tasks across Todo, In Progress, Review and Completed."
      phase="Phase 5"
      features={[
        "Four-column Kanban board",
        "Drag & drop with dnd-kit",
        "Status updates on drop",
        "Priority indicators on cards",
        "Task preview drawer",
        "Quick task creation",
      ]}
    />
  );
}
