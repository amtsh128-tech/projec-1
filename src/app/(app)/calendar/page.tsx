import type { Metadata } from "next";
import { CalendarDays } from "lucide-react";

import { PlaceholderPage } from "@/components/placeholder-page";

export const metadata: Metadata = { title: "Calendar" };

export default function CalendarPage() {
  return (
    <PlaceholderPage
      icon={CalendarDays}
      title="Calendar"
      description="See every deadline in one place with month, week and day views."
      phase="Phase 5"
      features={[
        "Monthly, weekly & daily views",
        "Scheduled tasks on the grid",
        "Create tasks from the calendar",
        "Drag to change dates",
        "Overdue highlighting",
        "Upcoming deadline markers",
      ]}
    />
  );
}
