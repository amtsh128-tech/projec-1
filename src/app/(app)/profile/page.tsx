import type { Metadata } from "next";
import { User } from "lucide-react";

import { PlaceholderPage } from "@/components/placeholder-page";

export const metadata: Metadata = { title: "Profile" };

export default function ProfilePage() {
  return (
    <PlaceholderPage
      icon={User}
      title="Profile"
      description="Manage your personal information, avatar and account security."
      phase="Phase 4"
      features={[
        "Edit name & bio",
        "Avatar upload",
        "Change password",
        "Email verification",
        "Session management",
        "Account deletion",
      ]}
    />
  );
}
