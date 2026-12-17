import type * as React from "react";

import { Navbar } from "@/components/layout/navbar";
import { Sidebar } from "@/components/layout/sidebar";

/**
 * Authenticated application shell: fixed sidebar (desktop) + sticky navbar
 * + constrained main content area.
 *
 * Note: route-group layouts are not addressable routes, so children are
 * typed explicitly instead of via the generated `LayoutProps`.
 */
export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <div className="flex min-h-screen flex-col lg:ps-64">
        <Navbar />
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
