import type { Metadata, Viewport } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/vazirmatn/400.css";
import "@fontsource/vazirmatn/500.css";
import "@fontsource/vazirmatn/600.css";
import "@fontsource/vazirmatn/700.css";
import "./globals.css";
import { Providers } from "@/components/providers";

export const metadata: Metadata = {
  title: {
    default: "TaskFlow — Premium Task Management",
    template: "%s · TaskFlow",
  },
  description:
    "TaskFlow is a premium glassmorphism SaaS productivity and task management platform. Plan, track, and ship your work beautifully.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F3F4FA" },
    { media: "(prefers-color-scheme: dark)", color: "#11121F" },
  ],
};

const themeScript = `
(function () {
  try {
    var raw = localStorage.getItem("taskflow-preferences");
    var prefs = raw ? JSON.parse(raw) : null;
    var theme = prefs && prefs.theme === "dark" ? "dark" : "light";
    var lang = prefs && prefs.lang === "fa" ? "fa" : "en";
    var root = document.documentElement;
    if (theme === "dark") root.classList.add("dark");
    root.dir = lang === "fa" ? "rtl" : "ltr";
    root.lang = lang;
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        className="min-h-screen font-sans antialiased"
        style={{
          ["--font-inter" as string]: "'Inter', ui-sans-serif, system-ui, sans-serif",
          ["--font-vazirmatn" as string]: "'Vazirmatn', 'Inter', sans-serif",
        }}
      >
        <Providers>
          <div className="ambient-canvas" aria-hidden="true" />
          {children}
        </Providers>
      </body>
    </html>
  );
}
