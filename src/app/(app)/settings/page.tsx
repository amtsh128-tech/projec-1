import type { Metadata } from "next";
import { Settings } from "lucide-react";

import { PlaceholderPage } from "@/components/placeholder-page";

export const metadata: Metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <PlaceholderPage
      icon={Settings}
      title="Settings"
      description="Tune TaskFlow to your liking — appearance, language and notifications."
      phase="Phase 6"
      features={[
        "Dark / light mode & primary color",
        "Language (English / فارسی) with RTL",
        "Timezone configuration",
        "Notification preferences",
        "Dashboard customization",
        "Password settings",
      ]}
    />
  );
}
