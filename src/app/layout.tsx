import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";

import { Providers } from "@/components/providers";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "TaskFlow — Smart Task & Productivity Management",
    template: "%s | TaskFlow",
  },
  description:
    "TaskFlow is a modern productivity platform for tasks, boards, calendars and analytics — built to keep teams and individuals focused.",
  keywords: ["tasks", "productivity", "kanban", "project management", "SaaS"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
