"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell } from "lucide-react";

import { findNavItem } from "@/components/layout/nav-config";
import { MobileSidebar } from "@/components/layout/sidebar";
import { ThemeSwitcher } from "@/components/layout/theme-switcher";
import { UserMenu } from "@/components/layout/user-menu";
import { Separator } from "@/components/ui/separator";

/**
 * Sticky top navbar: mobile navigation trigger, current page title,
 * theme switcher, notifications shortcut, and account menu.
 *
 * Global task search joins the navbar in Phase 5 alongside real task data.
 */
export function Navbar() {
  const pathname = usePathname();
  const item = findNavItem(pathname);
  const title = item?.title ?? "TaskFlow";

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b bg-background/85 px-4 backdrop-blur-md sm:px-6">
      <MobileSidebar />

      <div className="flex min-w-0 flex-col">
        <span className="truncate text-sm font-semibold leading-tight sm:text-base">
          {title}
        </span>
        <span className="hidden text-xs text-muted-foreground sm:block">
          TaskFlow workspace
        </span>
      </div>

      <div className="ml-auto flex items-center gap-1.5">
        <ThemeSwitcher />

        <Separator orientation="vertical" className="mx-1 h-5" />

        <Link
          href="/notifications"
          aria-label="Notifications"
          className="relative flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Bell className="size-4.5" aria-hidden />
          {/* Unread indicator — becomes a real count in Phase 6. */}
          <span
            aria-hidden
            className="absolute end-1.5 top-1.5 size-1.5 rounded-full bg-primary"
          />
        </Link>

        <Separator orientation="vertical" className="mx-1 h-5" />

        <UserMenu />
      </div>
    </header>
  );
}
