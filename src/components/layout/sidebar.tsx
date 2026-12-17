"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Zap } from "lucide-react";

import { cn } from "@/lib/utils";
import { navSections } from "@/components/layout/nav-config";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";

function Brand() {
  return (
    <Link
      href="/dashboard"
      className="flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring"
      aria-label="TaskFlow home"
    >
      <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm shadow-primary/30">
        <Zap className="size-4.5 fill-current" aria-hidden />
      </span>
      <span className="text-base font-bold tracking-tight">TaskFlow</span>
    </Link>
  );
}

function NavItems({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary" className="flex flex-1 flex-col gap-6 overflow-y-auto py-4 scrollbar-thin">
      {navSections.map((section) => (
        <div key={section.label} className="space-y-1.5">
          <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            {section.label}
          </p>
          <ul className="space-y-1">
            {section.items.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              const Icon = item.icon;

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      active
                        ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm"
                        : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground"
                    )}
                  >
                    {active && (
                      <span
                        aria-hidden
                        className="absolute inset-y-1.5 start-0 w-1 rounded-full bg-primary"
                      />
                    )}
                    <Icon
                      className={cn(
                        "size-4.5 shrink-0",
                        active && "text-primary"
                      )}
                      aria-hidden
                    />
                    {item.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function SidebarFooter() {
  return (
    <div className="border-t p-4">
      <p className="text-xs text-muted-foreground">
        TaskFlow <span className="text-muted-foreground/60">· v0.1.0</span>
      </p>
    </div>
  );
}

/** Desktop sidebar — fixed, always visible from `lg` up. */
export function Sidebar() {
  return (
    <aside
      className="fixed inset-y-0 start-0 z-40 hidden w-64 flex-col border-e bg-sidebar lg:flex"
      aria-label="Sidebar"
    >
      <div className="flex h-16 items-center border-b px-5">
        <Brand />
      </div>
      <NavItems />
      <SidebarFooter />
    </aside>
  );
}

/** Mobile sidebar — slide-in sheet triggered from the navbar. */
export function MobileSidebar() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon-sm"
          className="lg:hidden"
          aria-label="Open navigation menu"
        >
          <Menu />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-72 p-0">
        <SheetTitle className="sr-only">Navigation</SheetTitle>
        <SheetDescription className="sr-only">
          Primary application navigation
        </SheetDescription>
        <div className="flex h-16 items-center border-b px-5">
          <Brand />
        </div>
        <div className="flex flex-1 flex-col overflow-hidden">
          <NavItems />
        </div>
        <SidebarFooter />
      </SheetContent>
    </Sheet>
  );
}
