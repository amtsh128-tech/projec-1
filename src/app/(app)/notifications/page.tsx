import type { Metadata } from "next";
import { Bell } from "lucide-react";

import { PlaceholderPage } from "@/components/placeholder-page";

export const metadata: Metadata = { title: "Notifications" };

export default function NotificationsPage() {
  return (
    <PlaceholderPage
      icon={Bell}
      title="Notifications"
      description="Your notification center for deadlines, overdue work and updates."
      phase="Phase 6"
      features={[
        "Upcoming deadline alerts",
        "Overdue task reminders",
        "Completion notifications",
        "Mark as read / mark all read",
        "Unread badge in navbar",
        "Notification preferences",
      ]}
    />
  );
}
