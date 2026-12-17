import type { Metadata } from "next";
import { StickyNote } from "lucide-react";

import { PlaceholderPage } from "@/components/placeholder-page";

export const metadata: Metadata = { title: "Notes" };

export default function NotesPage() {
  return (
    <PlaceholderPage
      icon={StickyNote}
      title="Notes"
      description="Capture ideas and references next to your tasks."
      phase="Phase 6"
      features={[
        "Create, edit & delete notes",
        "Rich formatting",
        "Search & organize",
        "Pin important notes",
        "Link notes to tasks",
        "Auto-save",
      ]}
    />
  );
}
