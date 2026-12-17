"use client";

import * as React from "react";
import Link from "next/link";
import { Sparkles, Sun, Moon, Globe } from "lucide-react";
import { usePreferences } from "@/lib/i18n";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  const { t, theme, toggleTheme, lang, setLang } = usePreferences();

  return (
    <div className="relative flex min-h-screen flex-col">
      {/* Floating top bar */}
      <header className="flex items-center justify-between px-6 py-6 lg:px-10">
        <Link href="/dashboard" className="flex items-center gap-2.5">
          <div className="flex size-10 items-center justify-center rounded-2xl bg-gradient-primary shadow-glow-primary">
            <Sparkles className="size-5 text-white" strokeWidth={2.2} />
          </div>
          <div>
            <p className="text-lg font-bold leading-tight text-text-primary">
              Task<span className="text-gradient">Flow</span>
            </p>
            <p className="text-[10px] font-medium text-text-secondary">{t("brand.tagline")}</p>
          </div>
        </Link>

        <div className="flex items-center gap-1.5">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                className="glass-subtle flex h-9 items-center gap-1.5 rounded-xl px-2.5 text-text-secondary transition-colors hover:text-primary"
                aria-label={t("topbar.language")}
              >
                <Globe className="size-4" />
                <span className="text-xs font-semibold">{lang === "fa" ? "FA" : "EN"}</span>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                className={cn(lang === "en" && "bg-primary/10 text-primary")}
                onClick={() => setLang("en")}
              >
                English
              </DropdownMenuItem>
              <DropdownMenuItem
                className={cn(lang === "fa" && "bg-primary/10 text-primary")}
                onClick={() => setLang("fa")}
              >
                فارسی
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <button
            onClick={toggleTheme}
            className="glass-subtle flex size-9 items-center justify-center rounded-xl text-text-secondary transition-colors hover:text-primary press-scale"
            aria-label={theme === "dark" ? t("topbar.lightMode") : t("topbar.darkMode")}
          >
            {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
        </div>
      </header>

      {/* Centered content */}
      <main className="flex flex-1 items-center justify-center px-4 pb-12">
        <div className="w-full max-w-md">{children}</div>
      </main>

      <footer className="pb-6 text-center">
        <p className="text-xs text-text-secondary">
          © {new Date().getFullYear()} TaskFlow · Crafted with glass & gradients
        </p>
      </footer>
    </div>
  );
}
